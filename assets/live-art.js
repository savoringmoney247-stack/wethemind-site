/* Live illustrations for the AP Calculus AB course page.
   Adds light animated overlays (sparkles, rain, confetti, progress, spinning rings...) on top of the
   flat course pictures. Overlays sit above the image, ignore the mouse, pause when off screen,
   and are skipped when the visitor prefers reduced motion. */
(function () {
  if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  var NS = "http://www.w3.org/2000/svg", uid = 0;
  var rnd = function (n) { var x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

  /* ---------- small building blocks (viewBox 800 x 500) ---------- */
  function spark(x, y, s, d, c) {
    return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0-1L.28-.28 1 0 .28.28 0 1-.28.28-1 0-.28-.28Z" fill="' + (c || "#fff") + '" transform="scale(0)"><animateTransform attributeName="transform" type="scale" values="0;' + s + ';0" dur="2.4s" begin="' + (d || 0) + 's" repeatCount="indefinite"/></path></g>';
  }
  function ping(x, y, r, c, d, dur) {
    dur = dur || 2.2;
    return '<circle cx="' + x + '" cy="' + y + '" r="4" fill="none" stroke="' + c + '" stroke-width="3"><animate attributeName="r" values="4;' + r + '" dur="' + dur + 's" begin="' + (d || 0) + 's" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;0" dur="' + dur + 's" begin="' + (d || 0) + 's" repeatCount="indefinite"/></circle>';
  }
  function glow(x, y, r, c, dur) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + c + '" opacity=".1"><animate attributeName="opacity" values=".08;.38;.08" dur="' + (dur || 3) + 's" repeatCount="indefinite"/><animate attributeName="r" values="' + r + ";" + (r * 1.25) + ";" + r + '" dur="' + (dur || 3) + 's" repeatCount="indefinite"/></circle>';
  }
  function march(d, c, w, dash, dur) {
    return '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-dasharray="' + dash + '"><animate attributeName="stroke-dashoffset" from="0" to="-' + (dash.split(" ").reduce(function (a, b) { return a + +b; }, 0) * 2) + '" dur="' + (dur || 1.6) + 's" repeatCount="indefinite"/></path>';
  }
  /* diagonal light sweep across a clip shape */
  function shine(clipShape, x, y, w, h, dur) {
    var id = "lv" + (++uid);
    return '<defs><clipPath id="' + id + 'c">' + clipShape + '</clipPath><linearGradient id="' + id + 'g"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
      '<g clip-path="url(#' + id + 'c)"><rect x="' + (x - 120) + '" y="' + (y - 40) + '" width="70" height="' + (h + 80) + '" fill="url(#' + id + 'g)" transform="skewX(-18)"><animateTransform attributeName="transform" type="translate" values="0 0;0 0;' + (w + 260) + ' 0" keyTimes="0;.35;1" dur="' + (dur || 4) + 's" repeatCount="indefinite" additive="sum"/></rect></g>';
  }
  function rise(x, y, dx, dy, d, dur, inner) {
    return '<g opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.15;.7;1" dur="' + dur + 's" begin="' + d + 's" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="' + x + " " + y + ";" + (x + dx) + " " + (y + dy) + '" dur="' + dur + 's" begin="' + d + 's" repeatCount="indefinite"/>' + inner + "</g>";
  }
  function note(c) {
    return '<ellipse rx="8" ry="5.5" transform="rotate(-20)" fill="' + c + '"/><path d="M6.5-2V-27q9 4 11 11" stroke="' + c + '" stroke-width="3" fill="none" stroke-linecap="round"/>';
  }
  function moveDot(path, r, c, dur, keyPts) {
    return '<circle r="' + r + '" fill="' + c + '" stroke="#fff" stroke-width="2"><animateMotion path="' + path + '" dur="' + dur + 's" repeatCount="indefinite"/></circle>';
  }
  function rain(n, x0, x1, y0, y1, c) {
    var o = "";
    for (var i = 0; i < n; i++) {
      var x = x0 + rnd(i) * (x1 - x0), d = rnd(i + 50) * 1.4, t = 0.9 + rnd(i + 99) * 0.7, y = y0 + rnd(i + 7) * 30;
      o += '<line x1="0" y1="0" x2="-7" y2="20" stroke="' + c + '" stroke-width="2.4" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.85;.85;0" keyTimes="0;.1;.85;1" dur="' + t.toFixed(2) + 's" begin="' + d.toFixed(2) + 's" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="' + x.toFixed(0) + " " + y.toFixed(0) + ";" + (x - 40).toFixed(0) + " " + y1 + '" dur="' + t.toFixed(2) + 's" begin="' + d.toFixed(2) + 's" repeatCount="indefinite"/></line>';
    }
    return o;
  }
  function confetti(n) {
    var cols = ["#E52421", "#FDBB0B", "#1E9E5A", "#2F80ED", "#9B5DE5", "#FF7AA2"], o = "";
    for (var i = 0; i < n; i++) {
      var x = rnd(i + 3) * 800, t = 3 + rnd(i + 21) * 3, d = rnd(i + 40) * 4, w = 8 + rnd(i + 8) * 8;
      o += '<g><animateTransform attributeName="transform" type="translate" values="' + x.toFixed(0) + " -30;" + (x + (rnd(i) - .5) * 120).toFixed(0) + ' 530" dur="' + t.toFixed(1) + 's" begin="' + d.toFixed(1) + 's" repeatCount="indefinite"/><rect width="' + w.toFixed(0) + '" height="' + (w * .5).toFixed(0) + '" fill="' + cols[i % 6] + '" opacity=".9"><animateTransform attributeName="transform" type="rotate" values="0;360" dur="' + (1 + rnd(i + 5) * 1.5).toFixed(1) + 's" repeatCount="indefinite"/></rect></g>';
    }
    return o;
  }
  function stars(pts) { return pts.map(function (p, i) { return spark(p[0], p[1], p[2] || 9, (i * 0.37) % 2.4, p[3] || "#fff"); }).join(""); }

  /* ---------- one scene per picture ---------- */
  var SCENES = {
    hero: function () {
      return glow(158, 89, 46, "#FFD54F", 4) + ping(353, 136, 40, "#FDBB0B", 0) + ping(353, 136, 40, "#FDBB0B", 1.1) +
        '<rect x="423" y="145" width="130" height="90" rx="6" fill="#FDBB0B" opacity="0"><animate attributeName="opacity" values="0;.3;0" dur="3s" repeatCount="indefinite"/></rect>' +
        glow(311, 331, 36, "#7FB8FF", 3.2) + stars([[650, 44, 12, "#FFD54F"], [261, 53, 10], [158, 89, 14, "#fff"], [590, 300, 8, "#FFD54F"], [76, 250, 9]]);
    },
    tutor: function () {
      return '<rect x="334" y="53" width="416" height="250" rx="10" fill="#7FB8FF" opacity="0"><animate attributeName="opacity" values="0;.14;0" dur="3.4s" repeatCount="indefinite"/></rect>' +
        '<g><rect x="338" y="58" width="76" height="28" rx="14" fill="#E52421"/><circle cx="356" cy="72" r="6" fill="#fff"><animate attributeName="opacity" values="1;.2;1" dur="1.2s" repeatCount="indefinite"/></circle><text x="368" y="78" font-family="Nunito,Arial,sans-serif" font-weight="800" font-size="16" fill="#fff">LIVE</text></g>' +
        ping(356, 72, 26, "#E52421", 0, 1.8) + ping(709, 100, 34, "#E52421", 0.4) + stars([[709, 100, 12, "#FFD54F"], [120, 90, 10], [250, 300, 8, "#FFD54F"]]);
    },
    rocket: function () {
      var st = [[40, 30], [150, 60], [260, 20], [370, 70], [470, 28], [590, 55], [690, 25], [760, 90], [95, 140], [330, 150], [650, 160], [210, 105]].map(function (p) { return [p[0], p[1], 7 + rnd(p[0]) * 5]; });
      return glow(100, 89, 44, "#FFF3B0", 4) + stars(st) +
        '<ellipse cx="498" cy="172" rx="13" ry="34" fill="#FF9F1C" transform="rotate(45 498 172)"><animate attributeName="ry" values="26;42;30;38;26" dur=".5s" repeatCount="indefinite"/><animate attributeName="opacity" values=".9;.6;.9" dur=".4s" repeatCount="indefinite"/></ellipse>' +
        '<ellipse cx="498" cy="172" rx="6" ry="18" fill="#FFF3B0" transform="rotate(45 498 172)"><animate attributeName="ry" values="14;22;14" dur=".35s" repeatCount="indefinite"/></ellipse>' +
        [0, .9, 1.8, 2.7].map(function (d) { return '<circle r="5" fill="#FDBB0B"><animateMotion path="M331 400 C340 300 400 240 498 172" dur="3.4s" begin="' + d + 's" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;0" dur="3.4s" begin="' + d + 's" repeatCount="indefinite"/></circle>'; }).join("") +
        glow(183, 158, 18, "#7FD6FF", 2.4);
    },
    pottery: function () {
      var vase = '<path d="M405 205L478 205Q520 290 500 330Q490 380 488 405L395 405Q380 380 372 330Q355 280 405 205Z"/>';
      var id = "lvv" + (++uid);
      return march("M399 178a40 10 0 1 0 80 0a40 10 0 1 0-80 0", "#E52421", 4, "16 12", 1.4) +
        march("M295 414a150 26 0 1 0 300 0a150 26 0 1 0-300 0", "rgba(255,255,255,.85)", 4, "18 14", 2.2) +
        '<defs><clipPath id="' + id + '">' + vase + '</clipPath></defs><g clip-path="url(#' + id + ')"><ellipse cx="380" cy="305" rx="7" ry="110" fill="#fff" opacity=".45"><animate attributeName="cx" values="372;500;372" dur="3.2s" repeatCount="indefinite"/><animate attributeName="rx" values="4;12;4" dur="3.2s" repeatCount="indefinite"/></ellipse></g>' +
        shine('<rect x="28" y="25" width="250" height="210"/>', 28, 25, 250, 210, 4.5) + stars([[445, 160, 10, "#FFD54F"], [650, 130, 8], [120, 270, 8]]);
    },
    watch: function () {
      return '<line x1="331" y1="295" x2="498" y2="295" stroke="#FF4B47" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"><animate attributeName="stroke-dashoffset" values="100;0;0" keyTimes="0;.9;1" dur="6s" repeatCount="indefinite"/></line>' +
        '<circle cy="295" r="8" fill="#fff" stroke="#E52421" stroke-width="3"><animate attributeName="cx" values="331;498;498" keyTimes="0;.9;1" dur="6s" repeatCount="indefinite"/></circle>' +
        ping(506, 117, 44, "#E52421", 0, 1.8) + ping(506, 117, 44, "#E52421", .9, 1.8) +
        rise(178, 160, 14, -95, 0, 3.6, note("#7B4FD6")) + rise(205, 175, -14, -95, 1.2, 3.6, note("#FF7AA2")) + rise(150, 185, 10, -90, 2.4, 3.6, note("#2F80ED")) +
        stars([[659, 114, 11, "#FFD54F"], [64, 80, 9], [700, 390, 8]]);
    },
    practice: function () {
      return '<path d="M382 332L394 345L420 316" fill="none" stroke="#1E9E5A" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" pathLength="100" stroke-dasharray="100" stroke-dashoffset="100"><animate attributeName="stroke-dashoffset" values="100;0;0;100" keyTimes="0;.3;.8;1" dur="4s" repeatCount="indefinite"/></path>' +
        ping(398, 331, 34, "#1E9E5A", 1.1, 4) +
        stars([[674, 100, 14, "#FFC107"], [731, 203, 11, "#FFC107"], [653, 284, 9, "#FFC107"], [120, 120, 9], [90, 330, 8]]) +
        '<g stroke="#8B5E3C" stroke-width="4" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.1s" repeatCount="indefinite"/><path d="M296 340l-14 8M290 326l-16 2M302 352l-10 14"/></g>';
    },
    certificate: function () {
      var rays = "";
      for (var i = 0; i < 12; i++) rays += '<path d="M400 236L' + (400 + 900 * Math.cos(i * Math.PI / 6 - .09)).toFixed(0) + " " + (236 + 900 * Math.sin(i * Math.PI / 6 - .09)).toFixed(0) + "L" + (400 + 900 * Math.cos(i * Math.PI / 6 + .09)).toFixed(0) + " " + (236 + 900 * Math.sin(i * Math.PI / 6 + .09)).toFixed(0) + 'Z" fill="#fff" opacity=".13"/>';
      return '<g><animateTransform attributeName="transform" type="rotate" from="0 400 236" to="360 400 236" dur="50s" repeatCount="indefinite"/>' + rays + "</g>" +
        confetti(26) + ping(456, 325, 36, "#FDBB0B", 0, 2.4) + stars([[456, 325, 16, "#fff"], [122, 125, 11, "#FFD54F"], [651, 120, 11, "#FFD54F"], [400, 140, 9]]);
    },
    u1: function () {
      var r = "";
      for (var i = 0; i < 10; i++) r += '<path d="M688 81L' + (688 + 700 * Math.cos(i * Math.PI / 5 - .06)).toFixed(0) + " " + (81 + 700 * Math.sin(i * Math.PI / 5 - .06)).toFixed(0) + "L" + (688 + 700 * Math.cos(i * Math.PI / 5 + .06)).toFixed(0) + " " + (81 + 700 * Math.sin(i * Math.PI / 5 + .06)).toFixed(0) + 'Z" fill="#FFF3B0" opacity=".22"/>';
      return '<g><animateTransform attributeName="transform" type="rotate" from="0 688 81" to="360 688 81" dur="40s" repeatCount="indefinite"/>' + r + "</g>" + glow(688, 81, 54, "#FFD54F", 3.6) +
        [0, .5, 1].map(function (d) { return '<line x1="0" y1="0" x2="46" y2="0" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.9;0" dur="1s" begin="' + d + 's" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="110 ' + (255 + d * 14) + ";40 " + (255 + d * 14) + '" dur="1s" begin="' + d + 's" repeatCount="indefinite"/></line>'; }).join("") +
        ping(397, 316, 46, "#E52421", 0, 2.4) + ping(397, 316, 46, "#E52421", 1.2, 2.4) +
        [0, 1.1, 2.2].map(function (d, i) { return '<line x1="0" y1="0" x2="34" y2="0" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.8;0" dur="3s" begin="' + d + 's" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="' + (150 + i * 180) + " " + (395 + i * 30) + ";" + (230 + i * 180) + " " + (395 + i * 30) + '" dur="3s" begin="' + d + 's" repeatCount="indefinite"/></line>'; }).join("");
    },
    u2: function () {
      return glow(120, 97, 50, "#FFD54F", 3.4) +
        '<circle r="10" fill="#fff" stroke="#E52421" stroke-width="3"><animateMotion path="M217 161L612 473" dur="3s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="3s" repeatCount="indefinite"/></circle>' +
        stars([[120, 97, 14, "#fff"], [620, 90, 9, "#FFD54F"], [90, 330, 8]]);
    },
    u3: function () {
      return '<circle cx="253" cy="278" r="96" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="70 540" opacity=".6"><animateTransform attributeName="transform" type="rotate" from="0 253 278" to="360 253 278" dur="8s" repeatCount="indefinite"/></circle>' +
        '<circle cx="428" cy="181" r="60" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="50 330" opacity=".6"><animateTransform attributeName="transform" type="rotate" from="360 428 181" to="0 428 181" dur="5.3s" repeatCount="indefinite"/></circle>' +
        '<circle cx="559" cy="245" r="42" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-dasharray="36 230" opacity=".6"><animateTransform attributeName="transform" type="rotate" from="0 559 245" to="360 559 245" dur="3.4s" repeatCount="indefinite"/></circle>' +
        stars([[340, 230, 12, "#FFD54F"], [493, 213, 10, "#FFD54F"], [680, 80, 9], [100, 100, 9]]);
    },
    u4: function () {
      var ch = [0, .5, 1].map(function (d) { return '<path d="M0 0l16-12v24z" fill="#E52421" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.5s" begin="' + d + 's" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="292 450;200 450" dur="1.5s" begin="' + d + 's" repeatCount="indefinite"/></path>'; }).join("");
      return ch + ping(523, 158, 34, "#E52421", 0, 2) +
        '<circle r="5" fill="#E52421" opacity="0"><animate attributeName="opacity" values="0;1;0" dur="1.6s" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="514 167;514 250" dur="1.6s" repeatCount="indefinite"/></circle>' +
        shine('<rect x="570" y="28" width="230" height="375"/>', 570, 28, 230, 375, 4.2) + stars([[200, 120, 9], [90, 300, 8, "#FFD54F"]]);
    },
    u5: function () {
      return glow(420, 64, 48, "#FFD54F", 3.6) + ping(206, 128, 34, "#FDBB0B", 0, 2.2) + ping(553, 381, 34, "#FDBB0B", 1.1, 2.2) +
        stars([[420, 64, 14, "#fff"], [110, 70, 8], [650, 70, 8]]) +
        [0, .7].map(function (d) { return '<line x1="0" y1="0" x2="40" y2="-10" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.8;0" dur="1.2s" begin="' + d + 's" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="' + (480 - d * 20) + " " + (385 + d * 16) + ";" + (420 - d * 20) + " " + (390 + d * 16) + '" dur="1.2s" begin="' + d + 's" repeatCount="indefinite"/></line>'; }).join("");
    },
    u6: function () {
      return shine('<rect x="111" y="155" width="376" height="265"/>', 111, 155, 376, 265, 3.8) + ping(537, 239, 30, "#9B5DE5", 0, 1.8) +
        '<circle r="7" fill="#fff" opacity=".9"><animateMotion path="M61 414Q308 -130 556 414" dur="5s" repeatCount="indefinite"/></circle>' + stars([[300, 120, 11, "#FFD54F"], [680, 90, 9], [120, 90, 9]]);
    },
    u7: function () {
      var s = [0, .9, 1.8].map(function (d, i) { return '<path d="M0 0q10-14 0-28t0-28" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="0"><animate attributeName="opacity" values="0;.75;0" dur="2.6s" begin="' + d + 's" repeatCount="indefinite"/><animateTransform attributeName="transform" type="translate" values="' + (252 + i * 20) + " 215;" + (252 + i * 20) + ' 150" dur="2.6s" begin="' + d + 's" repeatCount="indefinite"/></path>'; }).join("");
      return s + ping(405, 370, 30, "#E52421", 0, 2) + '<rect x="0" y="0" width="800" height="300" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;.14;0" dur="3.4s" repeatCount="indefinite"/></rect>' + stars([[637, 300, 10, "#FFD54F"], [90, 90, 8]]);
    },
    u8: function () {
      return march("M349 62a40 10 0 1 0 80 0a40 10 0 1 0-80 0", "#E52421", 4, "14 10", 1.2) + march("M389 90V430", "#0C1A33", 3, "10 10", 2) +
        shine('<rect x="240" y="84" width="297" height="364"/>', 240, 84, 297, 364, 4) + stars([[551, 259, 11, "#FFD54F"], [150, 120, 9], [650, 300, 9]]);
    },
    rain: function () {
      var b = "";
      for (var i = 0; i < 7; i++) b += '<circle cx="' + (380 + rnd(i + 11) * 160).toFixed(0) + '" r="' + (3 + rnd(i + 5) * 3).toFixed(1) + '" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;.8;0" dur="' + (2 + rnd(i) * 1.5).toFixed(1) + 's" begin="' + (rnd(i + 2) * 2).toFixed(1) + 's" repeatCount="indefinite"/><animate attributeName="cy" values="430;310" dur="' + (2 + rnd(i) * 1.5).toFixed(1) + 's" begin="' + (rnd(i + 2) * 2).toFixed(1) + 's" repeatCount="indefinite"/></circle>';
      return rain(34, 20, 780, -20, 500, "#DFF1FF") + b +
        '<path d="M354 296q30-12 55 0t55 0 55 0 53 0" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7"><animateTransform attributeName="transform" type="translate" values="0 0;-28 0;0 0" dur="2.4s" repeatCount="indefinite"/></path>' +
        ping(599, 321, 30, "#E52421", 0, 1.8);
    },
    limits: function () {
      return ping(332, 235, 100, "#E52421", 0, 2.6) + ping(332, 235, 100, "#E52421", 1.3, 2.6) +
        '<circle cx="332" cy="235" r="70" fill="#fff" opacity="0"><animate attributeName="opacity" values="0;.18;0" dur="2.6s" repeatCount="indefinite"/></circle>' + stars([[300, 205, 12, "#fff"], [690, 120, 10, "#FFD54F"], [60, 70, 9, "#FFD54F"]]);
    }
  };
  SCENES.limits2 = SCENES.limits;

  /* ---------- attach overlays ---------- */
  function key(img) { var m = /\/img\/([a-z0-9]+)\.webp/i.exec(img.currentSrc || img.src || ""); return m && SCENES[m[1]] ? m[1] : null; }
  function mount(img) {
    var k = key(img); if (!k) return;
    var host = img.parentElement;
    if (getComputedStyle(host).position === "static") host.style.position = "relative";
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("class", "lv-ov"); svg.setAttribute("viewBox", "0 0 800 500"); svg.setAttribute("preserveAspectRatio", "xMidYMid slice"); svg.setAttribute("aria-hidden", "true");
    img.insertAdjacentElement("afterend", svg);
    var built = false;
    function place() {
      svg.style.left = img.offsetLeft + "px"; svg.style.top = img.offsetTop + "px";
      svg.style.width = img.offsetWidth + "px"; svg.style.height = img.offsetHeight + "px";
      svg.style.borderRadius = getComputedStyle(img).borderRadius;
    }
    place();
    if (window.ResizeObserver) new ResizeObserver(place).observe(img);
    addEventListener("resize", place);
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          if (!built) { built = true; place(); svg.innerHTML = SCENES[k](); }
          if (svg.unpauseAnimations) svg.unpauseAnimations();
        } else if (built && svg.pauseAnimations) svg.pauseAnimations();
      });
    }, { rootMargin: "80px" }).observe(img);
  }
  function init() { [].forEach.call(document.querySelectorAll("img"), function (i) { if (key(i)) { if (i.complete) mount(i); else i.addEventListener("load", function () { mount(i); }, { once: true }); } }); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
