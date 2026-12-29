(() => {
  "use strict";
  const books = Array.isArray(window.BOOKS) ? window.BOOKS : [];
  const node = (tag, text, cls) => { const el = document.createElement(tag); if (text) el.textContent = text; if (cls) el.className = cls; return el; };
  const link = (text, href, cls) => { const a = node("a", text, cls); a.href = href; return a; };
  const safe = (value) => { try { const u = new URL(value, location.href); return ["https:", "http:", "file:"].includes(u.protocol) ? u.href : null; } catch { return null; } };
  const cover = (book, cls) => { if (!book.cover || !safe(book.cover)) return null; const img = node("img", "", cls); img.src = book.cover; img.alt = "Cover of " + book.title; img.loading = "lazy"; return img; };
  function detail(book) {
    const main = document.getElementById("main");
    main.replaceChildren(document.getElementById("detail").content.cloneNode(true));
    const root = document.getElementById("book-detail");
    if (!book) { root.append(node("h1","Title not found"), node("p","This title is not available in the public catalog.")); return; }
    document.title = book.title + " | Science and Philosophy Open Library";
    root.append(node("p",book.subject || "", "eyebrow"),node("h1",book.title));
    if (book.subtitle) root.append(node("p",book.subtitle,"subtitle"));
    if (book.authors) root.append(node("p",book.authors,"authors"));
    const grid = node("div","","detail-grid"), info = node("div"), resources = node("aside","","resources");
    info.append(node("h2","About this book"),node("p",book.description || "Further information will appear with the publication."));
    if (book.edition) info.append(node("p","Edition: " + book.edition));
    if (book.citation) info.append(node("h2","Preferred citation"),node("p",book.citation,"citation"));
    if (book.license) info.append(node("h2","Reuse rights"),node("p",book.license));
    const img = cover(book,"detail-cover"); if(img) resources.append(img);
    resources.append(node("h2","Resources"));
    const links = Object.entries(book.resources || {}).filter(([,url]) => url && safe(url));
    if (!links.length) resources.append(node("p","Publication resources are not yet available."));
    for (const [label,url] of links) resources.append(link(label,url));
    grid.append(info,resources); root.append(grid);
  }
  const slug = new URLSearchParams(location.search).get("book");
  if (slug) { detail(books.find(b => b.id === slug)); return; }
  const search = document.getElementById("search"), subject = document.getElementById("subject"), list = document.getElementById("books"), empty = document.getElementById("empty"), count = document.getElementById("count");
  for (const name of [...new Set(books.map(b=>b.subject).filter(Boolean))].sort()) { const option = node("option",name); option.value = name; subject.append(option); }
  function render() {
    const q = search.value.trim().toLowerCase();
    const matches = books.filter(b=>(!subject.value || b.subject===subject.value) && [b.title,b.subtitle,b.authors,b.subject,b.description].join(" ").toLowerCase().includes(q));
    list.replaceChildren(); count.textContent = matches.length + (matches.length===1?" title":" titles");
    if (!books.length) { empty.hidden=true; list.append(node("p","The library is being prepared. Approved titles will appear here as they are released.","notice")); return; }
    empty.hidden=matches.length!==0;
    for (const b of matches) {
      const card=node("article","","book"), img=cover(b,"cover");
      if(img)card.append(img);
      if(b.subject)card.append(node("p",b.subject,"subject"));
      card.append(node("h3",b.title));
      if(b.subtitle)card.append(node("p",b.subtitle,"subtitle"));
      if(b.authors)card.append(node("p",b.authors,"authors"));
      if(b.summary)card.append(node("p",b.summary,"summary"));
      card.append(link("View book →","?book="+encodeURIComponent(b.id),"book-link"));list.append(card);
    }
  }
  search.addEventListener("input",render);subject.addEventListener("change",render);render();
})();
