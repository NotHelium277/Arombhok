/* =====================================================================
   AROMBHOK - SITE LOGIC
   Builds the header, footer, door, gallery, synopsis and contact list
   from js/data.js. You normally do not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  const PAGES = [
    ["index.html", "Home"], ["about.html", "About"], ["films.html", "Films"],
    ["synopsis.html", "Synopsis"], ["contact.html", "Contact"]
  ];
  const current = document.body.dataset.page;

  /* ---------- Small helpers ---------- */
  // Creates an element: el("a", {class:"btn", href:"x"}, "text", childElement)
  function el(tag, attrs, ...children) {
    const node = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => node.setAttribute(k, v));
    node.append(...children.filter(Boolean));
    return node;
  }
  // A value still written as [SOMETHING] has not been filled in yet
  const isSet = v => Boolean(v) && !v.startsWith("[");
  const external = (href, text, cls) =>
    el("a", { href, class: cls || "", target: "_blank", rel: "noopener noreferrer" }, text);

  // Poster image. If it cannot load, the film title is shown instead.
  function poster(film, eager) {
    const frame = el("span", { class: "poster" }, el("span", { class: "poster-fallback" }, film.title));
    const img = el("img", {
      alt: "Poster of " + film.title, width: "600", height: "900",
      loading: eager ? "eager" : "lazy", decoding: "async"
    });
    img.addEventListener("error", () => img.remove());
    img.src = film.poster;
    frame.append(img);
    return frame;
  }

  function brand() {
    const link = el("a", { href: "index.html", class: "brand" });
    if (SITE.logo) link.append(el("img", { src: SITE.logo, alt: "" }));
    link.append(SITE.name);
    return link;
  }

  /* ---------- Header and mobile menu ---------- */
  function buildHeader() {
    const nav = el("nav", { id: "nav", "aria-label": "Main" });
    PAGES.forEach(([href, label]) => {
      const a = el("a", { href }, label);
      if (label.toLowerCase() === current) a.setAttribute("aria-current", "page");
      nav.append(a);
    });
    const toggle = el("button", { class: "menu-toggle", "aria-expanded": "false", "aria-controls": "nav" }, "Menu");
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("show");
      toggle.setAttribute("aria-expanded", String(open));
    });
    document.getElementById("header").append(el("div", { class: "wrap bar" }, brand(), toggle, nav));
  }

  /* ---------- Contact lines (footer and Contact page) ---------- */
  function contactList() {
    const rows = [
      ["Email", SITE.email, "mailto:" + SITE.email],
      ["Phone", SITE.phone, "tel:" + SITE.phone.replace(/[^+\d]/g, "")],
      ["Location", SITE.location, null],
      ["YouTube", SITE.youtube, SITE.youtube],
      ["Facebook", SITE.facebook, SITE.facebook]
    ];
    const list = el("dl", { class: "contact-list" });
    rows.forEach(([label, value, href]) => {
      let content = value;
      if (href && isSet(value)) {
        content = href.startsWith("http")
          ? external(href, "Visit our " + label)
          : el("a", { href }, value);
      }
      list.append(el("div", {}, el("dt", {}, label), el("dd", {}, content)));
    });
    return list;
  }

  /* ---------- Footer ---------- */
  function buildFooter() {
    document.getElementById("footer").append(
      el("div", { class: "wrap foot" },
        el("div", {}, brand(), el("p", {}, SITE.description), el("p", { class: "tag" }, SITE.tagline)),
        contactList()),
      el("p", { class: "wrap copy" }, `© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.`)
    );
  }

  /* ---------- THE FILM DOOR (Home page) ----------
     One door. Each time it opens, it shows the next film in FILMS.
     After the last film it starts again from the first. */
  function buildDoor() {
    const hall = document.getElementById("doors");
    if (!hall) return;
    const info = document.getElementById("door-info");
    if (!FILMS.length) {
      info.textContent = "New films are coming soon.";
      info.classList.add("show");
      return;
    }
    let next = 0;        // which film the next opening will show
    let isOpen = false;

    const doorway = el("span", { class: "doorway" },
      poster(FILMS[0], true),                   // behind the door
      el("span", { class: "leaf" },             // the swinging door
        el("span", { class: "face front" },
          el("span", { class: "panel top" }),
          el("span", { class: "panel bottom" }),
          el("span", { class: "knob" })),
        el("span", { class: "face back" })));
    const plate = el("span", { class: "plate" });
    const door = el("button", { type: "button", class: "door", "aria-expanded": "false" }, doorway, plate);

    function showHint(text) {
      plate.textContent = text;
      info.replaceChildren();
      info.classList.remove("show");
    }
    function showInfo(film) {
      plate.textContent = "Click the door to close it";
      info.replaceChildren(
        el("h3", {}, film.title),
        el("p", { class: "meta" }, `${film.genre} · ${film.year} · ${film.release}`),
        el("p", {}, film.short),
        el("div", { class: "actions" },
          external(film.youtube, "Watch Film", "btn"),
          el("a", { href: "synopsis.html#" + film.id, class: "btn ghost" }, "Read Synopsis")));
      info.classList.add("show");
    }

    door.addEventListener("click", () => {
      isOpen = !isOpen;
      if (isOpen) {
        const film = FILMS[next];
        // Swap the poster while the door is still closed
        doorway.querySelector(".poster").replaceWith(poster(film, true));
        next = (next + 1) % FILMS.length;
        showInfo(film);
      } else {
        showHint(FILMS.length > 1 ? "Open again for the next film" : "Open the door");
      }
      door.classList.toggle("open", isOpen);
      door.setAttribute("aria-expanded", String(isOpen));
    });

    hall.append(door);
    showHint("Open the door");
    // Load all posters early so they appear without delay
    FILMS.forEach(film => { new Image().src = film.poster; });
  }

  /* ---------- Poster gallery (Home and Films pages) ---------- */
  function buildGallery() {
    const grid = document.getElementById("gallery");
    if (!grid) return;
    FILMS.forEach(film => {
      grid.append(el("article", { class: "card" },
        el("a", { href: "synopsis.html#" + film.id, "aria-label": film.title + " synopsis" }, poster(film)),
        el("h3", {}, el("a", { href: "synopsis.html#" + film.id }, film.title)),
        el("p", { class: "meta" }, `${film.year} · ${film.genre}`),
        el("p", {}, film.short),
        external(film.youtube, "Watch Film", "btn")));
    });
  }

  /* ---------- Synopsis page ---------- */
  function buildSynopsis() {
    const list = document.getElementById("synopsis-list");
    if (!list) return;
    FILMS.forEach(film => {
      list.append(el("article", { class: "story", id: film.id },
        poster(film),
        el("div", {},
          el("h2", {}, film.title),
          el("p", { class: "meta" }, `${film.genre} · ${film.year} · Release: ${film.release}`),
          el("p", { class: "lead" }, film.short),
          el("p", {}, film.synopsis),
          external(film.youtube, "Watch Film", "btn"))));
    });
    // Entries are created after page load, so jump to the linked film now
    const target = location.hash && document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView();
  }

  buildHeader();
  buildDoor();
  buildGallery();
  buildSynopsis();
  const contact = document.getElementById("contact-details");
  if (contact) contact.append(contactList());
  buildFooter();
})();
