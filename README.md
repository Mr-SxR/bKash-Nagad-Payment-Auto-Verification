<div align="center">

  <h1>bKash, Nagad, Rocket & uPay Automatic Payment Verification</h1>

  <p>
    <strong>Auto-verify bKash, Nagad, Rocket, uPay, and local bank payments on your website or server without an official merchant API.</strong><br>
    Powered by <strong><a href="https://github.com/Mr-SxR/PayTrace">PayTrace</a></strong>, our free Android SMS-to-Webhook payment verification gateway.
  </p>

  <p>
    <a href="https://github.com/Mr-SxR/PayTrace/releases/latest/download/PayTrace.apk">
      <img src="https://img.shields.io/badge/⬇_Download_Free_APK-PayTrace.apk-16a34a?style=for-the-badge&logo=android&logoColor=white" alt="Download PayTrace APK" />
    </a>
    <a href="https://github.com/Mr-SxR/PayTrace">
      <img src="https://img.shields.io/badge/Main_Repository-Mr--SxR%2FPayTrace-0284c7?style=for-the-badge&logo=github&logoColor=white" alt="Official PayTrace Repository" />
    </a>
    <img src="https://img.shields.io/badge/Android-8.0%2B-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Android 8.0+" />
    <img src="https://img.shields.io/badge/Price-100%25_Free-7F52FF?style=for-the-badge" alt="100% Free" />
  </p>

</div>

---

