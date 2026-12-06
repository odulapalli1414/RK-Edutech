/**
 * "Sunny" – the Rising Knowledge enquiry bot for Telegram.
 *
 * Runs free on Cloudflare Workers. Telegram sends every message to this worker (a "webhook"),
 * and the worker answers. No database is needed.
 *
 * What it does
 *  - /start shows a friendly welcome with buttons: Programmes, Olympiads, Contact, Send an enquiry.
 *  - "Send an enquiry" asks the visitor to share their phone number (one tap), then their school details.
 *  - Every enquiry or free-text message is forwarded to the RK team chat (ADMIN_CHAT_ID).
 *  - The team can REPLY to a forwarded message in Telegram and the bot passes the answer back to the visitor.
 *  - /myid tells you a chat's ID (used once during setup to find ADMIN_CHAT_ID).
 *
 * Settings (see README.md in this folder):
 *  BOT_TOKEN       secret – from @BotFather
 *  WEBHOOK_SECRET  secret – any long random text; Telegram sends it back so we know requests are genuine
 *  ADMIN_CHAT_ID   the chat that receives enquiries (your own chat with the bot, or a team group)
 */

const SCHOOL_PROMPT = "📝 Lovely! Please reply with your school name, city/town and number of students.";
const PHONE_BUTTON = "📱 Share my phone number";
const TAG = /#u(-?\d+)/; // marks which visitor a forwarded message came from

const PHONE = "+91 94937 73312";
const EMAIL = "rkedutechsolutions@gmail.com";
const WEBSITE = "https://odulapalli1414.github.io/RK-Edutech/";

const TEXT = {
  welcome: (name) =>
    `☀️ Hello ${name}! I'm <b>Sunny</b> from <b>Rising Knowledge Edutech Solutions</b>.\n\n` +
    `We help schools in Andhra Pradesh, Telangana and Karnataka grow happy, confident learners with ` +
    `Abacus, Vedic Maths, Handwriting, Pre-primary and IIT foundation programmes.\n\nHow can I help you today?`,
  programmes:
    "📚 <b>Our programmes</b>\n\n" +
    "🧸 <b>Pre-primary & Child Development</b> – play-based activity books for the youngest learners\n" +
    "🧮 <b>RK Abacus</b> – Classes 1 to 5 · 10 modules · fast mental maths\n" +
    "✏️ <b>Handwriting</b> – Classes 1 to 5 · neat, confident writing\n" +
    "📐 <b>RK Vedic Maths</b> – Classes 6 to 9 · 8 modules · speed and no maths phobia\n" +
    "🚀 <b>IIT foundation</b> – Classes 6 to 9 · strong concepts for competitive exams\n\n" +
    "Every programme comes with books, teacher training and fun activities.",
  olympiads:
    "🏆 <b>RK Olympiads</b>\n\nAbacus and Vedic Maths students compete at school level, then district level, " +
    "then zonal level. Every participant is celebrated with certificates, and winners take home medals and mementos.",
  contact:
    `📍 <b>Corporate office</b>\nGandhinagar, Vijayawada – 3, Andhra Pradesh\n\n📞 ${PHONE}\n✉️ ${EMAIL}\n🌐 ${WEBSITE}`,
  askPhone: "Wonderful! 😊 Tap the button below to share your phone number, so our team can call you back.",
  thanks: "🙏 Thank you! Our team has your enquiry and will call you soon.\n\nAnything else? Just type your question here.",
  gotMessage: "💛 Thanks! I've passed your message to our team. They'll reply right here soon.",
};

const menu = {
  inline_keyboard: [
    [{ text: "📚 Programmes", callback_data: "programmes" }, { text: "🏆 Olympiads", callback_data: "olympiads" }],
    [{ text: "✍️ Send an enquiry", callback_data: "enquiry" }],
    [{ text: "📞 Contact us", callback_data: "contact" }, { text: "🌐 Website", url: WEBSITE }],
  ],
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET") {
      return new Response("Sunny the RK bot is awake ☀️", { headers: { "content-type": "text/plain; charset=utf-8" } });
    }
    if (url.pathname !== "/webhook" || request.method !== "POST") return new Response("Not found", { status: 404 });
    if (request.headers.get("X-Telegram-Bot-Api-Secret-Token") !== env.WEBHOOK_SECRET) {
      return new Response("Forbidden", { status: 403 });
    }

    const update = await request.json().catch(() => null);
    if (update) {
      try {
        await handle(update, env);
      } catch (err) {
        console.error(err);
      }
    }
    return new Response("ok"); // always 200, so Telegram doesn't retry
  },
};

