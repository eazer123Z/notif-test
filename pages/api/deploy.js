// Vercel Deploy Hook → Telegram Notification
// Called by Vercel on every deployment (via Deploy Hooks URL)
export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
  const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

  if (!TELEGRAM_BOT_TOKEN || !TELEGRAM_CHAT_ID) {
    console.error('Missing TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID');
    return res.status(500).json({ error: 'Telegram env not configured' });
  }

  const body = req.body || {};
  const {
    url = 'N/A',
    name = 'Unknown',
    status = 'UNKNOWN',
    createdAt = new Date().toISOString()
  } = body;

  const status_emoji = status === 'READY' ? '✅' : status === 'ERROR' ? '❌' : '⏳';
  const message = `${status_emoji} *Vercel Deploy*\n*Project:* ${name}\n*URL:* ${url}\n*Status:* ${status}\n*Time:* ${createdAt}`;

  try {
    const tgRes = await fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: message,
        parse_mode: 'Markdown'
      })
    });

    const tgData = await tgRes.json();
    if (!tgRes.ok) {
      console.error('Telegram error:', tgData);
      return res.status(500).json({ error: 'Telegram send failed', detail: tgData });
    }

    return res.status(200).json({ ok: true, telegram: tgData });
  } catch (err) {
    console.error('Fetch error:', err);
    return res.status(500).json({ error: err.message });
  }
}
