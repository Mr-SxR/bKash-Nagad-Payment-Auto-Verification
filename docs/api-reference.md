# PayTrace Webhook API Reference

Download the free **PayTrace** Android app from our official **[PayTrace Repository](https://github.com/Mr-SxR/PayTrace)** ([Direct APK Download](https://github.com/Mr-SxR/PayTrace/releases/latest/download/PayTrace.apk)).

## 1. Endpoint

PayTrace forwards parsed payment SMS data to your server over `HTTP POST` with a JSON body (`https://` or `http://`).

```text
https://your-domain.com/api/payment
https://yourstore.com/paytrace-webhook.php
http://192.168.1.100:3000/api/payment
```

## 2. Headers

| Header | Sent | Value |
| :--- | :---: | :--- |
| `Content-Type` | Always | `application/json; charset=utf-8` |
| `Authorization` | Always | Your configured Secret Key |
| `X-Timestamp` | Optional | Unix timestamp (ms) when HMAC-SHA256 is enabled |
| `X-Signature` | Optional | Hex `HMAC-SHA256(secretKey, timestamp + "." + rawJsonBody)` |

## 3. JSON Payload

```json
{
  "platform": "BKASH",
  "event_type": "RECEIVED",
  "trx_id": "CKO3HQL8HJ",
  "amount": 500.0,
  "sender": "01712345678",
  "fee": 0.0,
  "balance": 1250.5,
  "datetime": "24/11/2025 21:31",
  "extra_fields": {
    "ref": "INV-1042"
  },
  "raw_message": "You have received Tk 500.00 from 01712345678...",
  "timestamp": 1732464660000
}
```

| Field | Type | Description |
| :--- | :---: | :--- |
| `platform` | `String` | `BKASH`, `NAGAD`, `ROCKET`, `UPAY`, or any custom platform slug |
| `event_type` | `String` | `RECEIVED`, `CASH_IN`, `CASH_OUT`, `PAYMENT`, `RAW`, or custom |
| `trx_id` | `String` | Transaction ID from SMS |
| `amount` | `Number` | Parsed transaction amount |
| `sender` | `String` | Sender phone or account number |
| `fee` | `Number` | Transaction fee |
| `balance` | `Number` | Wallet balance after transaction |
| `datetime` | `String` | Date and time extracted from SMS |
| `extra_fields` | `Object` | Custom rule fields (omitted when empty) |
| `raw_message` | `String` | Original SMS body |
| `timestamp` | `Number` | Unix timestamp in milliseconds |

All fields can be individually toggled from **Settings > Payload fields**.

## 4. Expected Response

Your endpoint must return HTTP `2xx` with valid JSON containing `"success": true`:

```json
{ "success": true, "message": "Payment received" }
```

If HTTP status is non-2xx or `"success"` is not `true`, PayTrace keeps the payment queued and retries automatically when internet connectivity is available.
