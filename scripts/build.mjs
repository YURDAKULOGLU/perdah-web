// Static build: writes the whole site into out/, for the path in PREVIEW_BASE_PATH (default /perdah).
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { brand, classes, services, membership, steps, gallery, reels, faq, tl } from "../src/data.mjs";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
const base = (process.env.PREVIEW_BASE_PATH || "/perdah").replace(/\/$/, "");
const u = (path = "/") => base + path;
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(root, "public"), out, { recursive: true });
const asset = (name) => {
  const body = readFileSync(join(root, "src", name));
  writeFileSync(join(out, name), body);
  return u(`/${name}?v=${createHash("sha1").update(body).digest("hex").slice(0, 8)}`);
};
// Media carry a content hash in the address, so a changed file is never served from an old cache.
const media = (file) => u(`/media/${file}?v=${createHash("sha1").update(readFileSync(join(root, "public/media", file))).digest("hex").slice(0, 8)}`);
const css = asset("styles.css");
const js = asset("app.js");

const digits = (s) => s.replace(/\D/g, "");
const wa = (text) => `https://wa.me/${digits(brand.whatsapp)}?text=${encodeURIComponent(text)}`;
const tel = `tel:+${digits(brand.phone)}`;

const icon = {
  wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2a8.8 8.8 0 0 0-7.6 13.2L3.2 20.800l4.500-1.200A8.800 8.800 0 1 0 12 3.200Z" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round"/><path d="M9.300 8.700c-.400 1.200.400 2.900 1.800 4.300s3.100 2.200 4.300 1.800" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linecap="round"/></svg>',
  arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M12.500 6.500 18 12l-5.500 5.500" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l11-6.500z" fill="currentColor"/></svg>',
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.200 3.800h3l1.500 4-2 1.400a11 11 0 0 0 6.100 6.100l1.400-2 4 1.500v3a2 2 0 0 1-2.200 2A16.200 16.200 0 0 1 4.200 6a2 2 0 0 1 2-2.200Z" fill="none" stroke="currentColor" stroke-width="1.700" stroke-linejoin="round"/></svg>',
  plus: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/></svg>',
};

const video = (name, cls = "", attrs = "") =>
  `<video class="${cls}" muted loop playsinline preload="none" poster="${media(`${name}.webp`)}" data-src="${media(`${name}.mp4`)}" ${attrs}></video>`;
const price = (prices, cls = "") => `<span class="price ${cls}"><span data-price="${prices.join(",")}">${tl(prices[0])}</span> TL</span>`;
const classSwitch = (label = "Araç sınıfı") => `
  <div class="seg" role="radiogroup" aria-label="${label}" data-class-switch>
    ${classes.map((c, i) => `<button type="button" role="radio" aria-checked="${i === 0}" data-class="${c.id}"><span class="full">${c.name}</span><span class="short">${c.short}</span></button>`).join("")}
  </div>`;

const head = ({ title, description, path, preload = "" }) => `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex, nofollow">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#0c0d0f">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<meta property="og:locale" content="tr_TR">
<link rel="icon" href="${u("/brand/favicon.svg")}" type="image/svg+xml">
<link rel="preload" href="${u("/fonts/archivo-var.woff2")}" as="font" type="font/woff2" crossorigin>
<style>@font-face{font-family:"Archivo";src:url("${u("/fonts/archivo-var.woff2")}") format("woff2");font-weight:100 900;font-stretch:62% 125%;font-style:normal;font-display:swap}</style>
${preload}<link rel="stylesheet" href="${css}">
<script>document.documentElement.className="js"</script>
</head>
<body data-page="${path}">
<a class="skip" href="#icerik">İçeriğe geç</a>
<p class="band">${brand.band} <span>Yurdakul Studio portföyü.</span></p>`;

