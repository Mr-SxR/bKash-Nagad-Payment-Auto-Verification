![PayTrace SxR — Automatic Payment SMS Detection & Forwarding for bKash, Nagad, Rocket, uPay](assets/banner.png)

<p align="center">
  <img src="https://img.shields.io/badge/Platform-Android-3DDC84?style=for-the-badge&logo=android&logoColor=white" />
  <img src="https://img.shields.io/badge/Kotlin-7F52FF?style=for-the-badge&logo=kotlin&logoColor=white" />
  <img src="https://img.shields.io/badge/Jetpack_Compose-4285F4?style=for-the-badge&logo=jetpackcompose&logoColor=white" />
  <img src="https://img.shields.io/badge/Min_SDK-Android_8.0+-34A853?style=for-the-badge&logo=android&logoColor=white" />
</p>

# PayTrace SxR

## 📌 About

**PayTrace SxR** is a native Android application developed under the **[Mr-SxR](https://github.com/Mr-SxR)** brand. It automatically detects incoming payment SMS from **bKash**, **Nagad**, **Rocket** & **uPay**, parses the transaction details (amount, sender, TrxID, fee, balance) and forwards them to your server in real-time via API, enabling **automatic payment verification** without any manual work.

Whether you're running an e-commerce store, freelance business, or building a custom payment gateway in Bangladesh, PayTrace SxR handles the mobile payment detection and server communication so you can **verify payments instantly**.

> 🔧 Built with **Kotlin & Jetpack Compose**. Runs as a foreground service, no root required, supports Android 8.0+.

---

## 🚀 Features

| Feature | Description |
|---------|-------------|
| 📱 **4 Platforms** | bKash, Nagad, Rocket & uPay (individually toggleable) |
| ⚡ **Real-time Detection** | Captures payment SMS instantly via BroadcastReceiver |
| 🔄 **Auto-forwarding** | Parsed transaction data sent to your server immediately |
| 🔁 **Smart Retry** | Configurable retry count & interval for failed requests |
| 🔍 **Duplicate Detection** | Same transaction won't be processed twice |
| 📊 **Live Dashboard** | Today's total, sent & failed counts at a glance |
| 📋 **Log Viewer** | Filter by status & platform, manual retry & mark success |
| ⚙️ **Flexible API** | POST & GET support with selective data fields |
| 🔐 **Auth Header** | Secure your endpoint with a secret key |
| 🔔 **Background Service** | Foreground service, survives app close |
| 🔄 **Auto Boot** | Resumes monitoring after device restart |
| 🧪 **Test Connection** | Verify server setup with randomized test data |

## 📸 Screenshots

<p align="center">
  <img src="assets/dashboard.png" width="250" />
  <img src="assets/logs.png" width="250" />
  <img src="assets/settings.png" width="250" />
</p>

---

## ▶️ How It Works

```
Payment SMS Received (bKash / Nagad / Rocket / uPay)
    ↓
Parsed → amount, sender, trxId, fee, balance
    ↓
Forwarded to your server (POST / GET)
    ↓
Server responds → { success: true }
    ↓
Status: SENT ✓ or auto-retry on failure
```

---

## 🛠️ Supported Platforms

| Platform | SMS Sender ID | Parsed Fields |
|----------|---------------|---------------|
| **bKash** | `bKash` | Amount, Sender, TrxID, Fee, Balance, DateTime |
| **Nagad** | `NAGAD` | Amount, Sender, TrxID, Fee, Balance, DateTime |
| **Rocket** | `16216` | Amount, Sender, TrxID, Fee, Balance, DateTime |
| **uPay** | `upay` | Amount, Sender, TrxID, Fee, Balance |

> Each platform can be toggled individually from the Dashboard.

---

## 📡 API Format

Your server URL can be any valid endpoint: domain, IP address, localhost, etc.

```
https://your-domain.com/api/payment
http://192.168.1.100:3000/api/payment
http://vps-ip:8080/webhook
```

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

**Response:**

```json
{ "success": true, "message": "Payment received" }
```

**Header:** `Authorization: your-secret-key`

> 📖 Full API docs → [docs/api-reference.md](docs/api-reference.md) · 📂 Examples → [examples/](examples/)

---

## ⚙️ Server Setup

Your server needs a simple HTTP endpoint to receive payment data.

> 📖 Setup guide → [docs/server-setup.md](docs/server-setup.md)

> 📂 Example servers → [examples/](examples/)

---

## ✨ Why PayTrace SxR?

- **Zero manual checking** — No more watching your phone for payment SMS
- **Instant verification** — Payments are detected & forwarded within seconds
- **Accurate parsing** — Regex-based extraction, no AI hallucination, no wrong data
- **Works 24/7** — Foreground service runs even when app is closed or phone restarts
- **No root needed** — Works on any standard Android 8.0+ device
- **Your server, your data** — Full control over where payment data goes
- **Battle-tested** — Built for real production use, not a demo project

---

## 🎯 Use Cases

- **E-commerce payment verification** — Auto-verify bKash/Nagad payments on your online store
- **Freelancer payment tracking** — Know instantly when clients pay via mobile banking
- **Business transaction monitoring** — Real-time dashboard for all incoming payments
- **Custom payment gateway** — Build your own bKash/Nagad payment gateway without official API
- **Subscription & SaaS billing** — Automate subscription activation on payment receipt
- **POS integration** — Connect mobile payments to your point-of-sale system

---

## 🛠️ Tech Stack

| Component | Technology |
|-----------|------------|
| **Language** | Kotlin |
| **UI** | Jetpack Compose (Material 3) |
| **Database** | Room (SQLite) |
| **Networking** | Retrofit |
| **Background** | Foreground Service + WorkManager |
| **Architecture** | MVVM + Repository Pattern |
| **Min SDK** | Android 8.0 (API 26) |

---

##  Need Custom Work?

Looking for something specific? I take custom orders.

- 🔧 **Custom API integration** — Tailored endpoint format for your existing backend
- 🏷️ **White-label solution** — Your brand, your app name, your icon
- 🆕 **New platform support** — Add support for other MFS providers
- 🖥️ **Server-side development** — Complete backend for payment processing

Reach out on Telegram → [![Telegram](https://img.shields.io/badge/Telegram-@sifathub-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/sifathub)

---

## 📬 Contact

<p align="center">

[![Telegram](https://img.shields.io/badge/Telegram-26A5E4?style=for-the-badge&logo=telegram&logoColor=white)](https://t.me/sifathub)
[![Facebook](https://img.shields.io/badge/Facebook-1877F2?style=for-the-badge&logo=facebook&logoColor=white)](https://www.facebook.com/sifathub)
[![WhatsApp](https://img.shields.io/badge/WhatsApp-25D366?style=for-the-badge&logo=whatsapp&logoColor=white)](https://wa.me/+8801858094178)

</p>

> **Need this for your project?** Feel free to reach out for any custom requirements.

---

<div align="center">

*Developed by **[Mr-SxR](https://github.com/Mr-SxR)** — Speciality & Reliability*

</div>
