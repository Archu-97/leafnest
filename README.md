# LeafNest

Landing page and Privacy Center with email OTP verification.

## Run locally

```sh
npm install
npm run dev
```

Pages are in `pages/`: `/` and `/privacy`. API routes are in `pages/api/`.

## Demo mode

If `SMTP_USER` or `SMTP_PASS` is missing, the site runs in demo mode. The code is shown on screen, and privacy requests are not sent or saved. No environment variables are needed. To verify real email addresses and receive requests, set the variables below and redeploy.

## Deploy on Vercel

1. Push this folder to its own GitHub repository.
2. In Vercel, choose **Add New > Project** and import the repository. `vercel.json` selects the Next.js preset.
3. Add the environment variables listed in `.env.example`.
4. Deploy. If you change variables later, redeploy.

`SMTP_PASS` is a Gmail App Password, not your normal password. Turn on 2-Step Verification, then create one at https://myaccount.google.com/apppasswords.

## Before going live

- Replace `support@example.com` in `lib/site.js`.
- Review the privacy text so it matches what you actually do with data.
- Add a rate limit rule for `/api/*` in the Vercel Firewall. The limits in the code are held in memory, per server instance.
