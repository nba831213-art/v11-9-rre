export default async function handler(req, res) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = req.query.chat_id || "<你的 Telegram Chat ID>"; // ← 你可以先放自己的 Chat ID

  if (!token) {
    return res.status(500).json({ error: "Missing TELEGRAM_BOT_TOKEN" });
  }

  const message = `✅ V17-R99 雲端部署成功！
伺服器：OKX
幣種：BTCUSDT
時間：${new Date().toLocaleString("zh-TW")}`;

  try {
    await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: chatId, text: message }),
    });

    res.status(200).json({ ok: true, message: "Telegram 已發送測試訊息 ✅" });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
}
