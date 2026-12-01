/* =========================================================
   Aurora Femme — lógica de la tienda
   Cabecera/pie compartidos. El catálogo, la bolsa y el pedido por
   WhatsApp viven en la plataforma de inventario (iframe en tienda.html).
   Aquí: cabecera, pie, portada, calculadora de tallas y diario.
   ========================================================= */

(() => {
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const pagina = document.body.dataset.pagina || "";

  const pesos = (n) => "$" + Math.round(n).toLocaleString("es-CO");
  const porHandle = (h) => PRODUCTOS.find((p) => p.handle === h);
  // Enlaces a las fichas indexables (los genera scripts/catalogo.mjs en assets/js/catalogo.js)
  const CAT = window.CATALOGO || { productos: {}, categorias: {} };
  const urlProducto = (p) => CAT.productos[p.sku] || "tienda.html";
  // Fotos propias del catálogo (webp optimizadas en assets/img/catalogo)
  PRODUCTOS.forEach((p) => { const f = (CAT.fotos || {})[p.sku]; if (f) { p.img = f.m; p.imgGrande = f.l; } });
  // Si una pieza salió de la plataforma (agotada o retirada) no tiene foto: se deja de mostrar en el sitio
  if (Object.keys(CAT.fotos || {}).length) for (let i = PRODUCTOS.length - 1; i >= 0; i--) if (!CAT.fotos[PRODUCTOS[i].sku]) PRODUCTOS.splice(i, 1);
  COLECCIONES.forEach((c) => { const f = (CAT.fotoCategoria || {})[(c.url || "").replace(/\/$/, "")]; if (f) c.img = f; });

  const img = (o, alt, extra = "") =>
    `<img src="${o.img}" alt="${alt}" loading="lazy" decoding="async" ${extra}>`;

  const ICONOS = {
    bolsa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M5 8h14l-1 12.5a1 1 0 0 1-1 .9H7a1 1 0 0 1-1-.9L5 8Z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/></svg>',
    menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    cerrar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    ig: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
    tt: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 3c.3 2.2 1.6 3.6 3.9 3.8v2.6c-1.4.1-2.6-.3-3.9-1.1v5.6c0 6.9-7.6 9.1-10.6 4.1-2-3.2-.8-8.8 5.6-9v2.7c-.5.1-1 .2-1.4.4-1.4.5-2.2 1.4-2 3 .4 3.1 6.1 4 5.6-2V3h2.8Z"/></svg>',
    wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.4.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1 2.7c.1.2 1.8 2.8 4.4 3.9 1.6.7 2.3.8 3.1.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3Z"/></svg>',
    camion: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/></svg>',
    candado: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="10" width="14" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg>',
    caja: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 8 12 3l9 5v8l-9 5-9-5V8Z"/><path d="m3 8 9 5 9-5M12 13v8"/></svg>',
    flecha: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M7 17 17 7M9 7h8v8"/></svg>',
    lupa: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m15.5 15.5 5 5"/></svg>',
    estrella: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8L12 3Z"/></svg>',
    tarjeta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M7 15h3"/></svg>',
    encaje: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 20c-4-3-7-6-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 4-3 7-7 10Z"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 5h16v11H9l-5 4V5Z"/></svg>',
  };

  /* ---------------- Cabecera y pie ---------------- */
  const navLinks = [
    ["tienda.html", "Catálogo", "tienda"],
    ["diario/", "Diario", "diario"],
    ["nosotras.html", "Nosotras", "nosotras"],
  ];

  /* ---------------- Pink Days (se apaga sola al terminar) ---------------- */
  const PROMO_FIN = new Date("2026-11-29T23:59:59-05:00");
  const promoActiva = () => Date.now() < PROMO_FIN.getTime();
  const dos = (x) => String(x).padStart(2, "0");
  function relojPromo() {
    const r = PROMO_FIN.getTime() - Date.now();
    if (r <= 0) return "";
    const d = Math.floor(r / 864e5), h = Math.floor(r / 36e5) % 24, m = Math.floor(r / 6e4) % 60, s = Math.floor(r / 1e3) % 60;
    const t = `<b>${dos(h)}</b>h <b>${dos(m)}</b>m <b class="promo-seg">${dos(s)}</b>s`;
    return d > 0 ? `Termina en <b>${d}</b>d ${t}` : `Últimas ${t}`;
  }
  function iniciarPromo() {
    const pintar = () => document.querySelectorAll("[data-reloj]").forEach((el) => { el.innerHTML = relojPromo(); });
    pintar(); setInterval(pintar, 1000);
    // En la franja del inicio: después del cierre, el texto de la promo vuelve a uno normal
    if (!promoActiva()) {
      document.querySelectorAll(".franja--promo").forEach((f) => f.classList.remove("franja--promo"));
      document.querySelectorAll("[data-promo-texto]").forEach((el) => { el.textContent = "Envío gratis desde $200.000"; });
    }
  }

  /* ---------------- Navidad: copos que caen por toda la página (1 dic – 6 ene) ---------------- */
  function iniciarNavidad() {
    const hoy = new Date(), mes = hoy.getMonth(), dia = hoy.getDate();
    if (!(mes === 11 || (mes === 0 && dia <= 6))) return;
    document.documentElement.classList.add("navidad");
    // Gorrito navideño sobre la foto principal del inicio
    const foto = document.getElementById("heroFoto");
    if (foto && !document.querySelector(".gorro")) {
      const g = document.createElement("img");
      g.className = "gorro"; g.src = "/assets/img/gorro-navidad.svg"; g.alt = ""; g.setAttribute("aria-hidden", "true");
      foto.insertAdjacentElement("afterend", g);
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lienzo = document.createElement("canvas");
    lienzo.className = "nieve"; lienzo.setAttribute("aria-hidden", "true");
    document.body.appendChild(lienzo);
    const ctx = lienzo.getContext("2d");
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const medir = () => { w = innerWidth; h = innerHeight; lienzo.width = w * dpr; lienzo.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    medir(); addEventListener("resize", medir);
    const cuantos = innerWidth < 640 ? 28 : 55;
    const nuevo = (arriba) => ({
      x: Math.random() * w, y: arriba ? -20 : Math.random() * h,
      r: 4 + Math.random() * 8, v: .35 + Math.random() * .9, osc: Math.random() * 6.28, giro: Math.random() * 6.28,
      vg: (Math.random() - .5) * .01, a: .55 + Math.random() * .4, estrella: Math.random() < .55,
    });
    const copos = Array.from({ length: cuantos }, () => nuevo(false));
    const dibujar = (c) => {
      ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.giro); ctx.globalAlpha = c.a;
      ctx.shadowColor = "rgba(196, 120, 140, .45)"; ctx.shadowBlur = 3;
      if (c.estrella) {
        ctx.strokeStyle = "#fff"; ctx.lineWidth = Math.max(1, c.r / 5); ctx.lineCap = "round";
        for (let i = 0; i < 6; i++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -c.r);
          ctx.moveTo(0, -c.r * .55); ctx.lineTo(c.r * .28, -c.r * .8);
          ctx.moveTo(0, -c.r * .55); ctx.lineTo(-c.r * .28, -c.r * .8);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(0, 0, c.r * .35, 0, 6.28); ctx.fill();
      }
      ctx.restore();
    };
    let ultimo = performance.now();
    const paso = (t) => {
      const dt = Math.min(3, (t - ultimo) / 16.7); ultimo = t;
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < copos.length; i++) {
        const c = copos[i];
        c.osc += .012 * dt; c.giro += c.vg * dt;
        c.y += c.v * dt; c.x += Math.sin(c.osc) * .45 * dt;
        if (c.y > h + 20 || c.x < -30 || c.x > w + 30) copos[i] = nuevo(true);
        dibujar(c);
      }
      if (!document.hidden) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
    document.addEventListener("visibilitychange", () => { if (!document.hidden) { ultimo = performance.now(); requestAnimationFrame(paso); } });
  }

  function montarCabecera() {
    const destino = $("#cabecera");
    if (!destino) return;
    const activo = (clave) =>
      (clave === "tienda" && pagina === "tienda") ||
      (clave === "nosotras" && pagina === "nosotras") ||
      (clave === "diario" && (pagina === "diario" || pagina === "nota"));
    destino.outerHTML = `
      ${promoActiva() ? `
      <a class="promo" href="tienda.html" aria-label="Pink Days: descuentos en todas las referencias hasta el domingo 29 de noviembre a las 11:59 p. m. Ver el catálogo">
        <span class="promo-brillo" aria-hidden="true"></span>
        <span class="promo-texto"><strong>Pink Days</strong><span class="promo-sep" aria-hidden="true">✦</span>Descuentos en todas las referencias<span class="promo-sep" aria-hidden="true">✦</span>Hasta el domingo 29 de noviembre, 11:59 p. m.</span>
        <span class="promo-reloj" data-reloj aria-hidden="true"></span>
        <span class="promo-cta">Comprar</span>
      </a>` : `<div class="aviso">Envío gratis desde <strong>${pesos(TIENDA.envioGratisDesde)}</strong> a toda Colombia</div>`}
      <header class="cabecera">
        <div class="wrap">
          <nav class="nav" aria-label="Principal">
            ${navLinks.slice(0, 2).map(([h, t, k]) => `<a href="${h}" ${activo(k) ? 'aria-current="page"' : ""}>${t}</a>`).join("")}
          </nav>
          <button class="icono-btn menu-btn" id="abrirMenu" aria-label="Abrir menú" aria-expanded="false">${ICONOS.menu}</button>
          <a class="logo" href="index.html" aria-label="Aurora Femme, inicio">${img(LOGO, "Aurora Femme", 'loading="eager" width="560" height="203"')}</a>
          <div class="acciones">
            <a class="nav-extra" href="nosotras.html" ${activo("nosotras") ? 'aria-current="page"' : ""}>Nosotras</a>
            <a class="icono-btn" id="iconoBolsa" href="tienda.html?bolsa=1" aria-label="Abrir tu bolsa">${ICONOS.bolsa}<span class="contador" data-n="0">0</span></a>
          </div>
        </div>
      </header>
      <div class="menu-movil" id="menuMovil" aria-hidden="true">
        <button class="icono-btn cerrar" id="cerrarMenu" aria-label="Cerrar menú">${ICONOS.cerrar}</button>
        <nav aria-label="Menú móvil">
          <a href="index.html">Inicio</a>
          ${navLinks.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}
          <a href="politicas.html">Envíos y cambios</a>
        </nav>
      </div>`;

    // Contador de la bolsa: lo actualiza la tienda embebida (tienda.html) y se recuerda entre páginas
    window.auroraContador = (n) => {
      n = Math.max(0, parseInt(n, 10) || 0);
      $$(".contador").forEach((c) => { c.textContent = n; c.dataset.n = n; });
      try { localStorage.setItem("aurora-tienda-unidades", String(n)); } catch {}
    };
    try { window.auroraContador(localStorage.getItem("aurora-tienda-unidades")); } catch {}
    $("#iconoBolsa").addEventListener("click", (e) => {
      if (pagina === "tienda" && window.auroraAbrirBolsa) { e.preventDefault(); window.auroraAbrirBolsa(); }
    });

    const menu = $("#menuMovil");
    const abrir = $("#abrirMenu");
    abrir.addEventListener("click", () => {
      menu.classList.add("abierto"); menu.setAttribute("aria-hidden", "false");
      abrir.setAttribute("aria-expanded", "true"); $("#cerrarMenu").focus();
    });
    $("#cerrarMenu").addEventListener("click", () => {
      menu.classList.remove("abierto"); menu.setAttribute("aria-hidden", "true");
      abrir.setAttribute("aria-expanded", "false"); abrir.focus();
    });
  }

  function montarPie() {
    const destino = $("#pie");
    if (!destino) return;
    destino.outerHTML = `
      <footer class="pie">
        <div class="wrap">
          <div class="pie-grid">
            <div class="pie-marca">
              ${img(LOGO, "Aurora Femme", 'width="560" height="203"')}
              <p>Lencería y ropa interior femenina, escogida pieza por pieza en Colombia y enviada a donde estés.</p>
              <div class="redes">
                <a href="https://instagram.com/${TIENDA.instagram}" target="_blank" rel="noopener" aria-label="Instagram">${ICONOS.ig}</a>
                <a href="https://tiktok.com/@${TIENDA.tiktok}" target="_blank" rel="noopener" aria-label="TikTok">${ICONOS.tt}</a>
                <a href="https://wa.me/${TIENDA.whatsapp}" target="_blank" rel="noopener" aria-label="WhatsApp">${ICONOS.wa}</a>
              </div>
            </div>
            <div>
              <h4>Tienda</h4>
              <ul>
                <li><a href="tienda.html">Catálogo</a></li>
                <li><a href="tangas-de-encaje/">Tangas e hilos de encaje</a></li>
                <li><a href="panties-invisibles/">Panties invisibles</a></li>
                <li><a href="panties-de-encaje/">Panties de algodón</a></li>
                <li><a href="conjuntos-de-lenceria/">Conjuntos de lencería</a></li>
                <li><a href="regalos-de-lenceria/">Regalos de Navidad</a></li>
                <li><a href="index.html#tallas">Guía de tallas</a></li>
              </ul>
            </div>
            <div>
              <h4>Ayuda</h4>
              <ul>
                <li><a href="nosotras.html">Nosotras</a></li>
                <li><a href="diario/">Diario Aurora</a></li>
                <li><a href="politicas.html#envios">Envíos</a></li>
                <li><a href="politicas.html#cambios">Cambios y devoluciones</a></li>
                <li><a href="politicas.html#privacidad">Privacidad</a></li>
                <li><a href="politicas.html#terminos">Términos</a></li>
              </ul>
            </div>
            <div>
              <h4>Hablemos</h4>
              <ul>
                <li><a href="https://wa.me/${TIENDA.whatsapp}" target="_blank" rel="noopener">WhatsApp ${TIENDA.whatsappVisible}</a></li>
                <li><a href="mailto:${TIENDA.correo}">${TIENDA.correo}</a></li>
                ${TIENDA.horario.map((h) => `<li>${h}</li>`).join("")}
                <li>${TIENDA.direccion}</li>
              </ul>
            </div>
          </div>
          <div class="pie-base">
            <span>© ${new Date().getFullYear()} Aurora Femme. Responsables: ${TIENDA.responsables}. <a href="politicas.html#quien-vende">Quién vende</a></span>
            <div class="medios" aria-label="Medios de pago"><span>Nequi</span><span>Llave Bre-B</span><span>Transferencia</span></div>
          </div>
        </div>
      </footer>
      <a class="wa-flotante" href="https://wa.me/${TIENDA.whatsapp}?text=${encodeURIComponent("Hola Aurora Femme, tengo una pregunta 💕")}" target="_blank" rel="noopener" aria-label="Escríbenos por WhatsApp">${ICONOS.wa}</a>`;
  }

  /* ---------------- Tarjetas de producto ---------------- */
  const tarjeta = (p) => {
    const c = COLORES[p.color];
    return `
      <article class="tarjeta">
        <div class="tarjeta-media">
          <a class="tarjeta-foto" href="${urlProducto(p)}" tabindex="-1" aria-hidden="true">${img(p, "")}</a>
        </div>
        <div class="tarjeta-info">
          <h3><a href="${urlProducto(p)}">${p.nombre}</a></h3>
          <span class="tarjeta-color"><i class="punto" style="--c:${c.hex}"></i>${p.detalle}</span>
        </div>
      </article>`;
  };

  /* ---------------- Inicio ---------------- */
  function initInicio() {
    // Hero: rota sola por las piezas disponibles del catálogo; el cajón de colores muestra una tanga a elección
    const hilos = PRODUCTOS.filter((p) => p.coleccion === "hilos-graduables" && (CAT.fotos || {})[p.sku]);
    const foto = $("#heroFoto"), ficha = $("#heroFicha"), lista = $("#cajon"), nombreColor = $("#cajonColor");
    if (foto && lista) {
      const deTanga = (p) => ({ n: p.nombre, d: `${p.detalle} · Ver en el catálogo`, u: urlProducto(p), m: p.img, l: p.imgGrande, hex: COLORES[p.color].hex, color: COLORES[p.color].nombre, i: hilos.indexOf(p) });
      // Mezcla por categoría para que se vean tangas, panties y conjuntos (máximo 16 por visita)
      const porCat = {};
      (CAT.vitrina || []).forEach((v) => (porCat[v.k] = porCat[v.k] || []).push(v));
      Object.values(porCat).forEach((g) => g.sort(() => Math.random() - 0.5));
      const ronda = [];
      for (let quedan = true; quedan && ronda.length < 16;) {
        quedan = false;
        for (const g of Object.values(porCat)) if (g.length && ronda.length < 16) { ronda.push(g.shift()); quedan = true; }
      }
      const vitrina = ronda.map((v) => ({ n: v.n, d: `${pesos(v.$)} · Ver en el catálogo`, u: v.u, m: v.m, l: v.l, hex: "", color: "", i: -1 }));
      // Empieza con la primera tanga (es la foto que el HTML precarga) y sigue con la vitrina
      const inicio = hilos[0] ? [deTanga(hilos[0])] : [];
      const items = vitrina.length ? [...inicio, ...vitrina.filter((v) => !inicio.length || v.u !== inicio[0].u)] : hilos.map(deTanga);

      lista.innerHTML = hilos.map((p, i) => {
        const c = COLORES[p.color];
        return `<li><button class="tela" style="--c:${c.hex}" data-i="${i}" aria-pressed="false" aria-label="Ver color ${c.nombre}"></button></li>`;
      }).join("");
      const titulo = $(".cajon-titulo");

      let primera = true;
      const mostrar = (it) => {
        $$(".tela", lista).forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.i === it.i)));
        if (it.hex) $(".hero").style.setProperty("--color-activo", it.hex); else $(".hero").style.removeProperty("--color-activo");
        if (titulo) titulo.innerHTML = it.color
          ? `Tangas de encaje en ${hilos.length} colores. Estás viendo <b id="cajonColor">${it.color}</b>.`
          : `Tangas de encaje en ${hilos.length} colores. Toca uno para verlo.`;
        ficha.href = it.u;
        ficha.querySelector("strong").textContent = it.n;
        ficha.querySelector("span").textContent = it.d;
        const vieja = foto.querySelector("img");
        const nueva = document.createElement("img");
        nueva.alt = it.n;
        if (it.l) { nueva.srcset = `${it.m} 480w, ${it.l} 1000w`; nueva.sizes = "(max-width: 860px) 100vw, 45vw"; }
        nueva.src = it.l || it.m;
        if (primera) { nueva.fetchPriority = "high"; nueva.loading = "eager"; primera = false; }
        nueva.classList.add("saliendo");
        foto.appendChild(nueva);
        const entrar = () => requestAnimationFrame(() => {
          nueva.classList.remove("saliendo");
          if (vieja) { vieja.classList.add("saliendo"); setTimeout(() => vieja.remove(), 600); }
        });
        nueva.complete ? entrar() : (nueva.onload = entrar);
      };

      // Rotación: cada 5 s; se detiene un rato si la clienta toca un color o pasa el mouse por la foto
      let n = 0, pausaHasta = 0;
      const quieto = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const siguiente = () => {
        if (document.hidden || Date.now() < pausaHasta) return;
        n = (n + 1) % items.length;
        // Precarga la que sigue para que el cambio sea limpio
        const pre = items[(n + 1) % items.length]; if (pre) { const im = new Image(); im.src = pre.l || pre.m; }
        mostrar(items[n]);
      };
      lista.addEventListener("click", (e) => {
        const b = e.target.closest(".tela"); if (!b) return;
        pausaHasta = Date.now() + 20000;
        mostrar(deTanga(hilos[+b.dataset.i]));
      });
      foto.addEventListener("mouseenter", () => { pausaHasta = Date.now() + 8000; });
      if (items[0]) mostrar(items[0]);
      if (items.length > 1 && !quieto) setInterval(siguiente, 5000);
    }

    // Colecciones
    const col = $("#colecciones");
    if (col) col.innerHTML = COLECCIONES.map((c) => `
      <a class="coleccion" href="${c.url || "tienda.html"}">
        ${img(c, "")}
        <div class="coleccion-texto">
          <div><h3>${c.nombre}</h3><p>${c.texto}</p></div>
          <span class="coleccion-flecha" aria-hidden="true">${ICONOS.flecha}</span>
        </div>
      </a>`).join("");

    const dest = $("#destacados");
    if (dest) dest.innerHTML = PRODUCTOS.filter((p) => p.destacado).map(tarjeta).join("");

    const hist = $("#historiaFoto");
    if (hist) hist.innerHTML = img(PRODUCTOS[1], "Tanga de encaje palo de rosa sobre lino, con perfume y flores");

    // Reseñas: solo si hay reseñas reales cargadas en data.js
    const res = $("#resenas");
    if (res && RESENAS.length) {
      res.hidden = false;
      $("#resenasLista").innerHTML = RESENAS.map((r) => {
        const p = porHandle(r.producto);
        return `
          <figure class="resena">
            <div class="estrellas" aria-label="${r.estrellas} de 5 estrellas">${Array.from({ length: 5 }, (_, i) => `<span class="${i < r.estrellas ? "" : "apagada"}">${ICONOS.estrella}</span>`).join("")}</div>
            <blockquote>${r.texto}</blockquote>
            <figcaption><b>${r.nombre}</b>${r.ciudad ? `, ${r.ciudad}` : ""}${p ? `<a href="tienda.html">${p.nombre}</a>` : ""}</figcaption>
          </figure>`;
      }).join("");
    }

    initInstagram();

    const dia = $("#diarioInicio");
    if (dia) dia.innerHTML = DIARIO.slice(0, 3).map(tarjetaDiario).join("");

    initCalculadora();
  }

  /* ---------------- Instagram ---------------- */
  // Las fotos y textos los deja scripts/instagram.mjs dentro del sitio (assets/js/instagram.js).
  function initInstagram() {
    const grid = $("#igGrid");
    const posts = (window.INSTAGRAM && window.INSTAGRAM.posts) || [];
    if (!grid || !posts.length) return; // sin publicaciones: quedan solo los botones
    // Rejilla de 3 columnas: con 4 o 5 publicaciones se muestran 3 para que no quede un hueco
    const visibles = posts.length >= 6 ? posts.slice(0, 6) : posts.slice(0, Math.min(posts.length, 3));
    const resumen = (t) => {
      const limpio = (t || "").replace(/#[\p{L}\d_]+/gu, "").replace(/\s+/g, " ").trim();
      return limpio.length > 110 ? limpio.slice(0, 107).trimEnd() + "…" : limpio;
    };
    const fecha = (iso) => new Date(iso).toLocaleDateString("es-CO", { day: "numeric", month: "short", timeZone: "America/Bogota" });
    const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
    const icono = (tipo) => tipo === "VIDEO"
      ? '<span class="ig-tipo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg></span>'
      : tipo === "CAROUSEL_ALBUM"
        ? '<span class="ig-tipo" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="7" y="7" width="13" height="13" rx="2"/><path d="M4 16V5a1 1 0 0 1 1-1h11"/></svg></span>'
        : "";
    grid.innerHTML = visibles.map((p) => {
      const txt = esc(resumen(p.texto));
      const enlace = /^https:\/\/(www\.)?instagram\.com\//.test(p.enlace) ? p.enlace : `https://instagram.com/${TIENDA.instagram}`;
      return `
        <li>
          <a class="ig-post" href="${enlace}" target="_blank" rel="noopener">
            <img src="assets/img/instagram/${encodeURIComponent(p.imagen)}" alt="${txt || "Publicación de @" + TIENDA.instagram}" width="480" height="480" loading="lazy" decoding="async">
            ${icono(p.tipo)}
            <span class="ig-texto"><span>${txt}</span><small>${fecha(p.fecha)} · Ver en Instagram</small></span>
          </a>
        </li>`;
    }).join("");
    grid.hidden = false;
  }

  /* ---------------- Diario ---------------- */
  const fechaLarga = (iso) => new Date(iso + "T12:00:00").toLocaleDateString("es-CO", { day: "numeric", month: "long", year: "numeric" });
  const imagenDiario = (a) => {
    const f = (CAT.fotos || {})[String(a.imagen).toUpperCase()];
    if (f) return { img: f.m };
    return PRODUCTOS.find((p) => p.sku.toLowerCase() === a.imagen) || PRODUCTOS[0];
  };
  const tarjetaDiario = (a) => `
    <article class="nota">
      <a class="nota-foto" href="diario/${a.slug}/" tabindex="-1" aria-hidden="true">${img(imagenDiario(a), "")}</a>
      <p class="nota-meta"><time datetime="${a.fecha}">${fechaLarga(a.fecha)}</time>, ${a.lectura} de lectura</p>
      <h3><a href="diario/${a.slug}/">${a.titulo}</a></h3>
      <p>${a.resumen}</p>
    </article>`;

  function initDiario() {
    const g = $("#diarioLista");
    if (g) g.innerHTML = DIARIO.map(tarjetaDiario).join("");
  }
  /* ---------------- Calculadora de tallas ---------------- */
  // Guía de tallas de bralette y conjuntos (base = contorno bajo el busto; busto = contorno por la parte más llena)
  const TALLAS = [
    { t: "XS", bra: "30A, 30B, 32A",      base: [63, 67], busto: [75, 83] },
    { t: "S",  bra: "32B, 32C, 34A",      base: [68, 72], busto: [82, 91] },
    { t: "M",  bra: "34B, 34C, 36A, 36B", base: [73, 77], busto: [87, 98] },
    { t: "L",  bra: "36C, 36D, 38A, 38B", base: [78, 82], busto: [95, 104] },
  ];
  function initCalculadora() {
    const form = $("#calculadora");
    if (!form) return;
    const salida = $("#calcResultado");
    const filas = $$("#tablaTallas tbody tr");
    const fuera = () => `Tus medidas están por fuera de nuestra guía. <a class="enlace" href="https://wa.me/${TIENDA.whatsapp}" target="_blank" rel="noopener">Escríbenos</a> y te asesoramos.`;
    const calcular = () => {
      const base = parseFloat(form.elements.base.value);
      const busto = parseFloat(form.elements.busto.value);
      filas.forEach((f) => f.classList.remove("marcada"));
      if (isNaN(base) && isNaN(busto)) { salida.innerHTML = ""; return; }
      let idx = 0;
      // La base manda: cada talla cubre hasta justo antes de donde empieza la siguiente (67,5 es XS)
      if (!isNaN(base)) {
        if (base < TALLAS[0].base[0] - 3) { salida.innerHTML = fuera(); return; }
        const i = TALLAS.findIndex((t, k) => base < (TALLAS[k + 1] ? TALLAS[k + 1].base[0] : t.base[1] + 1));
        if (i === -1) { salida.innerHTML = fuera(); return; }
        idx = Math.max(idx, i);
      }
      // Si el busto no cabe en esa talla, se sube a la que sí lo cubre
      if (!isNaN(busto)) {
        if (busto < TALLAS[0].busto[0] - 3) { salida.innerHTML = fuera(); return; }
        const i = TALLAS.findIndex((t) => busto <= t.busto[1]);
        if (i === -1) { salida.innerHTML = fuera(); return; }
        idx = Math.max(idx, i);
      }
      filas[idx]?.classList.add("marcada");
      const t = TALLAS[idx];
      salida.innerHTML = `<b>${t.t}</b> es tu talla (equivale a brasier ${t.bra}). Las tangas y los panties son talla única y te quedan de XS a L.`;
    };
    form.addEventListener("input", calcular);
    form.addEventListener("submit", (e) => e.preventDefault());
  }

  /* ---------------- Arranque ---------------- */
  montarCabecera();
  montarPie();
  iniciarPromo();
  iniciarNavidad();
  if (pagina === "inicio") initInicio();
  if (pagina === "diario") initDiario();
})();