const header = (home) => {
  const a = (hash) => (home ? hash : u("/") + hash);
  return `
<header class="hd" data-hd>
  <a class="hd-logo" href="${u("/")}" aria-label="${brand.name}, ana sayfa"><img src="${u("/brand/logo.svg")}" alt="${brand.name}" width="488" height="96"></a>
  <nav class="hd-nav" aria-label="Ana menü" data-nav>
    <a href="${a("#menu")}">Bakım menüsü</a>
    <a href="${a("#uyelik")}">Üyelik</a>
    <a href="${a("#atolye")}">Atölye</a>
    <a href="${a("#sorular")}">Sorular</a>
    <a href="${a("#randevu")}">Adres ve saatler</a>
    <div class="nav-foot">
      <p class="nav-open" data-open-long></p>
      <p class="nav-addr">${brand.address}</p>
      <a class="btn btn-line" href="${tel}">${icon.phone}<span>${brand.phone}</span></a>
    </div>
  </nav>
  <div class="hd-act">
    <a class="hd-tel" href="${tel}">${brand.phone}</a>
    <a class="btn btn-wax btn-s" href="${a("#randevu")}">Randevu al</a>
    <button class="hd-burger" type="button" aria-label="Menüyü aç" aria-expanded="false" data-burger><i></i><i></i></button>
  </div>
</header>`;
};

const booking = (picked = "") => `
<section class="book" id="randevu">
  <div class="wrap book-grid">
    <div class="book-form" data-reveal>
      <p class="eyebrow">Randevu</p>
      <h2 class="h2">Arabanızı ne zaman getirirsiniz?</h2>
      <p class="lede">Hizmeti ve günü seçin, mesaj hazır gelsin. Aynı gün içinde saatinizi yazarız.</p>
      <form class="form" data-book novalidate>
        <label class="field"><span>Hizmet</span>
          <select name="service">
            ${services.map((s) => `<option value="${esc(s.name)}"${s.name === picked ? " selected" : ""}>${s.name}</option>`).join("")}
            <option value="${membership.name}">${membership.name}</option>
            <option value="Emin değilim, bakıp söyleyin">Emin değilim, bakıp söyleyin</option>
          </select>
        </label>
        <fieldset class="field"><legend>Araç sınıfı</legend>${classSwitch()}</fieldset>
        <div class="field-row">
          <label class="field"><span>Araç (marka, model)</span><input name="car" type="text" autocomplete="off" placeholder="Örn. Corolla"></label>
          <div class="field field-day"><span id="gun">Gün</span><div class="days" role="group" aria-labelledby="gun" data-days hidden></div><input name="day" type="date" aria-labelledby="gun"></div>
        </div>
        <div class="book-send">
          <a class="btn btn-wax btn-l" data-book-send href="${wa("Merhaba, Perdah'tan randevu almak istiyorum.")}" target="_blank" rel="noopener">${icon.wa}<span>WhatsApp'ta gönder</span></a>
          <a class="btn btn-line btn-l" href="${tel}">Arayın: ${brand.phone}</a>
        </div>
        <p class="fine">Mesaj WhatsApp'ta açılır, göndermeden önce görürsünüz. Bu sayfa hiçbir bilginizi saklamaz. Konsept çalışma olduğu için numara kimseye ait değildir.</p>
      </form>
    </div>
    <aside class="book-info" data-reveal>
      <div class="info-card">
        <p class="eyebrow">Atölye</p>
        <p class="info-big">${brand.district}</p>
        <p class="info-addr">${brand.address}</p>
        <p class="info-open" data-open-long></p>
        <dl class="hours">
          ${brand.hours.map((h) => `<div data-dow="${h.dow.join(",")}"><dt>${h.days}</dt><dd>${h.open} – ${h.close}</dd></div>`).join("")}
        </dl>
        <ul class="info-list">
          <li>Sarıyer, Beşiktaş ve Şişli'de detaylı işlemler için aracınızı kapınızdan alıyoruz.</li>
          <li>Bekleme salonu, çay ve kablosuz internet.</li>
          <li>Kredi kartına taksit yapılır.</li>
        </ul>
      </div>
    </aside>
  </div>
</section>`;