export async function handle(update, env) {
  const tg = (method, body) => callTelegram(env.BOT_TOKEN, method, body);
  const admin = String(env.ADMIN_CHAT_ID || "");

  // Button presses
  if (update.callback_query) {
    const q = update.callback_query;
    const chat = q.message.chat.id;
    await tg("answerCallbackQuery", { callback_query_id: q.id });
    if (q.data === "enquiry") return askPhone(tg, chat);
    if (TEXT[q.data]) return tg("sendMessage", { chat_id: chat, text: TEXT[q.data], parse_mode: "HTML", reply_markup: menu });
    return;
  }

  const msg = update.message;
  if (!msg) return;
  const chat = msg.chat.id;
  const text = (msg.text || "").trim();

  // /myid works everywhere, to find ADMIN_CHAT_ID during setup
  if (text.startsWith("/myid")) return tg("sendMessage", { chat_id: chat, text: `This chat's ID is ${chat}` });

  // Messages in the team chat: a reply to a forwarded enquiry goes back to that visitor
  if (admin && String(chat) === admin) {
    const tagged = msg.reply_to_message?.text?.match(TAG);
    if (tagged && text) {
      await tg("sendMessage", { chat_id: tagged[1], text: `💬 <b>Rising Knowledge team:</b>\n${escape(text)}`, parse_mode: "HTML" });
      return tg("sendMessage", { chat_id: chat, text: "✅ Sent.", reply_to_message_id: msg.message_id });
    }
    if (text.startsWith("/start") || text.startsWith("/help")) {
      return tg("sendMessage", {
        chat_id: chat,
        text: "👋 This is the RK team chat. New enquiries arrive here. Reply to one of them and I'll send your answer to that person.",
      });
    }
    return;
  }

  // Only chat privately with visitors (ignore groups the bot is added to)
  if (msg.chat.type !== "private") return;

  const who = describe(msg.from);

  if (text.startsWith("/start") || text.startsWith("/help") || text.startsWith("/menu")) {
    return tg("sendMessage", { chat_id: chat, text: TEXT.welcome(escape(msg.from.first_name || "there")), parse_mode: "HTML", reply_markup: menu });
  }
  if (text.startsWith("/enquiry")) return askPhone(tg, chat);

  // Shared phone number
  if (msg.contact) {
    await notify(tg, admin, `🆕 <b>New enquiry</b>\n${who}\n📞 ${escape(msg.contact.phone_number)}`, chat);
    return tg("sendMessage", { chat_id: chat, text: SCHOOL_PROMPT, reply_markup: { force_reply: true, input_field_placeholder: "School, city, students" } });
  }

  // Reply to the "school details" question
  if (msg.reply_to_message?.text === SCHOOL_PROMPT && text) {
    await notify(tg, admin, `🏫 <b>School details</b>\n${who}\n${escape(text)}`, chat);
    return tg("sendMessage", { chat_id: chat, text: TEXT.thanks, reply_markup: { remove_keyboard: true } });
  }

  // Anything else: pass it on to the team
  if (text || msg.photo || msg.document || msg.voice) {
    await notify(tg, admin, `💬 <b>Message</b>\n${who}\n${escape(text || msg.caption || "(sent a file)")}`, chat);
    if (!text && admin) await tg("forwardMessage", { chat_id: admin, from_chat_id: chat, message_id: msg.message_id });
    return tg("sendMessage", { chat_id: chat, text: TEXT.gotMessage, reply_markup: menu });
  }
}

function askPhone(tg, chat) {
  return tg("sendMessage", {
    chat_id: chat,
    text: TEXT.askPhone,
    reply_markup: { keyboard: [[{ text: PHONE_BUTTON, request_contact: true }]], resize_keyboard: true, one_time_keyboard: true },
  });
}

function notify(tg, admin, html, visitorChat) {
  if (!admin) return console.warn("ADMIN_CHAT_ID is not set; enquiry not forwarded");
  return tg("sendMessage", { chat_id: admin, text: `${html}\n\n↩️ Reply to this message to answer. #u${visitorChat}`, parse_mode: "HTML" });
}

function describe(u = {}) {
  const name = [u.first_name, u.last_name].filter(Boolean).join(" ") || "Someone";
  return `👤 ${escape(name)}${u.username ? ` (@${escape(u.username)})` : ""}`;
}

function escape(s) {
  return String(s).replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]);
}

async function callTelegram(token, method, body) {
  const res = await fetch(`https://api.telegram.org/bot${token}/${method}`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) console.error(method, res.status, await res.text());
  return res;
}
