# V11.9-R.R.E. (Original) — Vercel Cloud + Optional Params

This project provides:
- `public/strategy_rre.pine` — the original R.R.E. TradingView strategy.
- `api/params.js` — JSON endpoint for tp/sl/conf (optional).

## Deploy on Vercel
1) https://vercel.com/new → "Create from Scratch".
2) Upload all files from this ZIP.
3) Deploy → Your URL: `https://<your-app>.vercel.app`
4) Strategy URL: `https://<your-app>.vercel.app/strategy_rre.pine`
5) Params URL:   `https://<your-app>.vercel.app/api/params`

## Use in TradingView
- Paste the content of `strategy_rre.pine` once into Pine Editor.
- Set input "Cloud Params URL" to your `/api/params` URL.
- Toggle "Use Cloud Params" ON to let the cloud control tp/sl/conf.
- Later, only edit `api/params.js` and redeploy; TradingView will pull new values at the next bar.

> TradingView doesn't allow outside services to save scripts into your account.
> You paste once; afterwards param updates are cloud-driven.
