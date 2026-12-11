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
    poster: "images/poster1.jpeg",  // REPLACE POSTER 1
    year: "2026",
    release: "Coming soon",
    genre: "Drama",
    short: "Haunted by the memories of past bullying and ragging, a young boy struggles with deep psychological trauma that continues to shape his present life. As the scars of his past resurface, he faces an emotional battle between confronting those who broke him and finding the courage to overcome the pain buried within.",
    synopsis: "A young boy carries the invisible scars of his past, haunted by memories of bullying and ragging.What once seemed like harmless jokes to others became a source of deep emotional trauma for him.Even as time passes, the painful memories continue to follow him into his everyday life.He struggles with fear, loneliness, and the inability to express what he has been through.Trapped between his painful past and uncertain present, he slowly begins to question his own strength.But eventually, he realizes that confronting his trauma is the first step towards healing and finding himself again.",
    youtube: "https://www.youtube.com/"                            // REPLACE LINK 1
  },
  {
    id: "Curse Card",
    title: "Curse Card",                                       // sample title
    poster: "images/poster2.jpeg",    // REPLACE POSTER 2
    year: "2027",
    release: "Coming soon",
    genre: "Psychological thriller",
    short: "What happens when someone tries to fix something that was never meant to be changed? ",
    synopsis: "",
    youtube: "https://www.youtube.com/"                            // REPLACE LINK 2
  },
  {
    id: "Otupor",
    title: "Otupor",                                       // sample title
    poster: "images/poster3.png",    // REPLACE POSTER 3
    year: "2026",
    release: "",
    genre: "Drama",
    short: "A boy silently struggles with every aspect of his life, hiding his pain behind a smile while fighting battles no one knows about. But when everything seems lost, he finally realizes that sometimes, the change he desperately needs must begin with himself. ",
    synopsis: "A boy struggles silently with every aspect of his life, facing battles that no one around him can see.Behind his ordinary smile lies a world full of pain, pressure, failures, and unanswered questions.Unable to express what he feels, he keeps everything buried within himself until life pushes him to his limits. But through this darkness, he finally realizes that the first step towards change must come from within.",
    youtube: "https://www.facebook.com/reel/1655025932672105 "                            // REPLACE LINK 3
  },
  /*{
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
