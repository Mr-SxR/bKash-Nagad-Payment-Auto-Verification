# 📡 API Reference

## Endpoint

Your server receives payment data at any HTTP endpoint you configure in **Settings**.

Any valid URL works:

```
https://your-domain.com/api/payment
http://192.168.1.100:3000/api/payment
http://vps-ip:8080/webhook
```

**Method:** `POST` (recommended) or `GET`

---

## Headers

| Header | Value |
|--------|-------|
| `Authorization` | Your secret key |
| `Content-Type` | `application/json` |

---

## Payload

```json
{
    "platform": "BKASH",
    "trx_id": "BIK7A8G9XZ",
    "amount": 500.00,
    "sender": "01712345678",
    "fee": 5.00,
    "balance": 12450.33,
    "datetime": "01/01/2025 12:00:00",
    "raw_message": "You have received Tk 500.00 from 01712345678...",
    "timestamp": 1704067200000
}
```

| Field | Type | Description |
|-------|------|-------------|
| `platform` | String | `BKASH` / `NAGAD` / `ROCKET` / `UPAY` |
| `trx_id` | String | Transaction ID from SMS |
| `amount` | Number | Amount in BDT |
| `sender` | String | Sender phone number |
| `fee` | Number | Transaction fee |
| `balance` | Number | Balance after transaction |
| `datetime` | String | Date & time from SMS (empty for uPay) |
| `raw_message` | String | Full original SMS text |
| `timestamp` | Number | Unix timestamp (ms), device receive time |

> 💡 All fields are individually toggleable from the app's **Settings** screen.

---

## GET Method

When using GET, the same fields are sent as query parameters:

```
https://your-domain.com/api/payment?platform=BKASH&trx_id=BIK7A8G9XZ&amount=500.00&sender=01712345678&fee=5.00&balance=12450.33&datetime=01/01/2025+12:00:00&timestamp=1704067200000
```

> 💡 POST is recommended.

---

## Response

**Success:**

```json
{ "success": true, "message": "Payment received" }
```

**Failure:**

```json
{ "success": false, "message": "reason" }
```

> ⚠️ Both conditions required to mark as **SENT**: HTTP `2xx` status **and** `"success": true` in body.

---

## Retry

| Setting | Default |
|---------|-------|
| Max retries | 3 |
| Retry interval | 15 min |

Failed → auto-retry at interval → max reached → **FAILED**

Manual retry available from the Logs screen. Retry resumes after device reboot.

---

> 📂 Server examples → [examples/](../examples/)

> 📖 Setup guide → [server-setup.md](server-setup.md)
