(function () {
  document.documentElement.lang = "en";
  const slug = document.body.dataset.industry;
  const item = window.getIndustry?.(slug);
  if (!item) return;

  const br = new URLSearchParams(location.search).get("region") === "br";
  const industry = br ? item.pt || item.name : item.name;
  document.documentElement.lang = br ? "pt-BR" : "en";
  document.title = br ? `Demos de sites: ${industry} — Iluminity` : `${industry} Website Demos — Iluminity`;
  document.documentElement.style.setProperty("--demo-accent", item.accent);
  const isAvailable = item.available !== false;

  if (!isAvailable) {
    const hero = document.querySelector("[data-industry-hero]");
    if (hero) hero.innerHTML = `
      <img class="industry-hero-bg" src="${item.image}" alt="">
      <div class="container">
        <div class="breadcrumbs"><a href="../index.html">Home</a><span>/</span><a href="../portafolio.html">Industries</a><span>/</span><span>${item.name}</span></div>
        <span class="eyebrow">${item.name} · ${item.es} · ${item.pt || item.es}</span>
        <h1>This collection is <span class="gradient-text">coming soon.</span></h1>
        <p>We are currently focused on building exceptional roofing websites. ${item.name} concepts are on our roadmap, and you can ask to be notified when they launch.</p>
        <div class="hero-actions" style="justify-content:flex-start;margin-top:28px">
          <a class="btn btn-primary" href="../roofing/">Explore live roofing demos</a>
          <a class="btn" target="_blank" rel="noopener" href="${window.Iluminity.emailUrl(item.name, "Early access request")}">Request early access</a>
        </div>
      </div>`;
    const heading = document.querySelector(".section-head");
    if (heading) heading.innerHTML = `<span class="eyebrow">In production</span><h2>One focused specialty <span class="gradient-text">at a time.</span></h2><p>We publish a category only when its demos are complete and ready to explore.</p>`;
    const grid = document.querySelector("[data-template-grid]");
    if (grid) grid.innerHTML = `<article class="glass-card guarantee-card reveal visible"><div><span class="eyebrow">Available now</span><h2>Start with roofing.</h2><p>Compare three genuinely different, interactive directions created for the US roofing market.</p></div><a class="btn btn-primary" href="../roofing/">Open roofing collection →</a></article>`;
    return;
  }
  const selectionHeading = document.querySelector(".section-head");
  if (selectionHeading) {
    selectionHeading.closest("section").id = "demos";
    selectionHeading.innerHTML = br
      ? "<h2>Compare os três modelos</h2><p>Veja cada site em computador, tablet ou celular.</p>"
      : "<h2>Compare the three designs</h2><p>Open any demo to try the site on desktop, tablet or mobile.</p>";
  }

  const hero = document.querySelector("[data-industry-hero]");
  if (hero) hero.innerHTML = `
    <img class="industry-hero-bg" src="${item.image}" alt="">
    <div class="container">
      <div class="breadcrumbs"><a href="${br ? "/br/" : "/"}">${br ? "Início" : "Home"}</a><span>/</span><a href="../portafolio.html">${br ? "Demos por segmento" : "Demos by industry"}</a></div>
      <h1>${br ? `Demos de sites: ${industry}` : `${industry} website demos`}</h1>
      <p>${br ? "Os modelos usam conteúdo de exemplo em inglês. Adaptamos o projeto final à sua marca, seus serviços e seu idioma." : "Explore three working concepts with sample content. We adapt your site to your brand, services and location."}</p>
    </div>`;

  const descriptions = br
    ? ["Uma página direta para apresentar uma oferta e receber contatos.", "Um site com mais espaço para fotos e para a história da marca.", "Um site para organizar serviços, informações e formas de contato."]
    : ["A focused page for one offer, with a direct path to get in touch.", "A layout with more room for photography and the story behind the business.", "A site organized around services, useful information and contact options."];
  const labels = br ? ["Página de apresentação", "Site editorial", "Site de serviços"] : ["Landing page", "Editorial site", "Service website"];
  const grid = document.querySelector("[data-template-grid]");
  if (grid) grid.innerHTML = item.models.map((model, index) => `
    <article class="glass-card template-card">
      <div class="template-preview"><img src="/assets/images/demos/${item.slug}-${index}.webp" width="720" height="405" loading="lazy" decoding="async" alt=""></div>
      <div class="template-info">
        <div class="template-topline"><h3>${model}</h3><span class="template-tag">${labels[index]}</span></div>
        <p>${descriptions[index]}</p>
        <div class="template-actions">
          <a class="btn btn-primary" href="../preview.html?industry=${item.slug}&model=${index}">${br ? "Abrir demonstração" : "Open demo"}</a>
          <a class="btn" href="../${br ? "br/contato.html" : "contacto.html"}?industry=${item.slug}&model=${index}">${br ? "Quero este design" : "Discuss this design"}</a>
        </div>
      </div>
    </article>`).join("");

})();
