(function () {
  const base = document.body.dataset.base || "";
  const catalog = window.ILUMINITY_CATALOG || [];
  const br = location.pathname.startsWith('/br/') || new URLSearchParams(location.search).get('region') === 'br';
  const drawerCopy = br
    ? { title: "Sites por segmento", close: "Fechar catálogo", search: "Buscar segmentos", placeholder: "Ex.: restaurantes, dentistas, advogados", empty: "Nenhum segmento encontrado. Tente outro termo.", singular: "segmento", plural: "segmentos", upcoming: "Em breve" }
    : { title: "Websites by industry", close: "Close website catalog", search: "Search industries", placeholder: "Try restaurant, dentist, or lawyer", empty: "No matching industries. Try another keyword.", singular: "industry", plural: "industries", upcoming: "Coming soon" };
  const SALES_EMAIL = "iluminity.studio@gmail.com";
  const INSTAGRAM_URL = "https://www.instagram.com/iluminity_studio/";
  const FACEBOOK_URL = "https://www.facebook.com/ILuminityWebStudio";

  document.head.insertAdjacentHTML("beforeend", `<link rel="icon" href="${base}favicon.svg" type="image/svg+xml"><link rel="manifest" href="${base}site.webmanifest">`);

  const arrow = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const searchIcon = '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="7" stroke="currentColor" stroke-width="1.7"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';

  function shell() {
    const header = document.querySelector("[data-header]");
    const drawer = document.querySelector("[data-drawer]");
    const footer = document.querySelector("[data-footer]");

    if (header) {
      header.innerHTML = `
        <header class="site-header">
          <nav class="nav" aria-label="Main navigation">
            <a class="brand gradient-text" href="${base}index.html">iluminity</a>
            <div class="nav-center">
              <a class="nav-link" href="${base}servicios.html">Services</a>
              <a class="nav-link" href="${base}portafolio.html">Web demos</a>
              <button class="nav-link" type="button" data-open-drawer style="border:0;background:none;cursor:pointer">Industries ↓</button>
              <a class="nav-link" href="${base}pricing.html">Pricing</a>
            </div>
            <div class="nav-actions">
              <div class="region-switch" aria-label="Choose region">
                <span class="nav-link" aria-current="page">US</span>
                <a class="nav-link" href="${base}br/">BR</a>
              </div>
              <button class="icon-button" type="button" data-open-drawer aria-label="Open website catalog">${searchIcon}</button>
              <a class="btn btn-primary btn-sm" href="${base}contacto.html">Start a project ${arrow}</a>
            </div>
          </nav>
        </header>`;
    }

    if (drawer) {
      drawer.innerHTML = `
        <div class="drawer-backdrop" data-close-drawer></div>
        <aside class="drawer" role="dialog" aria-modal="true" aria-labelledby="industry-drawer-title" aria-hidden="true" inert>
          <div class="drawer-top">
            <h2 class="drawer-title" id="industry-drawer-title">${drawerCopy.title}</h2>
            <button class="icon-button" type="button" data-close-drawer aria-label="${drawerCopy.close}">✕</button>
          </div>
          <div class="search-wrap">${searchIcon}<input class="industry-search" type="search" placeholder="${drawerCopy.placeholder}" aria-label="${drawerCopy.search}"></div>
          <div class="drawer-meta"><span data-result-count role="status"></span></div>
          <div class="industry-list" data-industry-list></div>
          <div class="empty-search" data-empty-search>${drawerCopy.empty}</div>
        </aside>`;
      renderIndustryList(catalog);
    }

    if (footer) {
      footer.innerHTML = `
        <footer><div class="container footer-inner">
          <span>© ${new Date().getFullYear()} Iluminity. Independent web design studio.</span>
          <div class="footer-links"><a href="${base}servicios.html">Services</a><a href="${base}portafolio.html">Demos</a><a href="${base}pricing.html">Pricing</a><a href="${base}br/">Brasil</a><a href="${INSTAGRAM_URL}" target="_blank" rel="noopener">Instagram</a><a href="${FACEBOOK_URL}" target="_blank" rel="noopener">Facebook</a><a href="${base}terms.html">Terms</a></div>
        </div></footer>`;
    }
  }

  function normalize(value) {
    return value.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  }

  function renderIndustryList(items) {
    const list = document.querySelector("[data-industry-list]");
    if (!list) return;
    list.innerHTML = items.map((item) => {
      const isAvailable = item.available !== false;
      const name = br ? item.pt || item.name : item.name;
      const label = isAvailable ? '3 demos' : drawerCopy.upcoming;
      const content = `
        <img class="industry-thumb" src="${item.image}" alt="" loading="lazy">
        <div><strong>${name}</strong><p>${label}</p></div>
        <span class="industry-arrow" aria-hidden="true">${isAvailable ? "↗" : ""}</span>`;
      const url = br && item.slug === 'roofing' ? '/br/roofing/' : base + item.slug + '/' + (br ? '?region=br' : '');
      return isAvailable
        ? `<a class="industry-item" href="${url}">${content}</a>`
        : `<div class="industry-item is-upcoming">${content}</div>`;
    }).join("");

    const count = document.querySelector("[data-result-count]");
    const empty = document.querySelector("[data-empty-search]");
    if (count) count.textContent = `${items.length} ${items.length === 1 ? drawerCopy.singular : drawerCopy.plural}`;
    if (empty) empty.style.display = items.length ? "none" : "block";
  }

  function bindDrawer() {
    const drawer = document.querySelector(".drawer");
    const input = document.querySelector(".industry-search");
    if (!drawer) return;
    const background = document.querySelectorAll('body > [data-header], body > main, body > [data-footer]');

    let trigger;
    const open = (event) => {
      trigger = event.currentTarget;
      document.body.classList.add("menu-open");
      drawer.setAttribute("aria-hidden", "false");
      drawer.inert = false;
      input?.focus({ preventScroll: true });
      background.forEach(element => { element.inert = true; });
    };
    const close = () => {
      if (!document.body.classList.contains("menu-open")) return;
      document.body.classList.remove("menu-open");
      background.forEach(element => { element.inert = false; });
      trigger?.focus();
      drawer.inert = true;
      drawer.setAttribute("aria-hidden", "true");
    };

    document.querySelectorAll("[data-open-drawer]").forEach((button) => {
      button.onclick = open;
    });
    document.querySelectorAll("[data-close-drawer]").forEach((button) => {
      button.onclick = () => close();
    });
    document.onkeydown = (event) => {
      if (!document.body.classList.contains("menu-open")) return;
      if (event.key === "Escape") close();
      if (event.key !== "Tab") return;
      const focusable = drawer.querySelectorAll('button, input, a[href]');
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if ((event.shiftKey && document.activeElement === first) || (!event.shiftKey && document.activeElement === last)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
      }
    };

    if (input) {
      input.oninput = () => {
        const term = normalize(input.value.trim());
        const filtered = catalog.filter((item) => normalize([item.name, item.es, item.pt || "", item.slug, ...item.aliases].join(" ")).includes(term));
        renderIndustryList(filtered);
      };
    }
  }

  function ambient() {
    if (!document.querySelector(".progress")) {
      document.body.insertAdjacentHTML("afterbegin", `
        <div class="progress" aria-hidden="true"></div><div class="orb one"></div><div class="orb two"></div>
        <svg class="grain" aria-hidden="true"><filter id="noise"><feTurbulence type="fractalNoise" baseFrequency=".86" numOctaves="4" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/></filter><rect width="100%" height="100%" filter="url(#noise)"/></svg>`);
    }

    const progress = document.querySelector(".progress");
    const update = () => {
      const length = document.documentElement.scrollHeight - innerHeight;
      if (progress) progress.style.width = `${length > 0 ? scrollY / length * 100 : 0}%`;
    };
    addEventListener("scroll", update, { passive: true });
    addEventListener("pointermove", (event) => {
      document.documentElement.style.setProperty("--cx", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cy", `${event.clientY}px`);
    }, { passive: true });
    update();
  }

  function reveals() {
    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach((node) => node.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    }), { threshold: .1 });
    document.querySelectorAll(".reveal").forEach((node) => observer.observe(node));
  }

  function initInteractiveUi() {
    const drawer = document.querySelector(".drawer");
    if (drawer) {
      document.body.classList.remove("menu-open");
      document.querySelectorAll('body > [data-header], body > main, body > [data-footer]').forEach(element => { element.inert = false; });
      drawer.inert = true;
      drawer.setAttribute("aria-hidden", "true");
    }
    bindDrawer();
    reveals();
  }

  shell();
  ambient();
  initInteractiveUi();

  window.addEventListener("pageshow", () => {
    initInteractiveUi();
  });

  window.Iluminity = {
    emailUrl(industry, model) {
      const subject = `Website inquiry — ${industry || "Custom project"}${model ? ` / ${model}` : ""}`;
      const body = [
        "Hello Iluminity,",
        "",
        `I'm interested in the ${industry || "custom website"}${model ? ` — ${model}` : ""} design.`,
        "",
        "My business name:",
        "City / State:",
        "Main services:",
        "Preferred launch date:",
        "",
        "Please send me the next steps and a project estimate.",
        "",
        "Thank you."
      ].join("\n");
      return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(SALES_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    },
    salesEmail: SALES_EMAIL,
    instagram: INSTAGRAM_URL,
    facebook: FACEBOOK_URL
  };
})();
