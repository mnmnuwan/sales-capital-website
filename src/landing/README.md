# The landing page for ads, at /landing-page/
- Hidden on purpose. No page links to it, and it carries its own "do not list" line for Google, which stays after launch. Never add it to the menu, the footer or a sitemap. Hidden means unlisted, not locked: anyone who has the address can open it.
- Words, photos and numbers: content/landing-page.json (editing screen: Landing page for ads). Service names, the guarantee, client logos and quotes, the last heading, the form and the phone number come from the same files as the rest of the website.
- content/landing-page.json > score > sample must stay true until the scoreboard shows real numbers.
- Add ?brand=Name to the address and the shop signs show that name.
- scenes/: street (six switches, ten lights), pit stop, ride, scoreboard. scripts/main.js: scrolling, zooms and links to the form. scripts/phone.js: on phones each scene plays by itself and one swipe goes on. land.css is kept apart from styles/home.css.
- It started as a copy of ../Website - zoom test, which is left as it was.
