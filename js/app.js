(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const I = window.ICONS, KEY = "svoe-mesto-v1";
  const PAGES = [
    ["home", "главная", "home"], ["search", "поиск", "search"], ["communities", "сообщества", "chat"],
    ["collections", "мои подборки", "bookmark"], ["create", "создать", "plus"], ["profile", "личный кабинет", "user"]
  ];
  const CATS = [["all", "все"], ["illustration", "иллюстрации"], ["design", "дизайн"], ["photo", "фото"], ["music", "музыка"]];
  const def = {
    name: "Ника", avatar: D.avatar, posts: [], joined: [], extraComm: [], favs: [],
    collections: D.collections.map(c => ({ ...c, items: [...c.items] }))
  };
  let S;
  try { S = Object.assign({}, def, JSON.parse(localStorage.getItem(KEY))); } catch (e) { S = def; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { toast("Нет места в памяти браузера"); } };
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const allPosts = () => [...S.posts, ...D.posts];
  const byId = id => allPosts().find(p => p.id === id);
  const tile = p => `<button class="tile" data-open="${p.id}" aria-label="${esc(p.title || "публикация")}"><img src="${p.src}" alt="${esc(p.title || "")}" loading="lazy"></button>`;
  const grid = list => `<div class="grid">${list.length ? list.map(tile).join("") : '<p class="empty">Здесь пока пусто</p>'}</div>`;
  const fmt = n => n >= 1000 ? (n / 1000).toFixed(1).replace(".", ",") + "к" : n;

  /* ---------- меню ---------- */
  $("#sideNav").innerHTML = PAGES.map(p => `<a class="f" href="#/${p[0]}" data-p="${p[0]}">${p[1]}</a>`).join("");
  $("#botNav").innerHTML = PAGES.map(p => `<a href="#/${p[0]}" data-p="${p[0]}" aria-label="${p[1]}">${I[p[2]]}</a>`).join("");
  const setAva = () => { $("#topAva").src = S.avatar; };

  /* ---------- окна ---------- */
  const modal = $("#modal");
  function openModal(html) {
    modal.innerHTML = `<div class="sheet" role="dialog">${html}</div>`;
    modal.hidden = false;
  }
  const closeModal = () => { modal.hidden = true; modal.innerHTML = ""; };
  modal.addEventListener("mousedown", e => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
  let tt;
  function toast(t) {
    const el = $("#toast"); el.textContent = t; el.hidden = false;
    clearTimeout(tt); tt = setTimeout(() => el.hidden = true, 2200);
  }

  /* сжатие загруженной картинки, чтобы хватало памяти браузера */
  function readImg(file, max, cb) {
    const r = new FileReader();
    r.onload = () => {
      const im = new Image();
      im.onload = () => {
        const k = Math.min(1, max / Math.max(im.width, im.height)), c = document.createElement("canvas");
        c.width = im.width * k; c.height = im.height * k;
        c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
        cb(c.toDataURL("image/jpeg", .82));
      };
      im.src = r.result;
    };
    r.readAsDataURL(file);
  }

  /* ---------- страницы ---------- */
  const views = {
    home: () => `
      <div class="m-only"><img class="privet" src="assets/privet.svg" alt="Привет!!">
      <h2 class="rec lc">рекомендации</h2>${grid(D.home.map(byId))}</div>
      <div class="d-only"><div class="hero">
        <svg viewBox="0 0 330 264" aria-hidden="true">
          <path fill="#70d6c1" d="M12 150C-2 92 40 52 98 22c30-16 44 4 56 12 14 8 22-22 54-14 26 6 38 36 64 70 6 10 6 40-60 40-40 0-60 26-82 60-14 22-70 8-90-6-26-4-28-18-28-34z"/>
          <path fill="#ffd84d" d="M82 196C66 130 98 82 156 62c52-16 66 18 90 12 40-4 66 28 66 60 0 30-34 38-52 44-20 8 8 24 22 34 24 20 22 60-34 72-60 14-90-22-130-44-28-14-36-22-36-40z"/>
        </svg>
        <div class="lp a"></div><div class="lp b"></div></div>
        <a class="explore lc" href="#/search">исследовать</a></div>`,

    search: () => `
      <h1 class="h m-only" style="padding:0 18px">поиск</h1>
      <label class="search"><input id="q" type="search" placeholder="поиск" autocomplete="off">${I.search}</label>
      <div class="chips" id="chips">${CATS.map((c, i) => `<button class="chip lc${i ? "" : " on"}" data-cat="${c[0]}">${c[1]}</button>`).join("")}</div>
      <div id="sgrid"></div>`,

    communities: () => {
      const list = [...S.extraComm, ...D.communities];
      return `<h1 class="h pad">сообщества</h1>
      <button class="card add lc" data-act="newcomm">${I.plus}<span>создать свое сообщество</span></button>
      <h2 class="h pad m-only" style="font-size:28px;margin-bottom:18px">популярные</h2>
      <div class="comm-list">${list.map(c => {
        const on = S.joined.includes(c.id);
        return `<article class="card comm"><div class="cv"><img src="${c.cover}" alt="${esc(c.name)}"></div>
        <div class="ci"><span class="cn f" style="color:${c.color || "var(--yellow)"}">${esc(c.name)}</span>
        <small style="color:${c.color || "var(--coral)"}">${fmt(c.n + (on ? 1 : 0))} участников</small>
        <button class="go${on ? " on" : ""}" data-join="${c.id}" aria-label="${on ? "выйти" : "вступить"}" aria-pressed="${on}">${I.play}</button></div></article>`;
      }).join("")}</div>`;
    },

    collections: () => `
      <h1 class="h pad m-only" style="color:var(--pink)">мои подборки</h1>
      <div class="cols"><button class="col new card" data-act="newcol">${I.plus}<span class="tx lc">создать<br>подборку</span></button>
      ${S.collections.map(c => `<button class="col" data-col="${c.id}"><div class="cv"><img src="${c.cover}" alt=""></div>
        <span class="f">${esc(c.name)}</span><small>${(c.base || 0) + c.items.length} сохранений</small></button>`).join("")}</div>`,

    create: () => `
      <h1 class="h pad">создать публикацию</h1>
      <div class="create-row"><label class="up lc card" id="up" tabindex="0">
        <input type="file" id="file" accept="image/*" hidden>${I.image}<span>выберите файл на<br>устройстве</span></label>
      <div class="create-col"><textarea class="desc" id="desc" placeholder="опишите публикацию" maxlength="300"></textarea>
      <button class="btn pub" id="pub">опубликовать</button></div></div>`,

    profile: () => {
      const mine = [...S.posts, ...D.myPosts.map(byId).filter(Boolean)];
      return `<div class="prof-body">
      <div class="prof-top"><img class="d-only privet-d" src="assets/privet.svg" alt="Привет!!">
        <div class="me"><div class="big"><img src="${S.avatar}" alt=""></div>
        <div class="nm f">${esc(S.name)}</div>
        <button class="btn edit" data-act="edit">редактировать</button></div></div>
      <div class="stats"><div><b>${mine.length}</b><span>публикации</span></div>
        <div><b>${S.collections.length}</b><span>подборок</span></div>
        <div><b>${S.joined.length}</b><span>сообществ</span></div></div>
      <div class="ptabs" id="ptabs">${[["posts", "мои публикации"], ["cols", "мои подборки"], ["comm", "мои сообщества"], ["favs", "избранное"]]
        .map((t, i) => `<button class="chip lc${i ? "" : " on"}" data-tab="${t[0]}">${t[1]}</button>`).join("")}</div>
      <div class="gwrap" id="pgrid"></div></div>`;
    }
  };
  I.play = `<svg viewBox="0 0 62 62" fill="none"><path d="M18 9.5c0-3 3-4.6 5.600-3.100l29 17.600c2.500 1.500 2.500 5.100 0 6.600l-29 17.600C21 49.800 18 48.100 18 45.100z" stroke="currentColor" stroke-width="5.500" stroke-linejoin="round" transform="translate(-1 3)"/></svg>`;
  I.image = `<svg viewBox="0 0 66 66" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M33 8H22C11 8 6 13 6 24v20c0 11 5 16 16 16h22c11 0 16-5 16-16V33"/><circle cx="21" cy="25" r="5"/><path d="M6 48l14-10c3-2 6-2 9 1l4 4c3 3 7 3 10 1l7-5M44 12h16M52 4v16"/></svg>`;

  /* ---------- поиск ---------- */
  let cat = "all";
  function drawSearch() {
    const q = ($("#q").value || "").trim().toLowerCase();
    const l = allPosts().filter(p => (cat === "all" || p.cat === cat) && (!q || (p.title || "").toLowerCase().includes(q) || (p.text || "").toLowerCase().includes(q)));
    $("#sgrid").innerHTML = grid(l);
  }

  /* ---------- кабинет: вкладки ---------- */
  function drawTab(t) {
    const w = $("#pgrid"); if (!w) return;
    if (t === "posts") w.innerHTML = grid([...S.posts, ...D.myPosts.map(byId).filter(Boolean)]);
    if (t === "favs") w.innerHTML = grid(S.favs.map(byId).filter(Boolean));
    if (t === "cols") w.innerHTML = `<div class="cols">${S.collections.map(c => `<button class="col" data-col="${c.id}"><div class="cv"><img src="${c.cover}" alt=""></div><span class="f">${esc(c.name)}</span><small>${(c.base || 0) + c.items.length} сохранений</small></button>`).join("")}</div>`;
    if (t === "comm") {
      const l = [...S.extraComm, ...D.communities].filter(c => S.joined.includes(c.id));
      w.innerHTML = l.length ? `<div class="comm-list" style="padding:0;margin:0">${l.map(c => `<article class="card comm"><div class="cv"><img src="${c.cover}" alt=""></div><div class="ci"><span class="cn f" style="color:${c.color || "var(--yellow)"}">${esc(c.name)}</span></div></article>`).join("")}</div>` : '<p class="empty">Вы пока не вступили ни в одно сообщество</p>';
    }
  }

  /* ---------- роутер ---------- */
  function route() {
    const page = (location.hash.replace("#/", "") || "home");
    const p = views[page] ? page : "home";
    document.body.dataset.page = p;
    document.querySelectorAll("[data-p]").forEach(a => a.classList.toggle("on", a.dataset.p === p));
    $("#view").innerHTML = views[p]();
    if (p === "search") { cat = "all"; drawSearch(); }
    if (p === "profile") drawTab("posts");
    setAva(); window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", route);

  /* ---------- действия ---------- */
  let pending = null;
  document.addEventListener("input", e => { if (e.target.id === "q") drawSearch(); });
  document.addEventListener("change", e => {
    if (e.target.id === "file" && e.target.files[0]) {
      readImg(e.target.files[0], 900, url => {
        pending = url;
        const up = $("#up"); up.querySelectorAll(".pv").forEach(n => n.remove());
        up.insertAdjacentHTML("beforeend", `<img class="pv" src="${url}" alt="">`);
      });
    }
    if (e.target.id === "ava") readImg(e.target.files[0], 400, url => { $("#avaPrev").src = url; $("#avaPrev").dataset.v = url; });
  });
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.id === "up") $("#file").click(); });

  document.addEventListener("click", e => {
    const t = e.target.closest("button,a,label");
    if (!t) return;
    if (t.dataset.cat) { cat = t.dataset.cat; document.querySelectorAll("#chips .chip").forEach(c => c.classList.toggle("on", c === t)); drawSearch(); }
    if (t.dataset.tab) { document.querySelectorAll("#ptabs .chip").forEach(c => c.classList.toggle("on", c === t)); drawTab(t.dataset.tab); }
    if (t.dataset.open) openPost(t.dataset.open);
    if (t.dataset.join) {
      const id = t.dataset.join, i = S.joined.indexOf(id);
      i < 0 ? S.joined.push(id) : S.joined.splice(i, 1); save();
      toast(i < 0 ? "Вы вступили" : "Вы вышли"); route();
    }
    if (t.dataset.col) openCol(t.dataset.col);
    if (t.id === "up") { e.preventDefault(); $("#file").click(); }
    if (t.id === "pub") publish();
    const a = t.dataset.act;
    if (a === "edit") editProfile();
    if (a === "newcomm") ask("Новое сообщество", "название сообщества", n => { S.extraComm.unshift({ id: "x" + Date.now(), name: n, n: 1, cover: D.newCommunityCover, color: "var(--coral)" }); S.joined.push(S.extraComm[0].id); save(); toast("Сообщество создано"); route(); });
    if (a === "newcol") ask("Новая подборка", "название подборки", n => { S.collections.unshift({ id: "x" + Date.now(), name: n, cover: D.collections[0].cover, base: 0, items: [] }); save(); toast("Подборка создана"); route(); });
    if (a === "close") closeModal();
  });

  function ask(title, ph, ok) {
    openModal(`<h2 class="f">${title}</h2><input type="text" id="ask" placeholder="${ph}" maxlength="30"><button class="btn" id="askOk">создать</button><button class="btn alt" data-act="close">отмена</button>`);
    const inp = $("#ask"); inp.focus();
    const go = () => { const v = inp.value.trim(); if (!v) { inp.focus(); return; } closeModal(); ok(v); };
    $("#askOk").onclick = go; inp.onkeydown = e => { if (e.key === "Enter") go(); };
  }

  function publish() {
    if (!pending) { toast("Сначала выберите файл"); return; }
    const text = $("#desc").value.trim();
    S.posts.unshift({ id: "u" + Date.now(), src: pending, title: text.slice(0, 40), text, cat: "photo" });
    pending = null; save(); toast("Опубликовано"); location.hash = "#/profile";
  }

  function openPost(id) {
    const p = byId(id); if (!p) return;
    const fav = S.favs.includes(id);
    openModal(`<div class="pic"><img src="${p.src}" alt=""></div>${p.text || p.title ? `<p>${esc(p.text || p.title)}</p>` : ""}
      <button class="btn" id="favBtn">${fav ? "убрать из избранного" : "в избранное"}</button>
      <button class="btn alt" id="toCol">сохранить в подборку</button>
      ${p.id[0] === "u" ? '<button class="btn alt" id="del">удалить</button>' : ""}
      <button class="btn alt" data-act="close">закрыть</button>`);
    $("#favBtn").onclick = () => { fav ? S.favs.splice(S.favs.indexOf(id), 1) : S.favs.push(id); save(); toast(fav ? "Убрано" : "В избранном"); closeModal(); };
    $("#toCol").onclick = () => {
      openModal(`<h2 class="f">Выберите подборку</h2>${S.collections.map(c => `<button class="btn alt" data-c="${c.id}">${esc(c.name)}</button>`).join("")}<button class="btn alt" data-act="close">отмена</button>`);
      modal.querySelectorAll("[data-c]").forEach(b => b.onclick = () => {
        const c = S.collections.find(x => x.id === b.dataset.c);
        if (!c.items.includes(id)) c.items.push(id); save(); closeModal(); toast("Сохранено");
      });
    };
    const d = $("#del"); if (d) d.onclick = () => { S.posts = S.posts.filter(x => x.id !== id); save(); closeModal(); toast("Удалено"); route(); };
  }

  function openCol(id) {
    const c = S.collections.find(x => x.id === id); if (!c) return;
    const l = c.items.map(byId).filter(Boolean);
    openModal(`<h2 class="f">${esc(c.name)}</h2>${l.length ? grid(l).replace('class="grid"', 'class="grid" style="padding:0;grid-template-columns:repeat(2,1fr)"') : '<p>Подборка пуста — откройте любую публикацию и нажмите «сохранить в подборку»</p>'}
      <button class="btn alt" id="delCol">удалить подборку</button><button class="btn alt" data-act="close">закрыть</button>`);
    $("#delCol").onclick = () => { S.collections = S.collections.filter(x => x.id !== id); save(); closeModal(); route(); };
  }

  function editProfile() {
    openModal(`<h2 class="f">Редактировать</h2><div class="mini"><img id="avaPrev" src="${S.avatar}" alt=""></div>
      <input type="file" id="ava" accept="image/*" hidden><button class="btn alt" id="pick">сменить аватарку</button>
      <input type="text" id="nm" value="${esc(S.name)}" maxlength="20" placeholder="имя" style="margin-top:14px">
      <button class="btn" id="ok">сохранить</button><button class="btn alt" data-act="close">отмена</button>`);
    $("#pick").onclick = () => $("#ava").click();
    $("#ok").onclick = () => {
      S.name = $("#nm").value.trim() || S.name;
      const v = $("#avaPrev").dataset.v; if (v) S.avatar = v;
      save(); closeModal(); toast("Сохранено"); route();
    };
  }

  setAva(); route();
})();
