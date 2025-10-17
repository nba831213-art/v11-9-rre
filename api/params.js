export default function handler(req, res) {
  res.status(200).json({
    tp: 0.70,
    sl: 0.15,
    conf: 0.95
  });
}
