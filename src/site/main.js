// Comportamentos da landing: animações discretas, abas, origem do visitante (UTM),
// mensuração de cliques/checkout e consentimento (LGPD). Sem dependências.
(function () {
  "use strict";
  var doc = document.documentElement;
  doc.classList.add("js");
  var CFG = window.SITE_CONFIG || { analytics: {}, products: {} };
  var A = CFG.analytics || {};

  // ---------- armazenamento seguro (pode falhar em navegadores in-app ou modo privado) ----------
  function get(store, k) { try { return window[store].getItem(k); } catch (e) { return null; } }
  function set(store, k, v) { try { window[store].setItem(k, v); } catch (e) { /* ignora */ } }

  // ---------- origem do visitante ----------
  var UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  var params = new URLSearchParams(location.search);
  var utm = {};
  UTM_KEYS.forEach(function (k) { if (params.get(k)) utm[k] = params.get(k).slice(0, 100); });
  if (!utm.utm_source) {
    // Sem UTM: tenta inferir pela origem (apps de redes sociais nem sempre enviam o referrer).
    var ref = (document.referrer || "").toLowerCase();
    var map = [["instagram", "instagram"], ["tiktok", "tiktok"], ["pinterest", "pinterest"], ["youtube", "youtube"], ["youtu.be", "youtube"], ["whatsapp", "whatsapp"], ["wa.me", "whatsapp"], ["facebook", "facebook"], ["google", "google"]];
    for (var i = 0; i < map.length; i++) if (ref.indexOf(map[i][0]) > -1) { utm.utm_source = map[i][1]; utm.utm_medium = "referral"; break; }
  }
  if (Object.keys(utm).length) set("sessionStorage", "salvia_utm", JSON.stringify(utm));
  else { try { utm = JSON.parse(get("sessionStorage", "salvia_utm") || "{}"); } catch (e) { utm = {}; } }

  // Repassa a origem aos links de checkout (a Kiwify registra os parâmetros UTM da venda).
  document.querySelectorAll("a[data-checkout]").forEach(function (a) {
    try {
      var url = new URL(a.href);
      Object.keys(utm).forEach(function (k) { if (!url.searchParams.has(k)) url.searchParams.set(k, utm[k]); });
      a.href = url.toString();
    } catch (e) { /* URL inválida: mantém */ }
  });

  // ---------- mensuração ----------
  window.dataLayer = window.dataLayer || [];
  function track(event, data) {
    var payload = Object.assign({ event: event }, utm, data || {});
    window.dataLayer.push(payload);
    if (window.gtag && consent() === "granted") window.gtag("event", event, data || {});
    if (window.fbq && consent() === "granted" && event === "begin_checkout") window.fbq("track", "InitiateCheckout", { value: data.value, currency: "BRL", content_ids: [data.product] });
  }
  document.addEventListener("click", function (e) {
    var el = e.target.closest("[data-checkout],[data-cta]");
    if (!el) return;
    if (el.dataset.checkout) {
      var p = CFG.products[el.dataset.checkout] || {};
      track("begin_checkout", { product: el.dataset.checkout, product_name: p.name, value: p.value, currency: "BRL", placement: el.dataset.placement });
    } else {
      track("cta_click", { cta: el.dataset.cta });
    }
  });

  // ---------- consentimento (só para ferramentas que usam cookies) ----------
  var needsConsent = !!(A.ga4MeasurementId || A.metaPixelId);
  function consent() { return get("localStorage", "salvia_consent"); }
  var banner = document.getElementById("consent");
  function loadScript(src) { var s = document.createElement("script"); s.async = true; s.src = src; document.head.appendChild(s); }
  function loadTrackers() {
    if (A.ga4MeasurementId && !window.gtag) {
      loadScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(A.ga4MeasurementId));
      window.gtag = function () { window.dataLayer.push(arguments); };
      window.gtag("js", new Date());
      window.gtag("config", A.ga4MeasurementId, { anonymize_ip: true });
    }
    if (A.metaPixelId && !window.fbq) {
      /* Código padrão do Meta Pixel, carregado apenas após consentimento */
      !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
      window.fbq("init", A.metaPixelId);
      window.fbq("track", "PageView");
    }
  }
  if (needsConsent && banner) {
    if (consent() === "granted") loadTrackers();
    else if (!consent()) banner.hidden = false;
    banner.addEventListener("click", function (e) {
      var b = e.target.closest("[data-consent]");
      if (!b) return;
      set("localStorage", "salvia_consent", b.dataset.consent === "accept" ? "granted" : "denied");
      banner.hidden = true;
      if (consent() === "granted") loadTrackers();
    });
  }
  document.querySelectorAll("[data-open-consent]").forEach(function (b) {
    if (!needsConsent) { b.closest("li").hidden = true; return; }
    b.addEventListener("click", function () { banner.hidden = false; });
  });
  // Cloudflare Web Analytics: não usa cookies nem identifica o visitante.
  if (A.cloudflareBeaconToken) {
    var s = document.createElement("script");
    s.defer = true; s.src = "https://static.cloudflareinsights.com/beacon.min.js";
    s.setAttribute("data-cf-beacon", JSON.stringify({ token: A.cloudflareBeaconToken }));
    document.head.appendChild(s);
  }

  // ---------- cabeçalho ----------
  var header = document.querySelector(".site-header");
  function onScroll() { header && header.classList.toggle("scrolled", window.scrollY > 8); }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // ---------- entrada suave dos blocos ----------
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else items.forEach(function (el) { el.classList.add("in"); });

  // ---------- abas acessíveis ----------
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[role="tab"]'));
  function select(tab) {
    tabs.forEach(function (t) {
      var on = t === tab;
      t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
      document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
    });
    track("sample_view", { product: tab.id.replace("tab-", "") });
  }
  tabs.forEach(function (t, i) {
    t.addEventListener("click", function () { select(t); });
    t.addEventListener("keydown", function (e) {
      var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      var n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n);
    });
  });
})();
