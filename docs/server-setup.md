# ⚙️ Server Setup

PayTrace SxR sends payment data to **your** server. You need a simple HTTP endpoint that:

1. Accepts payment data
2. Validates the auth key
3. Processes the data
4. Returns `{ "success": true }`

---

## Quick Start

**Node.js:**

```bash
npm install express
node server-node.js
```

**Python:**

```bash
pip install flask
python server-python.py
```

**PHP:**

```bash
php server-php.php
```

> 📂 Example servers → [examples/](../examples/)

---

## Auth Verification

Every request includes an `Authorization` header. Validate it on your server:

```javascript
if (req.headers['authorization'] !== 'YOUR_SECRET_KEY') {
    return res.status(401).json({ success: false, message: 'Unauthorized' });
}
```

> 📂 Full examples in Node.js, Python & PHP → [examples/](../examples/)

---

## Response

```json
{ "success": true, "message": "Payment received" }
```

> ⚠️ App checks **both** HTTP `2xx` **and** `"success": true` to mark as sent.

---

## App Configuration

1. Settings → **Server URL**
2. Settings → **Secret Key**
3. Settings → **API Method** (POST recommended)
4. Select data fields to send
5. **Test Connection** → verify
6. **Save**

---

## Tips

- Use HTTPS in production
- Check `trx_id` for duplicates on your server
- Log incoming requests for debugging
- Store `raw_message` for manual verification if needed
- Keep your secret key long and random, never share it publicly

---

> 📖 API reference → [api-reference.md](api-reference.md)
