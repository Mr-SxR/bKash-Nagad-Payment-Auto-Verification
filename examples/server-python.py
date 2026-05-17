from flask import Flask, request, jsonify

app = Flask(__name__)
SECRET = 'YOUR_SECRET_KEY'

@app.route('/api/payment', methods=['POST'])
def receive_payment():
    if request.headers.get('Authorization') != SECRET:
        return jsonify({'success': False, 'message': 'Unauthorized'}), 401

    data = request.get_json()
    print(f"[{data['platform']}] TrxID: {data['trx_id']} | ৳{data['amount']} from {data['sender']}")

    # process payment - save to DB, verify order, etc.

    return jsonify({'success': True, 'message': 'Payment received'})

if __name__ == '__main__':
    app.run(port=3000)
