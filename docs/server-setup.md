# Server Setup Guide

Download the free **PayTrace** Android app from **[github.com/Mr-SxR/PayTrace](https://github.com/Mr-SxR/PayTrace)** ([Direct Download PayTrace.apk](https://github.com/Mr-SxR/PayTrace/releases/latest/download/PayTrace.apk)).

Your backend needs one `POST` endpoint that:
1. Checks the `Authorization` header (and optional `X-Signature` HMAC-SHA256 header).
2. Ignores `platform === "TEST"` connection probes.
3. Checks `trx_id` for duplicates and verifies the pending order in your database.
4. Responds with HTTP `200` and `{ "success": true }`.

## Quick Start Examples

**Node.js (Express):**

```bash
npm install express
node examples/server-node.js
```

**Python (Flask):**

```bash
pip install flask
python examples/server-python.py
```

**PHP:**

```bash
php -S 0.0.0.0:3000 examples/server-php.php
```

## App Configuration Steps

1. Install **PayTrace** on your Android 8.0+ phone.
2. Open **Settings** and enter your **POST API URL** and **Secret Key**.
3. (Optional) Enable **HMAC-SHA256 signature** if your server verifies `X-Signature`.
4. Tap **Test connection** to confirm your server responds with `{ "success": true }`.
5. Tap **Save settings**, then enable monitoring from the **Home** screen.
