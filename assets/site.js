(function () {
  "use strict";

  /* ------------------------------------------------------------------
     Sending messages

     There is no backend yet. While ENDPOINT is empty, deliver() only
     pretends to send: it waits a moment and reports success, and the
     message goes nowhere. Do not publish the site in that state.

     When the backend exists, put its address in ENDPOINT. It receives
     a POST with JSON: { kind: "contact" | "wish", lang, ...fields }
     and must answer with a 2xx status on success.
  ------------------------------------------------------------------- */
  var ENDPOINT = "";

  function deliver(kind, fields) {
    var body = Object.assign({ kind: kind, lang: lang }, fields);
    if (!ENDPOINT) {
      console.warn("Tidycedar: no backend set, this message was not sent.", body);
      return new Promise(function (resolve) { setTimeout(resolve, 700); });
    }
    return fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body)
    }).then(function (res) {
      if (!res.ok) throw new Error("HTTP " + res.status);
    });
  }

  /* ------------------------------------------------------------------
     Text in both languages
  ------------------------------------------------------------------- */
  var TEXT = {
    en: {
      "doc.title": "Tidycedar: simple, private apps",
      "skip": "Skip to the apps",
      "nav.apps": "Apps",
      "nav.wish": "Suggest an app",
      "nav.contact": "Contact",
      "hero.title": "Simple, private apps for everyday life.",
      "hero.lead": "Tidycedar is a small independent studio. Each app does one job well, collects as little data as it can, and shows its price up front.",
      "hero.cta1": "See the apps",
      "hero.cta2": "Suggest an app",
      "apps.title": "Apps",
      "apps.next.title": "The next app could start with your idea.",
      "apps.next.text": "Tell us what you wish an app could do. It takes about a minute.",
      "link.appstore": "Download on the App Store",
      "link.googleplay": "Get it on Google Play",
      "link.web": "App website",
      "shot.alt": "{name} on a phone",
      "values.title": "How we work",
      "values.1.h": "One job per app",
      "values.1.p": "Each app does one thing and stays easy to use.",
      "values.2.h": "As little data as possible",
      "values.2.p": "We collect only what the app needs to work, and say plainly what that is.",
      "values.3.h": "Prices up front",
      "values.3.p": "You see the price before you pay, and the free version is useful on its own.",
      "wish.title": "What app do you wish existed?",
      "wish.text": "Answer four short questions. Your wish goes straight to the person who builds the apps.",
      "wish.note": "Your email is optional and used only to reply.",
      "chat.log": "Conversation",
      "chat.inputLabel": "Your answer",
      "chat.reply": "Reply",
      "chat.q.wish": "Hi. What do you wish an app could do for you?",
      "chat.q.who": "Who would use it?",
      "chat.q.today": "How do you handle this today?",
      "chat.q.email": "Want a reply? Leave your email, or skip this.",
      "chat.ph.wish": "Describe the app",
      "chat.ph.other": "Or write your own answer",
      "chat.ph.email": "name@example.com",
      "chat.who.me": "Just me",
      "chat.who.family": "My family",
      "chat.who.work": "My work or business",
      "chat.today.nothing": "I don't",
      "chat.today.paper": "Paper or notes",
      "chat.today.app": "Another app",
      "chat.skip": "Skip",
      "chat.review": "Here is your wish. Send it?",
      "chat.label.wish": "Wish",
      "chat.label.who": "For",
      "chat.label.today": "Today",
      "chat.label.email": "Email",
      "chat.noEmail": "not given",
      "chat.send": "Send wish",
      "chat.sending": "Sending…",
      "chat.restart": "Start over",
      "chat.sent": "Wish sent. Thank you, every wish gets read.",
      "chat.another": "Send another wish",
      "chat.error": "The wish wasn't sent. Check your connection and press “Send wish” again.",
      "chat.err.empty": "Write a few words first.",
      "chat.err.email": "That doesn't look like an email address. Check it, or press “Skip”.",
      "contact.title": "Write to us",
      "contact.text": "Questions, ideas or a problem with an app. You can also email <a href=\"mailto:hello@tidycedar.com\">hello@tidycedar.com</a>.",
      "contact.name": "Your name (optional)",
      "contact.email": "Email",
      "contact.message": "Message",
      "contact.send": "Send message",
      "contact.sending": "Sending…",
      "contact.sent.h": "Message sent.",
      "contact.sent.p": "We'll reply to {email}.",
      "contact.again": "Write another message",
      "contact.error": "The message wasn't sent. Check your connection and press “Send message” again.",
      "contact.err.emailEmpty": "Enter your email so we can reply.",
      "contact.err.emailBad": "Enter an email address like name@example.com.",
      "contact.err.message": "Write your message first."
    },
    ru: {
      "doc.title": "Tidycedar: простые и приватные приложения",
      "skip": "Перейти к приложениям",
      "nav.apps": "Приложения",
      "nav.wish": "Предложить идею",
      "nav.contact": "Связаться",
      "hero.title": "Простые и приватные приложения на каждый день.",
      "hero.lead": "Tidycedar — небольшая независимая студия. Каждое приложение хорошо делает одно дело, собирает как можно меньше данных и сразу показывает цену.",
      "hero.cta1": "Смотреть приложения",
      "hero.cta2": "Предложить идею",
      "apps.title": "Приложения",
      "apps.next.title": "Следующее приложение может начаться с вашей идеи.",
      "apps.next.text": "Расскажите, какого приложения вам не хватает. Это займёт около минуты.",
      "link.appstore": "Загрузить в App Store",
      "link.googleplay": "Скачать в Google Play",
      "link.web": "Сайт приложения",
      "shot.alt": "{name} на экране телефона",
      "values.title": "Как мы работаем",
      "values.1.h": "Одно приложение, одно дело",
      "values.1.p": "Каждое приложение решает одну задачу и остаётся простым.",
      "values.2.h": "Минимум данных",
      "values.2.p": "Собираем только то, без чего приложение не работает, и прямо говорим, что именно.",
      "values.3.h": "Цена видна сразу",
      "values.3.p": "Вы видите цену до оплаты, а бесплатная версия полезна и сама по себе.",
      "wish.title": "Какого приложения вам не хватает?",
      "wish.text": "Ответьте на четыре коротких вопроса. Ваше пожелание попадёт прямо к тому, кто делает приложения.",
      "wish.note": "Почта не обязательна и нужна только для ответа.",
      "chat.log": "Переписка",
      "chat.inputLabel": "Ваш ответ",
      "chat.reply": "Ответить",
      "chat.q.wish": "Здравствуйте. Что должно уметь приложение, которого вам не хватает?",
      "chat.q.who": "Кто будет им пользоваться?",
      "chat.q.today": "Как вы решаете эту задачу сейчас?",
      "chat.q.email": "Хотите получить ответ? Оставьте почту или пропустите этот шаг.",
      "chat.ph.wish": "Опишите приложение",
      "chat.ph.other": "Или напишите свой ответ",
      "chat.ph.email": "name@example.com",
      "chat.who.me": "Только я",
      "chat.who.family": "Моя семья",
      "chat.who.work": "Моя работа или бизнес",
      "chat.today.nothing": "Никак",
      "chat.today.paper": "На бумаге или в заметках",
      "chat.today.app": "В другом приложении",
      "chat.skip": "Пропустить",
      "chat.review": "Вот ваше пожелание. Отправить?",
      "chat.label.wish": "Пожелание",
      "chat.label.who": "Для кого",
      "chat.label.today": "Сейчас",
      "chat.label.email": "Почта",
      "chat.noEmail": "не указана",
      "chat.send": "Отправить пожелание",
      "chat.sending": "Отправляем…",
      "chat.restart": "Начать заново",
      "chat.sent": "Пожелание отправлено. Спасибо, мы читаем каждое.",
      "chat.another": "Отправить ещё одно",
      "chat.error": "Пожелание не отправлено. Проверьте соединение и нажмите «Отправить пожелание» ещё раз.",
      "chat.err.empty": "Сначала напишите пару слов.",
      "chat.err.email": "Это не похоже на адрес почты. Проверьте его или нажмите «Пропустить».",
      "contact.title": "Напишите нам",
      "contact.text": "Вопросы, идеи или проблема с приложением. Можно написать и на почту: <a href=\"mailto:hello@tidycedar.com\">hello@tidycedar.com</a>.",
      "contact.name": "Ваше имя (необязательно)",
      "contact.email": "Почта",
      "contact.message": "Сообщение",
      "contact.send": "Отправить сообщение",
      "contact.sending": "Отправляем…",
      "contact.sent.h": "Сообщение отправлено.",
      "contact.sent.p": "Мы ответим на {email}.",
      "contact.again": "Написать ещё одно",
      "contact.error": "Сообщение не отправлено. Проверьте соединение и нажмите «Отправить сообщение» ещё раз.",
      "contact.err.emailEmpty": "Укажите почту, чтобы мы могли ответить.",
      "contact.err.emailBad": "Укажите адрес почты, например name@example.com.",
      "contact.err.message": "Сначала напишите сообщение."
    }
  };

  var LANGS = ["en", "ru"];
  var lang = pickLanguage();

  function pickLanguage() {
    var fromUrl = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(fromUrl) >= 0) return fromUrl;
    try {
      var saved = localStorage.getItem("lang");
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { /* storage blocked: fall through */ }
    return (navigator.language || "en").toLowerCase().indexOf("ru") === 0 ? "ru" : "en";
  }

  function t(key, vars) {
    var s = TEXT[lang][key] || TEXT.en[key] || key;
    if (vars) Object.keys(vars).forEach(function (k) { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }

  /* A value that is either one string or { en: "...", ru: "..." } */
  function pick(value) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    return value[lang] || value.en || "";
  }

  function $(id) { return document.getElementById(id); }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function isEmail(s) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(s); }

  function applyLanguage() {
    document.documentElement.lang = lang;
    document.title = t("doc.title");
    document.querySelectorAll("[data-i18n]").forEach(function (n) { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll("[data-i18n-html]").forEach(function (n) { n.innerHTML = t(n.dataset.i18nHtml); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (n) { n.setAttribute("aria-label", t(n.dataset.i18nAria)); });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    renderApps();
    renderChat(false);
    refreshContactText();
  }

  document.querySelectorAll(".lang button").forEach(function (b) {
    b.addEventListener("click", function () {
      lang = b.dataset.lang;
      try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
      applyLanguage();
    });
  });

  /* ------------------------------------------------------------------
     Apps (data in assets/apps.js)
  ------------------------------------------------------------------- */
  /* A fan of cards. One card is in front; a click on a side card brings it forward,
     a click on the front card shows the next one. */
  function renderDeck(app, pics) {
    var shot = el("div", "app-shot");
    var deck = el("div", "deck");
    deck.setAttribute("role", "group");
    deck.setAttribute("aria-label", t("shot.alt", { name: app.name }));
    var front = 0, n = pics.length;
    var cards = pics.map(function (src, i) {
      var b = el("button", "card");
      b.type = "button";
      var img = el("img");
      img.src = src; img.alt = t("shot.alt", { name: app.name }) + " " + (i + 1) + "/" + n;
      img.loading = "lazy"; img.draggable = false;
      b.appendChild(img);
      b.addEventListener("click", function () {
        front = (i === front) ? (front + 1) % n : i;
        place();
      });
      deck.appendChild(b);
      return b;
    });
    function place() {
      cards.forEach(function (b, i) {
        var d = (i - front + n) % n;
        b.dataset.pos = n < 2 ? "front" : d === 0 ? "front" : d === 1 ? "right" : d === n - 1 ? "left" : "back";
        b.setAttribute("aria-current", d === 0 ? "true" : "false");
      });
    }
    place();
    shot.appendChild(deck);
    return shot;
  }

  function renderApps() {
    var list = $("app-list");
    var apps = window.TIDYCEDAR_APPS || [];
    list.textContent = "";
    apps.forEach(function (app) {
      var card = el("article", "app");
      var text = el("div", "app-text");

      var head = el("div", "app-head");
      if (app.icon) {
        var icon = el("img", "app-icon");
        icon.src = app.icon; icon.alt = ""; icon.width = 68; icon.height = 68;
        head.appendChild(icon);
      }
      var names = el("div");
      names.appendChild(el("h3", "app-name", app.name));
      if (app.tagline) names.appendChild(el("p", "app-tagline", pick(app.tagline)));
      head.appendChild(names);
      text.appendChild(head);

      text.appendChild(el("p", "app-desc", pick(app.description)));

      var links = el("p", "app-links");
      (app.links || []).forEach(function (link, i) {
        var a = el("a", "btn " + (i === 0 ? "btn-primary" : "btn-quiet"),
          link.label ? pick(link.label) : t("link." + link.type));
        a.href = link.url;
        links.appendChild(a);
      });
      text.appendChild(links);
      if (app.platform) text.appendChild(el("p", "app-platform", pick(app.platform)));
      card.appendChild(text);

      var pics = pick(app.images) || (app.image ? [pick(app.image)] : []);
      if (pics.length) card.appendChild(renderDeck(app, pics));
      list.appendChild(card);
    });
  }

  /* ------------------------------------------------------------------
     Wish chat: four questions, a review, then send
  ------------------------------------------------------------------- */
  var STEPS = [
    { id: "wish",  chips: [],                                                     ph: "chat.ph.wish" },
    { id: "who",   chips: ["chat.who.me", "chat.who.family", "chat.who.work"],    ph: "chat.ph.other" },
    { id: "today", chips: ["chat.today.nothing", "chat.today.paper", "chat.today.app"], ph: "chat.ph.other" },
    { id: "email", chips: ["chat.skip"],                                          ph: "chat.ph.email" }
  ];

  /* An answer is { text } when typed, or { key } when a ready answer was picked,
     so that picked answers follow the language switch. */
  var chat;
  function resetChat() { chat = { step: 0, answers: {}, status: "asking", error: "" }; }
  resetChat();

  function answerText(a) { return a ? (a.key ? t(a.key) : a.text) : ""; }

  function bubble(from, text) { return el("div", "msg msg-" + from, text); }

  function renderChat(animateLast) {
    var log = $("chat-log"), chips = $("chat-chips"), actions = $("chat-actions");
    var form = $("chat-form"), input = $("chat-input"), error = $("chat-error");
    log.textContent = ""; chips.textContent = ""; actions.textContent = "";

    var asked = chat.status === "asking" ? chat.step : STEPS.length - 1;
    for (var i = 0; i <= asked; i++) {
      log.appendChild(bubble("bot", t("chat.q." + STEPS[i].id)));
      var a = chat.answers[STEPS[i].id];
      if (a) log.appendChild(bubble("me", answerText(a)));
    }

    if (chat.status !== "asking") {
      var review = bubble("bot", t("chat.review"));
      var dl = el("dl");
      STEPS.forEach(function (s) {
        var a = chat.answers[s.id];
        var skipped = s.id === "email" && a.key === "chat.skip";
        dl.appendChild(el("dt", "", t("chat.label." + s.id)));
        dl.appendChild(el("dd", "", skipped ? t("chat.noEmail") : answerText(a)));
      });
      review.appendChild(dl);
      log.appendChild(review);
    }
    if (chat.status === "sent") log.appendChild(bubble("bot", t("chat.sent")));

    if (animateLast && log.lastChild) log.lastChild.classList.add("msg-new");
    log.scrollTop = log.scrollHeight;

    var asking = chat.status === "asking";
    form.hidden = !asking;
    actions.hidden = asking;
    error.hidden = !chat.error;
    error.textContent = chat.error ? t(chat.error) : "";

    if (asking) {
      var step = STEPS[chat.step];
      input.type = step.id === "email" ? "email" : "text";
      input.autocomplete = step.id === "email" ? "email" : "off";
      input.placeholder = t(step.ph);
      step.chips.forEach(function (key) {
        var b = el("button", "chip", t(key));
        b.type = "button";
        b.addEventListener("click", function () { answer({ key: key }); });
        chips.appendChild(b);
      });
    } else if (chat.status === "sent") {
      actions.appendChild(actionButton("chat.another", "btn-quiet", function () {
        resetChat(); renderChat(true); $("chat-input").focus();
      }));
    } else {
      var sending = chat.status === "sending";
      var send = actionButton(sending ? "chat.sending" : "chat.send", "btn-mint", sendWish);
      send.disabled = sending;
      actions.appendChild(send);
      var restart = actionButton("chat.restart", "btn-quiet", function () {
        resetChat(); renderChat(true); $("chat-input").focus();
      });
      restart.disabled = sending;
      actions.appendChild(restart);
    }
  }

  function actionButton(key, cls, onClick) {
    var b = el("button", "btn " + cls, t(key));
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  }

  function answer(a) {
    var step = STEPS[chat.step];
    if (a.text != null) {
      a.text = a.text.trim();
      if (!a.text) { chat.error = "chat.err.empty"; renderChat(false); return; }
      if (step.id === "email" && !isEmail(a.text)) { chat.error = "chat.err.email"; renderChat(false); return; }
    }
    chat.error = "";
    chat.answers[step.id] = a;
    $("chat-input").value = "";
    if (chat.step < STEPS.length - 1) {
      chat.step += 1;
      renderChat(true);
      $("chat-input").focus({ preventScroll: true });
    } else {
      chat.status = "review";
      renderChat(true);
      var first = $("chat-actions").querySelector("button");
      if (first) first.focus({ preventScroll: true });
    }
  }

  function sendWish() {
    chat.status = "sending"; chat.error = "";
    renderChat(false);
    var a = chat.answers;
    deliver("wish", {
      wish: answerText(a.wish),
      who: answerText(a.who),
      today: answerText(a.today),
      email: a.email.key ? "" : a.email.text
    }).then(function () {
      chat.status = "sent";
      renderChat(true);
    }).catch(function () {
      chat.status = "review"; chat.error = "chat.error";
      renderChat(false);
    }).then(function () {
      var first = $("chat-actions").querySelector("button");
      if (first) first.focus({ preventScroll: true });
    });
  }

  $("chat-form").addEventListener("submit", function (e) {
    e.preventDefault();
    answer({ text: $("chat-input").value });
  });

  /* ------------------------------------------------------------------
     Contact form
  ------------------------------------------------------------------- */
  var contact = { errors: {}, failed: false, sending: false, sentTo: "" };

  function refreshContactText() {
    ["email", "message"].forEach(function (name) {
      var field = $("c-" + name), msg = $("c-" + name + "-err"), key = contact.errors[name];
      msg.hidden = !key;
      msg.textContent = key ? t(key) : "";
      if (key) field.setAttribute("aria-invalid", "true"); else field.removeAttribute("aria-invalid");
    });
    $("contact-error").hidden = !contact.failed;
    $("contact-error").textContent = contact.failed ? t("contact.error") : "";
    $("contact-submit").textContent = t(contact.sending ? "contact.sending" : "contact.send");
    $("contact-submit").disabled = contact.sending;
    $("contact-sent-text").textContent = t("contact.sent.p", { email: contact.sentTo });
  }

  $("contact-form").addEventListener("submit", function (e) {
    e.preventDefault();
    if (contact.sending) return;
    var form = e.target;
    var email = form.email.value.trim(), message = form.message.value.trim();
    contact.errors = {};
    contact.failed = false;
    if (!email) contact.errors.email = "contact.err.emailEmpty";
    else if (!isEmail(email)) contact.errors.email = "contact.err.emailBad";
    if (!message) contact.errors.message = "contact.err.message";
    if (contact.errors.email || contact.errors.message) {
      refreshContactText();
      (contact.errors.email ? form.email : form.message).focus();
      return;
    }
    /* The hidden "website" field is a trap for bots: people never fill it. */
    if (form.website.value) { showSent(email); return; }

    contact.sending = true;
    refreshContactText();
    deliver("contact", { name: form.name.value.trim(), email: email, message: message })
      .then(function () { showSent(email); })
      .catch(function () { contact.failed = true; })
      .then(function () { contact.sending = false; refreshContactText(); });
  });

  function showSent(email) {
    contact.sentTo = email;
    $("contact-form").reset();
    $("contact-form").hidden = true;
    $("contact-sent").hidden = false;
    refreshContactText();
    $("contact-sent").focus({ preventScroll: true });
  }

  $("contact-again").addEventListener("click", function () {
    $("contact-sent").hidden = true;
    $("contact-form").hidden = false;
    $("c-message").focus();
  });

  applyLanguage();
})();