const footer = (home) => {
  const a = (hash) => (home ? hash : u("/") + hash);
  return `
<footer class="ft">
  <div class="wrap ft-grid">
    <div class="ft-brand">
      <img src="${u("/brand/logo.svg")}" alt="${brand.name}" width="488" height="96" loading="lazy">
      <p>${brand.tagline}</p>
    </div>
    <nav class="ft-col" aria-label="Hizmetler">
      <p class="ft-h">Bakım menüsü</p>
      ${services.map((s) => `<a href="${u(`/hizmetler/${s.slug}/`)}">${s.menu}</a>`).join("")}
    </nav>
    <div class="ft-col">
      <p class="ft-h">Atölye</p>
      <p>${brand.address}</p>
      ${brand.hours.map((h) => `<p>${h.days}: ${h.open} – ${h.close}</p>`).join("")}
      <a href="${tel}">${brand.phone}</a>
      <a href="${a("#randevu")}">Randevu al</a>
    </div>
  </div>
  <p class="ft-word" aria-hidden="true">PERDAH</p>
  <div class="wrap ft-end">
    <p class="ft-band"><strong>${brand.band}</strong> Adres, telefon ve fiyatlar bu çalışma için uydurulmuştur. Görüntüler temsilîdir: fotoğraf ve videolar Pexels (Tima Miroshnichenko, Pavel Danilyuk), PPF ve cam filmi görüntüleri yapay zekâ ile üretilmiştir.</p>
    <p class="ft-credit">© 2026 · Tasarım ve yapım: <a href="https://yurdakul.net.tr/" rel="noopener">Yurdakul Studio</a></p>
  </div>
</footer>
<div class="dock" data-dock>
  <button class="dock-burger" type="button" aria-label="Menüyü aç" aria-expanded="false" data-burger><i></i><i></i></button>
  <a class="dock-link" href="${a("#menu")}">Fiyatlar</a>
  <a class="dock-cta" href="${a("#randevu")}">${icon.wa}<span>Randevu al</span></a>
</div>
<script src="${js}" defer></script>
</body>
</html>`;
};

// ---------------------------------------------------------------- home
const home = () => `${head({
  title: `${brand.name} | Maslak'ta yıkama, pasta cila, seramik, PPF`,
  description: "Maslak'ta köpüklü el yıkama, detaylı iç temizlik, pasta cila, seramik kaplama, PPF ve cam filmi. Fiyatı ve süresi baştan belli. Konsept çalışma.",
  path: "home",
  preload: `<link rel="preload" as="image" href="${media("hero-l.webp")}" media="(min-width: 760px)">
<link rel="preload" as="image" href="${media("hero-p.webp")}" media="(max-width: 759.98px)">
`,
})}
${header(true)}
<main id="icerik">

<section class="hero" data-hero>
  <div class="hero-media">
    <video muted loop playsinline preload="none" poster="${media("hero-l.webp")}" data-hero-video data-l="${media("hero-l.mp4")}" data-p="${media("hero-p.mp4")}" data-poster-p="${media("hero-p.webp")}"></video>
  </div>
  <div class="hero-shade"></div>
  <div class="wrap hero-in">
    <p class="eyebrow hero-eyebrow"><span class="dot" data-open-dot></span><span data-open>Maslak, Sarıyer</span></p>
    <h1 class="hero-h"><span class="ln"><span>İyi bakılan</span></span><span class="ln"><span>araba</span></span><span class="ln"><span>belli olur.</span></span></h1>
    <p class="hero-sub">Köpüklü el yıkamadan seramiğe ve PPF'e, aracınızın bütün bakımı tek atölyede. Ne kadar süreceğini ve kaça çıkacağını işe başlamadan söyleriz.</p>
    <div class="hero-cta">
      <a class="btn btn-wax btn-l" href="#randevu">${icon.wa}<span>Randevu al</span></a>
      <a class="btn btn-line btn-l" href="#menu"><span>Menü ve fiyatlar</span>${icon.arrow}</a>
    </div>
  </div>
  <nav class="hero-strip" aria-label="Hizmetler ve başlangıç fiyatları">
    <ul>
      ${services.map((s) => `<li><a href="${u(`/hizmetler/${s.slug}/`)}"><span>${s.menu}</span><b>${tl(s.prices[0])} TL'den</b></a></li>`).join("")}
    </ul>
  </nav>
</section>

