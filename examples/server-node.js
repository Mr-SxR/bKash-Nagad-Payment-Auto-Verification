const express = require('express');
const crypto = require('crypto');

const app = express();
const SECRET_KEY = process.env.PAYTRACE_SECRET || 'YOUR_SECRET_KEY';

app.use(express.json({
    verify: (req, _res, buf) => {
        req.rawBody = buf.toString('utf8');
    }
}));

app.post('/api/payment', (req, res) => {
    if ((req.headers['authorization'] || '') !== SECRET_KEY) {
        return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    const ts = req.headers['x-timestamp'];
    const sig = req.headers['x-signature'];
    if (ts && sig) {
        const expected = crypto.createHmac('sha256', SECRET_KEY).update(`${ts}.${req.rawBody}`).digest('hex');
        const a = Buffer.from(expected, 'utf8');
        const b = Buffer.from(String(sig), 'utf8');
        if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
            return res.status(401).json({ success: false, message: 'Invalid signature' });
        }
    }

    const { platform, event_type, trx_id, amount, sender } = req.body;
    if (platform === 'TEST' || event_type === 'TEST') {
        return res.json({ success: true, message: 'Test connection verified' });
    }

    console.log(`[${platform}] TrxID: ${trx_id} | Amount: ${amount} from ${sender}`);

    // Save transaction to database and mark customer order paid here

    return res.json({ success: true, message: 'Payment received' });
});

app.listen(3000, () => console.log('PayTrace webhook server listening on :3000'));
