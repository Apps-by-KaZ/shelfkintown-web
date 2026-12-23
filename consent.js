/* Shelfkin Town: opt-in cookie consent + Meta Pixel (1723814066192991) for the landing page.
   Same keys as the game (/play/, metaPixel.ts): one answer for the whole domain.
   Nothing from Meta loads before "Přijmout měření", never for children under 12. */
(function () {
  var PIXEL_ID = "1723814066192991", CONSENT_KEY = "shelfkin.consent.v1", PROFILE_KEY = "shelfkin.town.v1";
  var en = document.documentElement.lang === "en";
  function get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function isChild() { try { var p = JSON.parse(get(PROFILE_KEY) || "null"); return !!p && p.age === "child"; } catch (e) { return false; } }
  function isHost() { var h = location.hostname.toLowerCase(); return h === "shelfkintown.com" || h === "www.shelfkintown.com" || /[?&]dev_pixel=1(&|$)/.test(location.search); }
  function allowed() { return get(CONSENT_KEY) === "granted" && !isChild() && isHost(); }
  var loaded = false;
  function load() {
    if (loaded || !allowed()) return;
    !function (f, b, e, v, n, t, s) { if (f.fbq) return; n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); }; if (!f._fbq) f._fbq = n; n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = []; t = b.createElement(e); t.async = !0; t.src = v; s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s); }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    loaded = true;
    window.fbq("consent", "grant");
    window.fbq("init", PIXEL_ID);
    window.fbq("track", "PageView");
  }
  function choose(v) { set(CONSENT_KEY, v); if (v === "granted") load(); else if (window.fbq) { window.fbq("consent", "revoke"); loaded = false; } }
  function banner() {
    if (isChild()) return;
    var old = document.getElementById("st-cookie-banner"); if (old) old.remove();
    var el = document.createElement("div");
    el.id = "st-cookie-banner"; el.className = "cookie-banner"; el.setAttribute("role", "dialog");
    el.setAttribute("aria-label", en ? "Cookie settings" : "Nastavení cookies");
    el.innerHTML = en
      ? '<p><b>🍪 May we measure our ads?</b> With your consent we use Meta Pixel to see which ads work. We never measure children under 12. You can change this anytime. <a href="/en/cookies/">Cookie information</a></p><div class="cb-row"><button type="button" class="cb-no" data-c="denied">Necessary only</button><button type="button" class="cb-yes" data-c="granted">Accept measurement</button></div>'
      : '<p><b>🍪 Smíme měřit reklamu?</b> Se souhlasem použijeme Meta Pixel, abychom věděli, které reklamy fungují. Dětem do 12 let nic neměříme. Volbu můžeš kdykoli změnit. <a href="/cookies/">Zásady cookies</a></p><div class="cb-row"><button type="button" class="cb-no" data-c="denied">Jen nezbytné</button><button type="button" class="cb-yes" data-c="granted">Přijmout měření</button></div>';
    el.addEventListener("click", function (ev) { var c = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-c"); if (c) { choose(c); el.remove(); } });
    document.body.appendChild(el);
  }
  function init() {
    if (isChild() && get(CONSENT_KEY) === "granted") set(CONSENT_KEY, "denied");
    load();
    if (get(CONSENT_KEY) === null) banner();
    var links = document.querySelectorAll("[data-cookie-settings]");
    for (var i = 0; i < links.length; i++) links[i].addEventListener("click", function (ev) { ev.preventDefault(); banner(); });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