<section class="def paper" id="atolye">
  <div class="wrap def-grid">
    <div class="def-word" data-reveal>
      <p class="def-term">perdah</p>
      <p class="def-gram">isim</p>
      <p class="def-mean">Parlatma, cila. Bir işin son ve en ince katı.</p>
      <div class="def-tube" aria-hidden="true">${video("yansima")}</div>
    </div>
    <div class="def-body" data-reveal>
      <p class="big">2016'dan beri Maslak'ta arabalara bakıyoruz. Yıkarken de, film kaplarken de sıra aynı: önce bakar ve ölçeriz, sonra dokunuruz.</p>
      <p>Hangi işin kaç saat süreceğini, kaça çıkacağını ve neyin düzelmeyeceğini aracı teslim almadan söyleriz. Sürpriz fatura kesmeyiz, onaysız iş yapmayız.</p>
      <ul class="def-facts">
        <li><b>3</b><span>kapalı kabin</span></li>
        <li><b>12</b><span>noktada teslim kontrolü</span></li>
        <li><b>2016</b><span>yılından beri Maslak'ta</span></li>
      </ul>
    </div>
  </div>
</section>

<section class="menu" id="menu">
  <div class="wrap">
    <div class="sec-head" data-reveal>
      <div>
        <p class="eyebrow">Bakım menüsü</p>
        <h2 class="h2">Ne yapıyoruz,<br>kaça yapıyoruz</h2>
      </div>
      <div class="sec-side">
        <p>Fiyatlar araç sınıfına göredir, KDV dahildir.</p>
        ${classSwitch()}
      </div>
    </div>
    <div class="menu-grid">
      <ol class="menu-list" data-menu>
        ${services.map((s, i) => `
        <li class="row${i === 0 ? " is-on" : ""}" data-row="${i}" data-reveal>
          <a class="row-a" href="${u(`/hizmetler/${s.slug}/`)}">
            <div class="row-media">${video(s.media)}</div>
            <span class="row-n">${String(i + 1).padStart(2, "0")}</span>
            <div class="row-main">
              <h3>${s.menu}</h3>
              <p>${s.line}</p>
            </div>
            <div class="row-meta">
              <span class="row-price">${price(s.prices)}${s.priceNote ? `<i>${s.priceNote}</i>` : ""}</span>
              <span class="row-dur">${s.duration}${s.warranty ? ` · ${s.warranty}` : ""}</span>
            </div>
            <span class="row-go">${icon.arrow}</span>
          </a>
        </li>`).join("")}
      </ol>
      <div class="menu-seg" data-menu-pin>${classSwitch()}</div>
      <div class="menu-stage" aria-hidden="true" data-stage>
        ${services.map((s, i) => `<figure class="stage-item${i === 0 ? " is-on" : ""}" data-stage-item="${i}">${video(s.media)}<figcaption><span>${String(i + 1).padStart(2, "0")}</span>${s.menu}</figcaption></figure>`).join("")}
      </div>
    </div>
  </div>
</section>

<section class="steps">
  <div class="wrap">
    <div class="sec-head" data-reveal>
      <div>
        <p class="eyebrow">Bir aracın günü</p>
        <h2 class="h2">Hangi iş olursa olsun<br>sıra değişmez</h2>
      </div>
    </div>
  </div>
  <div class="steps-rail" data-steps>
    ${steps.map((s, i) => `
    <article class="step${i === 0 ? " is-on" : ""}" data-step tabindex="0">
      ${video(s.media)}
      <div class="step-in">
        <span class="step-n">${String(i + 1).padStart(2, "0")}</span>
        <h3>${s.title}</h3>
        <p>${s.text}</p>
      </div>
    </article>`).join("")}
  </div>
  <div class="rail-bar" aria-hidden="true" data-rail-bar><i></i></div>
</section>

