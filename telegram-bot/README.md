# Sunny – the Rising Knowledge Telegram bot

A friendly enquiry bot for schools and parents. On Telegram it:

- welcomes visitors with buttons for **Programmes**, **Olympiads**, **Contact** and **Send an enquiry**
- collects an enquiry (phone number with one tap, then school name, city and student count)
- forwards every enquiry and question to the RK team chat
- lets the team **reply inside Telegram**: reply to a forwarded message and Sunny sends the answer to that person

It runs on **Cloudflare Workers** (free plan is plenty). The bot token stays secret on Cloudflare and is
never put in the website.

## One-time setup (about 10 minutes)

### 1. Create the bot in Telegram
1. Open Telegram and chat with **@BotFather** (the official one with the blue tick).
2. Send `/newbot`.
3. Name: `Sunny · Rising Knowledge`
4. Username (must end in `bot`): `RKSunnyBot`. If it's taken, try `RisingKnowledgeSunnyBot` or `RKEdutechSunnyBot`.
5. BotFather replies with a **token** like `123456:ABC...`. Keep it private.
6. Optional polish in BotFather: `/setuserpic` (upload the RK logo), `/setdescription`
   ("Hi! I'm Sunny from Rising Knowledge. Ask me about Abacus, Vedic Maths, Handwriting, Pre-primary and IIT foundation programmes for your school."),
   and `/setcommands`:
   ```
   start - Say hello and see the menu
   enquiry - Send an enquiry for your school
   ```

### 2. Put the bot online (Cloudflare)
Needs a free Cloudflare account. In this folder:

```powershell
npx wrangler login
npx wrangler secret put BOT_TOKEN
npx wrangler secret put WEBHOOK_SECRET
npx wrangler deploy
```

- For `BOT_TOKEN` paste the token from BotFather.
- For `WEBHOOK_SECRET` type any long random text (letters, numbers, `_` and `-` only), and note it for step 3.
- `deploy` prints the bot's address, e.g. `https://rk-sunny-bot.<your-name>.workers.dev`.

### 3. Connect Telegram to the worker
Open this address in a browser once, filling in your token, worker address and secret:

```
https://api.telegram.org/bot<BOT_TOKEN>/setWebhook?url=https://rk-sunny-bot.<your-name>.workers.dev/webhook&secret_token=<WEBHOOK_SECRET>&allowed_updates=["message","callback_query"]
```

It should answer `"Webhook was set"`.

### 4. Choose where enquiries arrive
1. In Telegram, send `/myid` to your bot (or add the bot to a team group and send `/myid` there).
2. Copy the number into `ADMIN_CHAT_ID` in `wrangler.toml` and run `npx wrangler deploy` again.

### 5. Show it on the website
Put the bot's username (without `@`) in `telegramBot` in `src/data/site.ts`, commit and push.
A "Chat on Telegram" button appears on every page and in the contact section.

## Changing what Sunny says
All texts are at the top of `worker.js` (`TEXT`). Edit, then run `npx wrangler deploy`.