> [!IMPORTANT]
> **Download the Official PayTrace App:** All app releases, international rule packs, and latest updates are hosted in our main **[PayTrace Repository](https://github.com/Mr-SxR/PayTrace)**.
> - **Main Project Page:** **[github.com/Mr-SxR/PayTrace](https://github.com/Mr-SxR/PayTrace)**
> - **One-Click Direct APK Download:** **[Download PayTrace.apk (Free)](https://github.com/Mr-SxR/PayTrace/releases/latest/download/PayTrace.apk)**

---

## 📌 Overview

Getting an official **bKash** or **Nagad** merchant API in Bangladesh often requires corporate documents, trade licenses, and long approval times. Small e-commerce websites, WooCommerce stores, WHMCS hosting panels, ISP billing systems, digital product shops, and freelancers need a dependable way to verify customer payments automatically using standard personal or agent accounts.

**PayTrace** is a free Android application that detects incoming payment confirmation SMS from **bKash**, **Nagad**, **Rocket**, **uPay** (plus any custom bank or wallet you add), extracts the exact transaction details (`amount`, `trx_id`, `sender`, `fee`, `balance`, `datetime`, and reference fields), and sends an instant `HTTP POST` JSON webhook straight to your server.

---

## 📥 Direct Download & 60-Second Setup

<div align="center">

[![Direct Download PayTrace.apk](https://img.shields.io/badge/⬇_Direct_Download-PayTrace.apk_(Android_8.0+)-15803d?style=for-the-badge&logo=android&logoColor=white)](https://github.com/Mr-SxR/PayTrace/releases/latest/download/PayTrace.apk)
[![Visit Official PayTrace Repository](https://img.shields.io/badge/Official_PayTrace_Repo-github.com%2FMr--SxR%2FPayTrace-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/Mr-SxR/PayTrace)

</div>

1. Download and install **`PayTrace.apk`** on the Android phone (Android 8.0 or newer) holding your payment SIM card.
2. Grant **SMS**, **Notification**, and **Ignore Battery Optimization** permissions when prompted.
3. Open **Settings**, enter your server's **POST API URL** and **Secret Key**, tap **Test connection**, and save.
4. Tap the power button on the **Home** tab to start 24/7 automatic payment forwarding.

---

## ⚙️ How It Works

```text
Customer sends money via bKash / Nagad / Rocket / uPay
        |
        v
Payment confirmation SMS arrives on your Android phone
        |
        v
PayTrace verifies the exact Sender ID & extracts TrxID, amount, sender, fee, balance
        |
        v
PayTrace sends an instant HTTP POST JSON request to your server webhook
        |
        v
Your server matches the TrxID & replies { "success": true } to confirm the order
```

---

## 🚀 Key Features

| Feature | Description |
| :--- | :--- |
| **Preloaded Bangladesh Wallets** | Built-in SMS templates for **bKash**, **Nagad**, **Rocket** (`16216`), and **uPay** |
| **Unlimited Custom Platforms** | Easily add DBBL, City Bank, BRAC Bank, Islami Bank, Cash In, Cash Out, or international wallets |
| **Anti-Spoofing Sender Check** | Exact case-insensitive Sender ID verification blocks fake payment SMS sent from normal numbers |
| **AES-256 Local Encryption** | Encrypts your webhook URL, secret key, and saved payment logs on the device |
| **Optional HMAC-SHA256 Signing** | Adds `X-Timestamp` and `X-Signature` headers for cryptographic webhook verification |
| **Offline Queue & Smart Retry** | Automatically queues payments when internet drops and forwards them as soon as data reconnects |
| **Duplicate Protection** | Blocks duplicate carrier SMS deliveries so the same TrxID is never forwarded twice |
| **Shareable JSON Rule Packs** | Import and export custom platform rules via `.json` files or clipboard |

---

## 🛠️ Preloaded MFS Platforms

| Platform | Verified SMS Sender ID | Extracted Fields |
| :--- | :---: | :--- |
| **bKash** | `bKash` | `amount`, `sender`, `trx_id`, `fee`, `balance`, `datetime` |
| **Nagad** | `NAGAD` | `amount`, `sender`, `trx_id`, `balance`, `datetime` |
| **Rocket** | `16216` | `amount`, `sender`, `trx_id`, `fee`, `balance`, `datetime` |
| **uPay** | `upay` | `amount`, `sender`, `trx_id`, `fee`, `balance`, `datetime` |

Need to add more services like `Cash In`, `Merchant Payment`, or local bank SMS alerts? Open the **Platforms** tab in [PayTrace](https://github.com/Mr-SxR/PayTrace) and add a custom rule in seconds using plain `{amount}` and `{trx_id}` placeholders.

---

## 📡 Webhook Payload Format (`HTTP POST`)

PayTrace dispatches an `HTTP POST` JSON body to your endpoint (`https://` or `http://`) with `Authorization: <your-secret-key>`:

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
  "raw_message": "You have received Tk 500.00 from 01712345678...",
  "timestamp": 1732464660000
}
```

**Expected Server Response (HTTP 200):**

```json
{
  "success": true,
  "message": "Payment received"
}
```

- Full API Reference: [`docs/api-reference.md`](docs/api-reference.md)
- Server Setup Guide: [`docs/server-setup.md`](docs/server-setup.md)
- Ready-to-use Backend Scripts (Node.js, Python, PHP): [`examples/`](examples/)

---

## 🎯 Popular Use Cases in Bangladesh

- **WooCommerce & Custom E-Commerce Checkout:** Auto-verify bKash and Nagad `TrxID` submissions without manual phone checking.
- **WHMCS, Web Hosting & ISP Billing:** Instant 24/7 invoice confirmation and bandwidth/account activation.
- **Telegram Bots & Automated Top-Up Panels:** Credit customer balances automatically on payment receipt.
- **SaaS Subscriptions & Digital Products:** Deliver courses, software licenses, or memberships within seconds.

---

## 💼 Custom Development & Contact

Need a custom mobile app, automated bot, payment verification backend, or complete web platform built for your business? I am available for custom development projects:

- 📱 **Mobile & Custom App Development:** Native Android applications, white-label payment & fintech apps, custom business tools, and mobile utilities.
- 🤖 **Telegram Bots & Smart Chatbots:** Automated payment & subscription Telegram bots, AI chatbots, Discord/WhatsApp bots, and customer workflow bots.
- 🐍 **Python Scripts & Workflow Automation:** Custom Python automation tools, web & mobile automation, data scrapers, and API pipelines.
- 🌐 **Backend APIs, Payment Gateways & Websites:** Complete bKash/Nagad verification backends, WooCommerce/WHMCS integrations, SaaS dashboards, and full-stack websites.

Reach out directly:

<p align="center">
  <a href="https://t.me/sifathub">
    <img src="https://img.shields.io/badge/Telegram-@sifathub-26A5E4?style=for-the-badge&logo=telegram&logoColor=white" alt="Telegram @sifathub" />
  </a>
  <a href="https://wa.me/+8801858094178">
    <img src="https://img.shields.io/badge/WhatsApp-+8801858094178-25D366?style=for-the-badge&logo=whatsapp&logoColor=white" alt="WhatsApp" />
  </a>
  <a href="https://www.facebook.com/sifathub">
    <img src="https://img.shields.io/badge/Facebook-sifathub-1877F2?style=for-the-badge&logo=facebook&logoColor=white" alt="Facebook sifathub" />
  </a>
  <a href="https://github.com/Mr-SxR">
    <img src="https://img.shields.io/badge/GitHub-Mr--SxR-181717?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Mr-SxR" />
  </a>
</p>

---

<div align="center">
  <sub>Developed by <a href="https://github.com/Mr-SxR"><strong>Masudur Rahman Sifat (Mr-SxR)</strong></a> • Official App Repository: <a href="https://github.com/Mr-SxR/PayTrace"><strong>github.com/Mr-SxR/PayTrace</strong></a></sub>
</div>