<section class="club" id="uyelik">
  <div class="wrap club-grid">
    <div class="club-copy" data-reveal>
      <p class="eyebrow">${membership.name}</p>
      <h2 class="h2">Ayda dört yıkama,<br>tek fiyat</h2>
      <p class="lede">Arabası hep temiz gezenlerin yaptığı şey: yıkamayı işe bağlamak. Her hafta gelin, sıra beklemeyin, tek tek ödemeyin.</p>
      <div class="club-price">${price(membership.prices, "price-xl")}<span>/ ay</span></div>
      ${classSwitch()}
      <a class="btn btn-ink btn-l" href="#randevu" data-pick="${membership.name}"><span>Üye olmak istiyorum</span>${icon.arrow}</a>
    </div>
    <div class="club-side" data-reveal>
      <div class="club-media">${video("yikama-2")}</div>
      <ul class="club-list">
        ${membership.items.map((t) => `<li>${t}</li>`).join("")}
      </ul>
    </div>
  </div>
</section>

${reels.length ? `<section class="reels">
  <div class="wrap reels-grid">
    <div class="reels-copy" data-reveal>
      <p class="eyebrow">Reels</p>
      <h2 class="h2">Sesini açın</h2>
      <p class="lede">Atölyeden kısa filmler. Suyun, köpüğün ve makinenin sesi bizim reklamımız.</p>
    </div>
    <div class="reels-rail">
      ${reels.map((r) => `<figure class="reel" data-reel data-reveal>
        <video playsinline preload="none" poster="${media(`reel-${r.slug}.webp`)}" data-reel-src="${media(`reel-${r.slug}.mp4`)}"></video>
        <button class="reel-play" type="button" aria-label="${esc(r.title)}: oynat">${icon.play}</button>
        <figcaption><b>${r.title}</b><span>${r.note}</span></figcaption>
      </figure>`).join("")}
    </div>
    <div class="rail-bar" aria-hidden="true" data-rail-bar><i></i></div>
  </div>
</section>` : ""}

<section class="gal">
  <div class="wrap">
    <div class="sec-head" data-reveal>
      <div>
        <p class="eyebrow">Atölyeden</p>
        <h2 class="h2">Kabinde bir gün</h2>
      </div>
      <div class="sec-side"><p>Üç kapalı kabin, yukarıdan soğuk ışık. Boyadaki her iz o ışıkta görünür, biz de o ışıkta çalışırız.</p></div>
    </div>
    <div class="gal-grid">
      ${gallery.map((g) => `<figure class="gal-i ${g.span}" data-reveal>${g.video ? video(g.src, "", `aria-label="${esc(g.alt)}"`) : `<img src="${media(`${g.src}.webp`)}" alt="${esc(g.alt)}" loading="lazy" decoding="async">`}</figure>`).join("")}
    </div>
    <p class="fine gal-note">Görüntüler temsilîdir.</p>
  </div>
</section>

<section class="faq paper" id="sorular">
  <div class="wrap faq-grid">
    <div data-reveal>
      <p class="eyebrow">Sık sorulanlar</p>
      <h2 class="h2">Gelmeden önce sorulanlar</h2>
      <p class="lede">Burada yoksa yazın, aynı gün cevap veririz.</p>
      <a class="btn btn-ink" href="#randevu"><span>Soru sorun</span>${icon.arrow}</a>
    </div>
    <div class="faq-list" data-reveal>
      ${faq.map(([q, a]) => `<details><summary><span>${q}</span>${icon.plus}</summary><p>${a}</p></details>`).join("")}
    </div>
  </div>
</section>

${booking()}
</main>
${footer(true)}`;

// ---------------------------------------------------------------- service page
const servicePage = (s, i) => {
  const others = services.filter((x) => x !== s);
  const table = (rows) => `
    <div class="ptable" role="table" aria-label="Fiyatlar">
      <div class="ptable-h" role="row"><span role="columnheader"></span>${classes.map((c) => `<span role="columnheader">${c.name}</span>`).join("")}</div>
      ${rows.map((r) => `<div class="ptable-r" role="row"><span role="rowheader"><b>${r.name}</b>${r.detail ? `<i>${r.detail}</i>` : ""}<i>${r.duration} sürer</i></span>${r.prices.map((p, k) => `<span role="cell" data-label="${classes[k].name}">${tl(p)} TL</span>`).join("")}</div>`).join("")}
    </div>`;
  return `${head({
    title: `${s.name} | ${brand.name}, Maslak`,
    description: `${s.name}: ${s.line} ${tl(s.prices[0])} TL'den, ${s.duration}. ${brand.name}, ${brand.district}. Konsept çalışma.`,
    path: "service",
  })}
