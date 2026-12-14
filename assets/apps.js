/*
  The list of apps shown on the site. To add an app, copy one block and edit it.

  name         shown as the heading
  tagline      one short line under the name
  description  two or three sentences
  platform     small note such as "For iPhone" (optional)
  icon         square app icon, 180 px or larger
  image        main image, a phone screenshot (portrait). One per language, or one string for all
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
    image: { en: "assets/debtuo-home-en.jpg", ru: "assets/debtuo-home-ru.jpg" },
    links: [
      { type: "appstore", url: "https://apps.apple.com/app/id6823064272" },
      { type: "web", url: "https://komdil.github.io/debtuo-site/" }
    ]
  }
];
