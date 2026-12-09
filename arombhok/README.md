# AROMBHOK website

"Every Story Has a Beginning."

## How to run
Unzip, then double-click `index.html`. Nothing to install.
An internet connection is needed only for the fonts.

## File structure
    arombhok/
    ├── index.html       Home (hero, film door, featured posters)
    ├── about.html       About
    ├── films.html       Poster gallery
    ├── synopsis.html    Stories and release information
    ├── contact.html     Contact
    ├── css/style.css    Colours, fonts, layout, door animation
    ├── js/data.js       YOUR CONTENT: films, links, contacts
    ├── js/main.js       Builds the pages from data.js
    ├── images/          Posters
    └── README.md

## What to replace (open js/data.js in Notepad or VS Code)

| To change | Edit |
|---|---|
| Email, phone, location | `email`, `phone`, `location` in `SITE` |
| YouTube channel, Facebook page | `youtube`, `facebook` in `SITE` (full `https://` link) |
| Logo image | replace `images/logo.png` (keep the same name) |
| Poster | the film's `poster` line (`REPLACE POSTER`) |
| Film's YouTube link | the film's `youtube` line (`REPLACE LINK`) |
| Title, year, release, genre, descriptions | the other lines in the film block |

Easiest way to change posters: replace `images/poster1.jpg`, `poster2.jpg`
and `poster3.jpg` with your own files, keeping the same names.
Or add a file to `images` and write `poster: "images/my-film.jpg"`.
Best size: 600 x 900 pixels, under about 200 KB. Names are case-sensitive online.

## Add a film
Copy one `{ ... }` block inside `FILMS`, paste it after the last one
(with a comma between blocks) and give it a new `id`.
It is added to the door's rotation, the gallery and the synopsis page.
The door shows the films in list order, one per opening.

## Text written directly in HTML
- Home introduction and tagline: `index.html`
- About text: `about.html`
- Page headings: the matching `.html` file

If you change the name or tagline, also update `index.html` and the page titles.

## Replace before publishing
- The three film titles and stories are invented samples.
- The About text is a draft; make it describe your real team.
- Film links point to the YouTube home page.
- The pictures in `images/` are sample drawings.

## Put it online (free)
Upload the folder's contents to GitHub Pages, Netlify or Cloudflare Pages.
`index.html` must be at the top level.

## If something goes blank
A missing quote or comma in `data.js` stops the films from appearing.
Undo your last edit, or press F12 and read the Console message.
# Arombhok