${header(false)}
<main id="icerik">
<section class="sv-hero">
  <div class="sv-hero-media">${video(s.media, "", "data-eager")}</div>
  <div class="hero-shade"></div>
  <div class="wrap sv-hero-in">
    <p class="crumb"><a href="${u("/")}#menu">Bakım menüsü</a><span>/</span>${String(i + 1).padStart(2, "0")}</p>
    <h1 class="sv-h">${s.name}</h1>
    <p class="hero-sub">${s.line}</p>
    <div class="sv-meta">
      <div><span>Başlangıç</span><b>${price(s.prices)}</b></div>
      <div><span>Süre</span><b>${s.duration}</b></div>
      ${s.warranty ? `<div><span>Garanti</span><b>${s.warranty.replace(/ garantisi| garanti/, "")}</b></div>` : ""}
    </div>
    <div class="hero-cta">
      <a class="btn btn-wax btn-l" href="#randevu" data-pick="${esc(s.name)}">${icon.wa}<span>Randevu al</span></a>
    </div>
  </div>
</section>

<section class="sv-body paper">
  <div class="wrap sv-grid">
    <div data-reveal>
      <p class="eyebrow">Ne yapıyoruz</p>
      <p class="big">${s.lead}</p>
      <p class="sv-note">${s.note}</p>
    </div>
    <div data-reveal>
      <p class="eyebrow">Fiyata dahil</p>
      <ul class="checks">${s.includes.map((t) => `<li>${t}</li>`).join("")}</ul>
    </div>
  </div>
  <div class="wrap" data-reveal>
    <p class="eyebrow">Fiyatlar <span class="eyebrow-note">KDV dahil</span></p>
    ${table(s.packages || [{ name: s.name, duration: s.duration, prices: s.prices }])}
  </div>
</section>

<section class="sv-steps">
  <div class="wrap">
    <div class="sec-head" data-reveal><div><p class="eyebrow">Nasıl yapıyoruz</p><h2 class="h2">Adım adım</h2></div></div>
    <div class="sv-steps-grid">
      <ol class="sv-ol" data-reveal>
        ${s.steps.map(([t, d], k) => `<li><span>${String(k + 1).padStart(2, "0")}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join("")}
      </ol>
      <div class="sv-clips" data-reveal>
        ${s.extra.map((m) => `<div class="clip">${video(m)}</div>`).join("")}
      </div>
    </div>
  </div>
</section>

<section class="more">
  <div class="wrap">
    <div class="sec-head" data-reveal><div><p class="eyebrow">Bakım menüsü</p><h2 class="h2">Diğer işlemler</h2></div><div class="sec-side">${classSwitch()}</div></div>
    <ul class="more-list">
      ${others.map((o) => `<li data-reveal><a href="${u(`/hizmetler/${o.slug}/`)}"><h3>${o.menu}</h3>${price(o.prices)}<span class="more-dur">${o.duration}</span><span class="row-go">${icon.arrow}</span></a></li>`).join("")}
    </ul>
  </div>
</section>

${booking(s.name)}
</main>
${footer(false)}`;
};

const write = (path, html) => {
  const file = join(out, path);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html.replace(/\n\s*\n/g, "\n"));
};
write("index.html", home());
services.forEach((s, i) => write(`hizmetler/${s.slug}/index.html`, servicePage(s, i)));
write("404.html", `${head({ title: `Sayfa bulunamadı | ${brand.name}`, description: "Aradığınız sayfa yok.", path: "404" })}${header(false)}<main id="icerik"><section class="nf"><div class="wrap"><p class="eyebrow">404</p><h1 class="h2">Bu sayfa yıkanıp gitmiş</h1><p class="lede">Aradığınız sayfa yok. Menüye dönün.</p><a class="btn btn-wax btn-l" href="${u("/")}">Ana sayfa</a></div></section></main>${footer(false)}`);
console.log(`built ${services.length + 2} pages into out/ for ${base}/`);
