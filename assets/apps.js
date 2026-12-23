/*
  The list of apps shown on the site. To add an app, copy one block and edit it.

  name         shown as the heading
  tagline      one short line under the name
  description  two or three sentences
  platform     small note such as "For iPhone" (optional)
  icon         square app icon, 180 px or larger
  images       three or so portrait pictures (screenshots), shown as a fan of cards. A list per language
               { en: [...], ru: [...] }, or one plain list for all languages. The first card starts in front
  links        any number of links, shown as buttons in this order. type is one of:
                 "appstore"    App Store
                 "googleplay"  Google Play
                 "web"         the app's own website
                 "other"       anything else; give it a label: { en: "...", ru: "..." }
*/
window.TIDYCEDAR_APPS = [
  {
    id: "debtuo",
    name: "Debtuo",
    tagline: { en: "Who owes whom", ru: "Кто кому должен" },
    description: {
      en: "A private notebook of money you lent or borrowed. Write it down in seconds and see every balance at a glance. No account, no ads, and your data stays on your iPhone.",
      ru: "Личная записная книжка долгов. Записывайте за пару секунд, сколько вы дали или взяли в долг, и сразу видьте все балансы. Без регистрации и рекламы, данные остаются на вашем iPhone."
    },
    platform: { en: "For iPhone", ru: "Для iPhone" },
    icon: "assets/app-icon-180.png",
    images: {
      en: ["assets/debtuo-home-en.jpg", "assets/debtuo-history-en.jpg", "assets/debtuo-reminders-en.jpg"],
      ru: ["assets/debtuo-home-ru.jpg", "assets/debtuo-history-ru.jpg", "assets/debtuo-reminders-ru.jpg"]
    },
    links: [
      { type: "appstore", url: "https://apps.apple.com/app/id6823064272" },
      { type: "web", url: "https://komdil.github.io/debtuo-site/" }
    ]
  },
  {
    id: "dreamtales",
    name: "DreamTales",
    tagline: { en: "Bedtime folk tales", ru: "Сказки на ночь" },
    description: {
      en: "Folk tales from around the world for children aged 3 to 8. A picture on every page, a calm narrator, and each word lights up as it is read. Night mode and a sleep timer for bedtime.",
      ru: "Народные сказки со всего света для детей от 3 до 8 лет. Картинка на каждой странице, спокойный голос рассказчика и подсветка каждого слова. Ночной режим и таймер сна."
    },
    platform: { en: "Coming soon to the App Store", ru: "Скоро в App Store" },
    icon: "assets/dreamtales-icon-180.png",
    images: {
      en: ["assets/dreamtales-reader-en.jpg", "assets/dreamtales-tale-teremok.jpg", "assets/dreamtales-tale-afandi.jpg"],
      ru: ["assets/dreamtales-reader-ru.jpg", "assets/dreamtales-tale-teremok.jpg", "assets/dreamtales-tale-afandi.jpg"]
    },
    links: [
      { type: "web", url: "https://dreamtales.tidycedar.com/" }
    ]
  }
];
