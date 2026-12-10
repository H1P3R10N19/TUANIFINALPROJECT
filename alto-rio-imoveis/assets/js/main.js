(function () {
  "use strict";

  var FAV_KEY = "altorio_favoritos_v1";
  var cfg = window.ALTO_RIO_CONFIG || {};
  var imoveis = window.IMOVEIS || [];

  function getFavorites() {
    try {
      var raw = localStorage.getItem(FAV_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  function saveFavorites(list) {
    try {
      localStorage.setItem(FAV_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function toggleFavorite(codigo) {
    var favs = getFavorites();
    var idx = favs.indexOf(codigo);
    if (idx >= 0) favs.splice(idx, 1);
    else favs.push(codigo);
    saveFavorites(favs);
    return favs;
  }

  /* Header scroll behavior */
  var header = document.querySelector(".site-header");
  if (header && header.dataset.transparent === "true") {
    var syncHeader = function () {
      if (window.scrollY > 36) {
        header.classList.remove("is-transparent");
        header.classList.add("is-solid");
      } else {
        header.classList.add("is-transparent");
        header.classList.remove("is-solid");
      }
    };
    syncHeader();
    window.addEventListener("scroll", syncHeader, { passive: true });
  }

  /* Mobile Drawer & Accordions */
  var openMenuBtn = document.getElementById("mobile-menu-open");
  var closeMenuBtn = document.getElementById("mobile-menu-close");
  var drawer = document.getElementById("mobile-drawer");

  function setDrawer(open) {
    if (!drawer || !openMenuBtn) return;
    drawer.classList.toggle("is-open", open);
    openMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    document.body.style.overflow = open ? "hidden" : "";
  }

  if (openMenuBtn) openMenuBtn.addEventListener("click", function () { setDrawer(true); });
  if (closeMenuBtn) closeMenuBtn.addEventListener("click", function () { setDrawer(false); });
  if (drawer) {
    drawer.addEventListener("click", function (e) {
      if (e.target === drawer || e.target.tagName === "A") setDrawer(false);
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setDrawer(false);
  });

  document.querySelectorAll(".mobile-acc-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var panel = btn.nextElementSibling;
      var expanded = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", expanded ? "false" : "true");
      if (panel) panel.classList.toggle("is-open", !expanded);
    });
  });

  /* Wire dynamic WhatsApp links via data-wa attribute */
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    var key = el.getAttribute("data-wa");
    var msg = (cfg.mensagensWhatsapp && cfg.mensagensWhatsapp[key]) || "Olá! Vim pelo site da Alto Rio Imóveis.";
    el.setAttribute("href", window.altoRioWhatsappUrl(msg));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });

  /* Hero 3D Mouse Parallax */
  var hero = document.getElementById("hero-3d");
  if (hero && !window.matchMedia("(prefers-reduced-motion: reduce)").matches && window.matchMedia("(min-width:1024px) and (pointer:fine)").matches) {
    var bg = document.getElementById("hero-bg");
    var textCol = document.getElementById("hero-text");
    var frameBack = document.getElementById("hero-frame-back");
    var frameFront = document.getElementById("hero-frame-front");
    var seal = document.getElementById("hero-seal");
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = 0;

    var tick = function () {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      if (bg) bg.style.transform = "translate3d(" + (-cx * 28).toFixed(1) + "px," + (-cy * 22).toFixed(1) + "px,0) scale(1.1)";
      if (textCol) textCol.style.transform = "translate3d(" + (cx * 10).toFixed(1) + "px," + (cy * 8).toFixed(1) + "px,0)";
      if (frameBack) frameBack.style.transform = "translate3d(" + (cx * 18).toFixed(1) + "px," + (cy * 14).toFixed(1) + "px,28px) rotateY(" + (cx * 7).toFixed(1) + "deg) rotateX(" + (-cy * 7).toFixed(1) + "deg)";
      if (frameFront) frameFront.style.transform = "translate3d(" + (cx * 30).toFixed(1) + "px," + (cy * 24).toFixed(1) + "px,68px) rotateY(" + (cx * 10).toFixed(1) + "deg) rotateX(" + (-cy * 9).toFixed(1) + "deg)";
      if (seal) seal.style.transform = "translate3d(" + (cx * 38).toFixed(1) + "px," + (cy * 30).toFixed(1) + "px,95px)";
      if (Math.abs(tx - cx) > 0.002 || Math.abs(ty - cy) > 0.002) {
        raf = requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    hero.addEventListener("mousemove", function (e) {
      var r = hero.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(tick);
    }, { passive: true });

    hero.addEventListener("mouseleave", function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(tick);
    });
  }

  /* IntersectionObserver subtle reveal */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    reveals.forEach(function (r) { io.observe(r); });
  } else {
    reveals.forEach(function (r) { r.classList.add("is-visible"); });
  }

  /* Render Property Card HTML */
  function buildCard(item, favs) {
    var isFav = favs.indexOf(item.codigo) >= 0;
    var visitMsg = "Olá! Tenho interesse no imóvel código " + item.codigo + " (" + item.titulo + ") e gostaria de agendar uma visita.";
    var card = document.createElement("article");
    card.className = "card";
    card.setAttribute("data-idx", "0");
    card.innerHTML =
      '<div class="prop-media">' +
        '<a href="./imovel.html?codigo=' + encodeURIComponent(item.codigo) + '">' +
          '<picture><source type="image/webp" srcset="./assets/img/' + item.fotos[0] + '-480.webp 480w, ./assets/img/' + item.fotos[0] + '-960.webp 960w" sizes="(max-width:768px) 100vw, 33vw"><img class="prop-img" src="./assets/img/' + item.fotos[0] + '-960.webp" alt="' + item.titulo + '" width="960" height="720" loading="lazy" decoding="async"></picture>' +
        '</a>' +
        '<span class="prop-badge">' + item.selo + '</span>' +
        '<button type="button" class="fav-btn" aria-label="Salvar nos favoritos" data-fav="' + item.codigo + '">' + (isFav ? "♥" : "♡") + '</button>' +
        '<button type="button" class="carousel-arrow prev" aria-label="Foto anterior">‹</button>' +
        '<button type="button" class="carousel-arrow next" aria-label="Próxima foto">›</button>' +
      '</div>' +
      '<div class="card-body">' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;font-size:12px;color:#6B5E61;margin-bottom:6px;font-variant-numeric:tabular-nums"><span>' + item.codigo + '</span><span>' + (item.pronto ? "Pronto para morar" : "Na planta") + '</span></div>' +
          '<h3 style="font-size:18px;font-weight:400;color:#521A2B;line-height:1.35"><a href="./imovel.html?codigo=' + encodeURIComponent(item.codigo) + '">' + item.titulo + '</a></h3>' +
          '<div class="prop-specs" style="margin-top:14px">' +
            '<span>' + item.area + ' m²</span>' +
            '<span>' + (item.quartos > 0 ? item.quartos + ' qts' : 'Lote') + '</span>' +
            '<span>' + (item.suites > 0 ? item.suites + ' st' : '—') + '</span>' +
            '<span>' + (item.vagas > 0 ? item.vagas + ' vg' : '—') + '</span>' +
          '</div>' +
        '</div>' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:baseline;margin-bottom:12px;padding-top:10px;border-top:1px solid rgba(82,26,43,.1)">' +
            '<span style="font-size:11px;text-transform:uppercase;letter-spacing:.18em;color:#6B5E61">Valor</span>' +
            '<strong style="font-size:20px;color:#521A2B;font-variant-numeric:tabular-nums">' + item.valorTexto + '</strong>' +
          '</div>' +
          '<div class="prop-actions">' +
            '<a class="btn btn-outline" style="min-height:42px;padding:8px 12px;font-size:13px" href="./imovel.html?codigo=' + encodeURIComponent(item.codigo) + '">Ver detalhes</a>' +
            '<a class="btn btn-primary" style="min-height:42px;padding:8px 12px;font-size:13px" target="_blank" rel="noopener noreferrer" href="' + window.altoRioWhatsappUrl(visitMsg) + '">Quero visitar</a>' +
          '</div>' +
        '</div>' +
      '</div>';

    var img = card.querySelector(".prop-img");
    var src = card.querySelector("source");
    var setPhoto = function (next) {
      var slug = item.fotos[next];
      card.setAttribute("data-idx", String(next));
      if (img) img.src = "./assets/img/" + slug + "-960.webp";
      if (src) src.srcset = "./assets/img/" + slug + "-480.webp 480w, ./assets/img/" + slug + "-960.webp 960w";
    };

    card.querySelector(".prev").addEventListener("click", function () {
      var cur = Number(card.getAttribute("data-idx") || 0);
      setPhoto(cur === 0 ? item.fotos.length - 1 : cur - 1);
    });
    card.querySelector(".next").addEventListener("click", function () {
      var cur = Number(card.getAttribute("data-idx") || 0);
      setPhoto(cur === item.fotos.length - 1 ? 0 : cur + 1);
    });
    card.querySelector(".fav-btn").addEventListener("click", function (e) {
      var updated = toggleFavorite(item.codigo);
      e.currentTarget.textContent = updated.indexOf(item.codigo) >= 0 ? "♥" : "♡";
    });

    return card;
  }

  /* Home portfolio grid + tabs */
  var homeGrid = document.getElementById("home-portfolio-grid");
  if (homeGrid) {
    var renderHomeGrid = function (tipoFiltro) {
      homeGrid.innerHTML = "";
      var favs = getFavorites();
      var list = imoveis.filter(function (i) {
        return tipoFiltro === "todos" ? i.destaque : i.tipo === tipoFiltro;
      }).slice(0, 6);
      list.forEach(function (item) { homeGrid.appendChild(buildCard(item, favs)); });
    };
    renderHomeGrid("todos");
    document.querySelectorAll("[data-portfolio-tab]").forEach(function (tab) {
      tab.addEventListener("click", function () {
        document.querySelectorAll("[data-portfolio-tab]").forEach(function (t) { t.classList.remove("is-active"); });
        tab.classList.add("is-active");
        renderHomeGrid(tab.getAttribute("data-portfolio-tab"));
      });
    });
  }

  /* Home Testimonials Carousel */
  var depBox = document.getElementById("depoimento-box");
  if (depBox && cfg.depoimentos && cfg.depoimentos.length) {
    var depIdx = 0;
    var renderDep = function () {
      var d = cfg.depoimentos[depIdx];
      document.getElementById("dep-nome").textContent = d.nome;
      document.getElementById("dep-meta").textContent = d.perfil + " · " + d.condominio;
      document.getElementById("dep-texto").textContent = "“" + d.texto + "”";
      document.getElementById("dep-count").textContent = "0" + (depIdx + 1) + " / 0" + cfg.depoimentos.length;
      var img = document.getElementById("dep-foto");
      if (img) img.src = "./assets/img/" + d.foto + "-480.webp";
    };
    renderDep();
    document.getElementById("dep-prev").addEventListener("click", function () {
      depIdx = depIdx === 0 ? cfg.depoimentos.length - 1 : depIdx - 1;
      renderDep();
    });
    document.getElementById("dep-next").addEventListener("click", function () {
      depIdx = depIdx === cfg.depoimentos.length - 1 ? 0 : depIdx + 1;
      renderDep();
    });
  }

  /* Imóveis Portal Page (imoveis.html) */
  var catalogGrid = document.getElementById("imoveis-grid");
  if (catalogGrid) {
    var params = new URLSearchParams(window.location.search);
    var fTipo = document.getElementById("f-tipo");
    var fCondo = document.getElementById("f-condo");
    var fQuartos = document.getElementById("f-quartos");
    var fSuites = document.getElementById("f-suites");
    var fValor = document.getElementById("f-valor");
    var fArea = document.getElementById("f-area");
    var fCodigo = document.getElementById("f-codigo");
    var fSort = document.getElementById("f-sort");
    var countEl = document.getElementById("imoveis-count");

    if (params.get("tipo") && fTipo) fTipo.value = params.get("tipo").toLowerCase();
    if (params.get("condominio") && fCondo) fCondo.value = params.get("condominio");
    if (params.get("quartos") && fQuartos) fQuartos.value = params.get("quartos");

    var activeChip = { vistaMar: false, piscina: false, duplex: false, pronto: false };
    document.querySelectorAll("[data-chip]").forEach(function (chip) {
      chip.addEventListener("click", function () {
        var k = chip.getAttribute("data-chip");
        activeChip[k] = !activeChip[k];
        chip.classList.toggle("is-active", activeChip[k]);
        applyCatalogFilters();
      });
    });

    function applyCatalogFilters() {
      var tipo = fTipo ? fTipo.value : "";
      var condo = fCondo ? fCondo.value : "";
      var qts = fQuartos && fQuartos.value ? Number(fQuartos.value) : 0;
      var sts = fSuites && fSuites.value ? Number(fSuites.value) : 0;
      var val = fValor ? fValor.value : "";
      var area = fArea && fArea.value ? Number(fArea.value) : 0;
      var cod = fCodigo ? fCodigo.value.trim().toLowerCase() : "";
      var sort = fSort ? fSort.value : "recentes";

      var list = imoveis.filter(function (i) {
        if (tipo && i.tipo !== tipo) return false;
        if (condo && i.condominio !== condo) return false;
        if (qts && i.quartos < qts) return false;
        if (sts && i.suites < sts) return false;
        if (area && i.area < area) return false;
        if (cod && i.codigo.toLowerCase().indexOf(cod) < 0 && i.titulo.toLowerCase().indexOf(cod) < 0) return false;
        if (val === "ate-5" && (i.valor === null || i.valor > 5000000)) return false;
        if (val === "5-10" && (i.valor === null || i.valor < 5000000 || i.valor > 10000000)) return false;
        if (val === "acima-10" && i.valor !== null && i.valor < 10000000) return false;
        if (activeChip.vistaMar && !i.vistaMar) return false;
        if (activeChip.piscina && !i.piscina) return false;
        if (activeChip.duplex && !i.duplex) return false;
        if (activeChip.pronto && !i.pronto) return false;
        return true;
      });

      list.sort(function (a, b) {
        if (sort === "maior-valor") return (b.valor || 99999999) - (a.valor || 99999999);
        if (sort === "menor-valor") return (a.valor || 99999999) - (b.valor || 99999999);
        if (sort === "maior-area") return b.area - a.area;
        return b.dataCadastro.localeCompare(a.dataCadastro);
      });

      catalogGrid.innerHTML = "";
      var favs = getFavorites();
      if (countEl) countEl.textContent = list.length + (list.length === 1 ? " imóvel encontrado" : " imóveis encontrados");
      if (list.length === 0) {
        catalogGrid.innerHTML = '<div class="card" style="padding:36px;grid-column:1/-1;text-align:center"><p style="font-size:18px;color:#521A2B">Nenhum imóvel encontrado com esses filtros.</p></div>';
      } else {
        list.forEach(function (item) { catalogGrid.appendChild(buildCard(item, favs)); });
      }
    }

    [fTipo, fCondo, fQuartos, fSuites, fValor, fArea, fCodigo, fSort].forEach(function (el) {
      if (el) el.addEventListener("input", applyCatalogFilters);
    });
    applyCatalogFilters();
  }

  /* Imóvel Detalhe Page (imovel.html?codigo=AR-1024) */
  var detailWrap = document.getElementById("imovel-detalhe-root");
  if (detailWrap) {
    var p = new URLSearchParams(window.location.search);
    var codParam = p.get("codigo");
    var found = imoveis.find(function (x) { return x.codigo === codParam; }) || imoveis[0];
    document.title = found.titulo + " | Alto Rio Imóveis";
    document.getElementById("det-kicker").textContent = found.selo + " · Código " + found.codigo;
    document.getElementById("det-titulo").textContent = found.titulo;
    document.getElementById("det-valor").textContent = found.valorTexto;
    document.getElementById("det-desc").textContent = found.descricao;
    document.getElementById("det-local").textContent = found.subRegiao + " — " + found.localizacaoAproximada;
    document.getElementById("det-specs").innerHTML =
      "<span>Área: <strong>" + found.area + " m²</strong></span>" +
      "<span>Quartos: <strong>" + (found.quartos || "Terreno") + "</strong></span>" +
      "<span>Suítes: <strong>" + (found.suites || "—") + "</strong></span>" +
      "<span>Vagas: <strong>" + (found.vagas || "—") + "</strong></span>";
    document.getElementById("det-lista").innerHTML = found.caracteristicas
      .map(function (c) { return '<li style="padding:10px 14px;background:#fff;border:1px solid rgba(82,26,43,.1);border-radius:4px">• ' + c + '</li>'; })
      .join("");
    var mainImg = document.getElementById("det-main-img");
    if (mainImg) mainImg.src = "./assets/img/" + found.fotos[0] + "-1600.webp";
    var thumbs = document.getElementById("det-thumbs");
    if (thumbs) {
      thumbs.innerHTML = "";
      found.fotos.forEach(function (slug) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.style.cssText = "border:1px solid rgba(82,26,43,.2);padding:0;border-radius:4px;overflow:hidden;cursor:pointer";
        btn.innerHTML = '<img src="./assets/img/' + slug + '-480.webp" alt="' + found.titulo + '" style="width:100%;height:110px;object-fit:cover">';
        btn.addEventListener("click", function () { mainImg.src = "./assets/img/" + slug + "-1600.webp"; });
        thumbs.appendChild(btn);
      });
    }
    var detWa = document.getElementById("det-wa");
    if (detWa) {
      detWa.href = window.altoRioWhatsappUrl("Olá! Tenho interesse no imóvel código " + found.codigo + " (" + found.titulo + ") e gostaria de agendar uma visita.");
    }
  }

  /* Forms sending to WhatsApp */
  var newsForm = document.getElementById("footer-lead-form");
  if (newsForm) {
    newsForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = document.getElementById("nl-nome").value.trim();
      var w = document.getElementById("nl-whats").value.trim();
      var ok = document.getElementById("nl-aceite").checked;
      if (!n || w.replace(/\D/g, "").length < 10 || !ok) {
        document.getElementById("nl-msg").textContent = "Informe nome, WhatsApp válido e aceite a política de privacidade.";
        return;
      }
      document.getElementById("nl-msg").textContent = "Cadastro encaminhado para o WhatsApp.";
      window.open(window.altoRioWhatsappUrl("Olá! Sou " + n + " (" + w + ") e quero receber imóveis exclusivos em primeira mão."), "_blank", "noopener");
    });
  }

  var anuncieForm = document.getElementById("anuncie-form");
  if (anuncieForm) {
    anuncieForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = document.getElementById("an-nome").value.trim();
      var w = document.getElementById("an-whats").value.trim();
      var t = document.getElementById("an-tipo").value;
      var c = document.getElementById("an-condo").value.trim();
      if (!n || w.replace(/\D/g, "").length < 10 || !c) {
        document.getElementById("an-msg").textContent = "Preencha nome, WhatsApp válido e condomínio.";
        return;
      }
      window.open(window.altoRioWhatsappUrl("Olá! Sou " + n + " (" + w + ") e quero anunciar um imóvel (" + t + ") em " + c + "."), "_blank", "noopener");
    });
  }

  var contatoForm = document.getElementById("contato-form");
  if (contatoForm) {
    contatoForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var n = document.getElementById("ct-nome").value.trim();
      var w = document.getElementById("ct-whats").value.trim();
      var m = document.getElementById("ct-msg").value.trim();
      if (!n || w.replace(/\D/g, "").length < 10) {
        document.getElementById("ct-status").textContent = "Informe nome e WhatsApp válido.";
        return;
      }
      window.open(window.altoRioWhatsappUrl("Olá! Sou " + n + " (" + w + "). " + (m || "Gostaria de atendimento.")), "_blank", "noopener");
    });
  }

  var loadMapBtn = document.getElementById("load-map-btn");
  if (loadMapBtn) {
    loadMapBtn.addEventListener("click", function () {
      var box = document.getElementById("map-box");
      box.innerHTML = '<iframe title="Mapa Barra da Tijuca" src="https://www.openstreetmap.org/export/embed.html?bbox=-43.38,-23.02,-43.31,-22.98&layer=mapnik" style="width:100%;height:260px;border:0" loading="lazy"></iframe>';
    });
  }
})();
