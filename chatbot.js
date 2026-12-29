// FYNDY, the FYND help assistant: answers from information already on the site and hands over to WhatsApp.
// Nothing typed here is sent or stored unless the visitor opens WhatsApp and presses Send.
(() => {
  const WHATSAPP = "https://wa.me/917510900094";
  const { topics, start: START } = window.FYNDY_DATA; // chatbot-data.js
  const TOPICS = Object.fromEntries(topics.map((topic) => [topic.id, topic]));

  const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  };

  const picture = (src, className, size) => {
    const img = el("img", className);
    img.src = src;
    img.alt = "";
    [img.width, img.height] = size;
    return img;
  };
  const avatar = () => picture("assets/fyndy-head.webp", "chat-avatar", [192, 192]);

  const toggle = el("button", "chat-toggle");
  toggle.append(avatar(), "Ask FYNDY");
  toggle.type = "button";
  toggle.setAttribute("aria-expanded", "false");
  toggle.setAttribute("aria-controls", "fynd-chat");

  const panel = el("section", "chat-panel");
  panel.id = "fynd-chat";
  panel.hidden = true;
  panel.setAttribute("aria-label", "Chat with FYNDY");

  const head = el("div", "chat-head");
  const close = el("button", "chat-close", "×");
  close.type = "button";
  close.setAttribute("aria-label", "Close chat");
  const name = el("strong", "chat-name");
  name.append(avatar(), "FYNDY");
  head.append(name, close);

  const log = el("div", "chat-log");
  log.setAttribute("role", "log");
  log.setAttribute("aria-live", "polite");

  const form = el("form", "chat-form");
  const input = el("input");
  input.placeholder = "Type your question…";
  input.setAttribute("aria-label", "Your question");
  input.maxLength = 300;
  const send = el("button", "", "Send");
  send.type = "submit";
  form.append(input, send);
  panel.append(head, log, form);

  const say = (text, who = "bot") => {
    const bubble = el("p", `chat-msg chat-msg--${who}`, text);
    log.append(bubble);
    return bubble;
  };

  const offer = (keys = [], links = []) => {
    const row = el("div", "chat-chips");
    links.forEach((link) => {
      const a = el("a", "chat-chip chat-chip--link", link.text);
      a.href = link.href;
      if (link.href.startsWith("#")) a.addEventListener("click", () => open(false));
      else if (!link.href.startsWith("tel:")) { a.target = "_blank"; a.rel = "noopener"; }
      row.append(a);
    });
    keys.forEach((key) => {
      const chip = el("button", "chat-chip", TOPICS[key].label);
      chip.type = "button";
      chip.addEventListener("click", () => ask(TOPICS[key].label, key));
      row.append(chip);
    });
    log.append(row);
  };

  const ask = (question, key) => {
    const mine = say(question, "me");
    const found = key || topics.find((topic) => topic.match.test(question.toLowerCase()))?.id;
    if (found) {
      const topic = TOPICS[found];
      say(topic.answer);
      offer(topic.next || START.filter((name) => name !== found), topic.links);
    } else {
      say("Hmm, I don't know that one yet. The academy team can help you on WhatsApp.");
      offer(START, [whatsapp(question)]);
    }
    log.scrollTop = mine.offsetTop - 12;
  };

  const open = (show) => {
    panel.hidden = !show;
    toggle.setAttribute("aria-expanded", String(show));
    if (show && !log.childElementCount) {
      log.append(picture("assets/fyndy.webp", "chat-hero", [360, 456]));
      say("Hi, I'm FYNDY 👋 Ask me about our courses or anything about digital marketing and design.");
      offer(START);
    }
    if (show) input.focus({ preventScroll: true });
    else toggle.focus({ preventScroll: true });
  };

  toggle.addEventListener("click", () => open(panel.hidden));
  close.addEventListener("click", () => open(false));
  panel.addEventListener("keydown", (event) => { if (event.key === "Escape") open(false); });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const question = input.value.trim();
    if (!question) return;
    input.value = "";
    ask(question);
  });

  document.body.append(panel, toggle);
})();
