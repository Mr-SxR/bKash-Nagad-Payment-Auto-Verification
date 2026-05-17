const express = require('express');
const app = express();
const SECRET = 'YOUR_SECRET_KEY';

app.use(express.json());

app.post('/api/payment', (req, res) => {
    if (req.headers['authorization'] !== SECRET) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }
    const { platform, trx_id, amount, sender, fee, balance, datetime, raw_message, timestamp } = req.body;
    console.log(`[${platform}] TrxID: ${trx_id} | ৳${amount} from ${sender}`);

    // process payment - save to DB, verify order, etc.

    res.json({ success: true, message: 'Payment received' });
});

app.listen(3000, () => console.log('Payment server running on :3000'));
