/* =====================================================================
   AROMBHOK - SITE DATA
   This is the ONLY file you need to edit for films, links and contacts.
   Keep the quotes "" and the commas, then save and refresh the browser.
   ===================================================================== */

/* ---------- 1. BRAND AND CONTACT DETAILS ---------- */
const SITE = {
  name:        "AROMBHOK",
  tagline:     "Every Story Has a Beginning.",
  description: "A creative film production and storytelling platform making short films, videos and visual stories.",
  logo:        "images/logo.png",               // REPLACE LOGO (use "" for no logo)
  email:       "arombhok0@gmail.com",
  phone:       "+8801607312748",
  location:    "Rajshahi",
  youtube:     "https://www.youtube.com/@Arombhok",   // full link starting with https://
  facebook:    "https://www.facebook.com/profile.php?id=61597107521476"      // full link starting with https://
};

/* ---------- 2. FILMS ----------
   Each { ... } block is one film. It automatically appears behind the door
   (in this order), as a gallery card and as a synopsis entry. Copy a block to add a film; delete to remove.

   id      : short unique name, no spaces (used in page links)
   poster  : REPLACE with your image, e.g. "images/my-poster.jpg"
             (portrait, 2:3 shape, about 600 x 900 pixels)
   youtube : REPLACE with the film's YouTube link
--------------------------------- */
const FILMS = [
  {
    id: "tathakothito oitijjo",
    title: "Tathakothito Oitijjo",                                      // sample title
    poster: "images/poster1.png",  // REPLACE POSTER 1
    year: "2026",
    release: "Coming soon",
    genre: "Drama",
    short: "",
    synopsis: "Haunted by the memories of past bullying and ragging, a young boy struggles with deep psychological trauma that continues to shape his present life. As the scars of his past resurface, he faces an emotional battle between confronting those who broke him and finding the courage to overcome the pain buried within.",
    youtube: "https://www.youtube.com/"                            // REPLACE LINK 1
  },
  /*{
    id: "after-the-rain",
    title: "After the Rain",                                       // sample title
    poster: "images/poster2.jpg",    // REPLACE POSTER 2
    year: "2026",
    release: "Coming soon",
    genre: "Romance",
    short: "Two strangers, one shelter, one evening.",
    synopsis: "A sudden monsoon storm traps two strangers under the same tea stall. By the time the sky clears, each has told the other something they have never said aloud.",
    youtube: "https://www.youtube.com/"                            // REPLACE LINK 2
  },
  {
    id: "platform-nine",
    title: "The Night Platform",                                   // sample title
    poster: "images/poster3.jpg",   // REPLACE POSTER 3
    year: "2025",
    release: "Coming soon",
    genre: "Mystery",
    short: "The last train never seems to leave.",
    synopsis: "A student waiting for the last train notices that the same passenger passes him again and again. To get home, he has to find out why.",
    youtube: "https://www.youtube.com/"                            // REPLACE LINK 3
  }*/
];
