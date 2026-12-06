// Offline test: runs the bot logic against fake Telegram updates and prints the API calls it would make.
import { handle } from "./worker.js";
const calls = [];
globalThis.fetch = async (url, init) => {
  calls.push([url.split("/").pop(), JSON.parse(init.body)]);
  return new Response("{}", { status: 200 });
};
const env = { BOT_TOKEN: "x", ADMIN_CHAT_ID: "999" };
const from = { id: 5, first_name: "Asha", username: "asha_p" };
const run = async (label, update) => {
  calls.length = 0;
  await handle(update, env);
  console.log(`\n# ${label}`);
  for (const [m, b] of calls) console.log(`  ${m} -> ${b.chat_id ?? ""} ${(b.text ?? "").split("\n")[0].slice(0, 70)}`);
};
const pm = (extra) => ({ message: { message_id: 1, chat: { id: 5, type: "private" }, from, ...extra } });
await run("start", pm({ text: "/start" }));
await run("enquiry button", { callback_query: { id: "q", data: "enquiry", message: { chat: { id: 5 } } } });
await run("programmes button", { callback_query: { id: "q", data: "programmes", message: { chat: { id: 5 } } } });
await run("shares contact", pm({ contact: { phone_number: "+919999999999" } }));
await run("school details", pm({ text: "Sunrise School, Guntur, 400", reply_to_message: { text: "📝 Lovely! Please reply with your school name, city/town and number of students." } }));
await run("free question", pm({ text: "Do you train teachers?" }));
await run("team replies", { message: { message_id: 7, chat: { id: 999, type: "private" }, from: { id: 1 }, text: "Yes, we do!", reply_to_message: { text: "💬 Message ... #u5" } } });
await run("myid", pm({ text: "/myid" }));
