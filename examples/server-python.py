import os
import hmac
import hashlib
from flask import Flask, request, jsonify

app = Flask(__name__)
SECRET_KEY = os.environ.get("PAYTRACE_SECRET", "YOUR_SECRET_KEY")


@app.route("/api/payment", methods=["POST"])
def receive_payment():
    if request.headers.get("Authorization", "") != SECRET_KEY:
        return jsonify({"success": False, "message": "Unauthorized"}), 401

    ts = request.headers.get("X-Timestamp")
    sig = request.headers.get("X-Signature")
    if ts and sig:
        raw_body = request.get_data(as_text=True)
        expected = hmac.new(SECRET_KEY.encode(), f"{ts}.{raw_body}".encode(), hashlib.sha256).hexdigest()
        if not hmac.compare_digest(expected, sig):
            return jsonify({"success": False, "message": "Invalid signature"}), 401

    data = request.get_json(silent=True) or {}
    if data.get("platform") == "TEST" or data.get("event_type") == "TEST":
        return jsonify({"success": True, "message": "Test connection verified"})

    print(f"[{data.get('platform')}] TrxID: {data.get('trx_id')} | Amount: {data.get('amount')} from {data.get('sender')}")

    # Save transaction to database and verify customer order here

    return jsonify({"success": True, "message": "Payment received"})


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=3000)
