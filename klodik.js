// Клодик: живой персонаж агента (её 03.11: «давай крутого клодика», «мб у него комп будет?»). Оранжевый пиксельный
// зверёк в цветах Claude за ноутбуком; на экране ноутбука видно, что агент делает, над головой крутится значок, как у
// Claude, когда он думает. Один файл и для панели, и для гайда:
//   const k = mountKlodik(el, { gsap });  k.set("ishchet" | "sobiraet" | "zhdet" | "gotovo" | "spit");  k.destroy();
// Только SVG и GSAP (transform и opacity), при «меньше движения» стоит в спокойной позе. Пропорции 200 на 112.
(function (root) {
  const NS = "http://www.w3.org/2000/svg";
  const GLYPHS = ["·", "✢", "✳", "✶", "✻", "✽", "✻", "✶", "✳", "✢"];
  const C = { body: "#D97757", top: "#EDA184", side: "#A9512F", leg: "#8E4129", eye: "#1F1410", lime: "#FDD506", vio: "#15161A",
    frame: "#15161A", frameTop: "#2B2E34", screen: "#F6F2EC", ink: "#15161A", soft: "#D9DEE3" };
  let uid = 0;

  function el(tag, attrs, parent) {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    parent && parent.appendChild(n);
    return n;
  }

  function mountKlodik(host, opts) {
    const gsap = (opts && opts.gsap) || root.gsap;
    const reduce = root.matchMedia && root.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const id = "kl" + ++uid;
    const svg = el("svg", { viewBox: "0 0 200 112", width: "100%", height: "100%", "aria-hidden": "true", style: "overflow:visible;display:block" });
    host.appendChild(svg);
    const defs = el("defs", {}, svg);
    const clip = el("clipPath", { id: id + "s" }, defs);
    el("rect", { x: 112, y: 30, width: 70, height: 42 }, clip);

    el("ellipse", { cx: 100, cy: 104, rx: 86, ry: 5, fill: "rgba(21,16,12,.14)" }, svg);

    // Ноутбук справа, экраном к нам
    const lap = el("g", { "shape-rendering": "crispEdges" }, svg);
    el("rect", { x: 107, y: 25, width: 80, height: 52, fill: C.frame }, lap);
    el("rect", { x: 107, y: 25, width: 80, height: 3, fill: C.frameTop }, lap);
    el("rect", { x: 112, y: 30, width: 70, height: 42, fill: C.screen }, lap);
    el("rect", { x: 99, y: 77, width: 96, height: 7, fill: C.frameTop }, lap);
    el("rect", { x: 99, y: 84, width: 96, height: 3, fill: C.frame }, lap);
    el("rect", { x: 138, y: 79, width: 18, height: 2, fill: C.frame }, lap);
    const scr = el("g", { "clip-path": `url(#${id}s)` }, lap);

    // Экран «ищет»: страница их сайта листается, лупа ходит по ней
    const sSearch = el("g", { opacity: 0 }, scr);
    const page = el("g", {}, sSearch);
    el("rect", { x: 112, y: 30, width: 70, height: 6, fill: C.ink }, page);
    for (let i = 0; i < 6; i++) {
      el("rect", { x: 116, y: 41 + i * 15, width: 26, height: 10, fill: i % 2 ? C.soft : "#C2CCD2" }, page);
      el("rect", { x: 146, y: 42 + i * 15, width: 30, height: 3, fill: C.ink }, page);
      el("rect", { x: 146, y: 47 + i * 15, width: 22, height: 2, fill: C.soft }, page);
    }
    const lens = el("g", {}, sSearch);
    el("circle", { cx: 0, cy: 0, r: 6, fill: "rgba(253,213,6,.22)", stroke: C.vio, "stroke-width": 2.5 }, lens);
    el("rect", { x: 4, y: 4, width: 6, height: 3, fill: C.vio, transform: "rotate(45 4 4)" }, lens);

    // Экран «собирает»: строки кода появляются одна за другой
    const sCode = el("g", { opacity: 0 }, scr);
    el("rect", { x: 112, y: 30, width: 70, height: 42, fill: C.ink }, sCode);
    const codeCols = [C.lime, "#C2CCD2", "#F6F2EC", C.top, C.lime, "#F6F2EC", "#C2CCD2"];
    const codeSpec = [[4, 30], [10, 40], [10, 24], [16, 34], [10, 18], [4, 44], [10, 28]];
    const codeEls = codeSpec.map(([x, w], i) => el("rect", { x: 116 + x, y: 34 + i * 5, width: w, height: 3, fill: codeCols[i] }, sCode));
    const caret = el("rect", { x: 116, y: 34, width: 2, height: 4, fill: C.lime }, sCode);

    // Экран «ждёт»: кнопка «Го» мигает, к ней едет стрелка
    const sGo = el("g", { opacity: 0 }, scr);
    el("rect", { x: 112, y: 30, width: 70, height: 42, fill: C.ink }, sGo);
    const goBtn = el("g", {}, sGo);
    el("rect", { x: 132, y: 44, width: 30, height: 14, rx: 7, fill: C.lime }, goBtn);
    const goTxt = el("text", { x: 147, y: 54.5, "text-anchor": "middle", "font-size": 9, "font-weight": 900, fill: C.ink, "font-family": "Arial Black, Arial, sans-serif" }, goBtn);
    goTxt.textContent = "ГО";
    const cursor = el("path", { d: "M0 0 L0 9 L2.5 6.5 L4.5 10.5 L6 9.8 L4 5.8 L7.5 5.8 Z", fill: "#fff", stroke: C.ink, "stroke-width": 0.8 }, sGo);

    // Экран «готово»: мини-сайт и галочка
    const sDone = el("g", { opacity: 0 }, scr);
    el("rect", { x: 112, y: 30, width: 70, height: 42, fill: "#EEF1F4" }, sDone);
    el("rect", { x: 112, y: 30, width: 70, height: 5, fill: "#15161A" }, sDone);
    el("rect", { x: 140, y: 58, width: 34, height: 8, fill: "#15161A" }, sDone);
    el("rect", { x: 118, y: 40, width: 22, height: 3, fill: "#15161A" }, sDone);
    el("rect", { x: 118, y: 46, width: 15, height: 2, fill: C.soft }, sDone);
    const check = el("g", {}, sDone);
    el("circle", { cx: 162, cy: 45, r: 9, fill: C.lime }, check);
    el("path", { d: "M157.5 45 l3 3 l6 -6", fill: "none", stroke: C.ink, "stroke-width": 2.6, "stroke-linecap": "square" }, check);

    // Экран «ждёт сообщения»: три точки в пузыре
    const sChat = el("g", { opacity: 0 }, scr);
    el("rect", { x: 112, y: 30, width: 70, height: 42, fill: C.screen }, sChat);
    el("rect", { x: 128, y: 42, width: 38, height: 18, rx: 9, fill: C.soft }, sChat);
    const dots = [139, 147, 155].map((x) => el("circle", { cx: x, cy: 51, r: 2.4, fill: C.ink }, sChat));
    const screens = { ishchet: sSearch, sobiraet: sCode, zhdet: sGo, gotovo: sDone, spit: sChat };

    // Настоящая картинка из работы агента поверх экрана; по ней бежит полоска, будто он её разглядывает
    const shot = el("g", { "clip-path": `url(#${id}s)`, opacity: 0 }, lap);
    const shotImg = el("image", { x: 112, y: 30, width: 70, height: 42, preserveAspectRatio: "xMidYMin slice" }, shot);
    const scan = el("rect", { x: 112, y: 30, width: 70, height: 3, fill: "rgba(253,213,6,.6)" }, shot);
    let shotOn = false, scanTw = null;

    // Клодик слева
    const all = el("g", {}, svg);
    const legs = el("g", { "shape-rendering": "crispEdges" }, all);
    const legEls = [28, 39, 63, 74].map((x) => el("rect", { x, y: 88, width: 7, height: 12, fill: C.leg }, legs));
    const bodyG = el("g", { "shape-rendering": "crispEdges" }, all);
    el("rect", { x: 27, y: 45, width: 60, height: 46, fill: C.side }, bodyG);
    el("rect", { x: 24, y: 42, width: 60, height: 46, fill: C.body }, bodyG);
    el("rect", { x: 24, y: 42, width: 60, height: 6, fill: C.top }, bodyG);
    const armL = el("g", {}, bodyG), armR = el("g", {}, bodyG);
    el("rect", { x: 12, y: 66, width: 12, height: 9, fill: C.body }, armL);
    el("rect", { x: 12, y: 72, width: 12, height: 3, fill: C.side }, armL);
    el("rect", { x: 84, y: 66, width: 14, height: 9, fill: C.body }, armR);
    el("rect", { x: 84, y: 72, width: 14, height: 3, fill: C.side }, armR);
    const eyes = el("g", {}, bodyG);
    const eyeEls = [37, 66].map((x) => {
      const g = el("g", {}, eyes);
      el("rect", { x, y: 54, width: 8, height: 12, fill: C.eye }, g);
      el("rect", { x: x + 1.5, y: 55.5, width: 2.5, height: 2.5, fill: "#fff" }, g);
      return g;
    });
    const happy = el("g", { opacity: 0, fill: "none", stroke: C.eye, "stroke-width": 4, "stroke-linecap": "square" }, bodyG);
    el("path", { d: "M36 63 l5 -6 l5 6" }, happy);
    el("path", { d: "M65 63 l5 -6 l5 6" }, happy);
    const think = el("text", { x: 54, y: 32, "text-anchor": "middle", "font-size": 24, "font-weight": 700, fill: C.top, "font-family": "Menlo, Consolas, monospace", opacity: 0 }, all);
    const bang = el("text", { x: 54, y: 33, "text-anchor": "middle", "font-size": 22, "font-weight": 900, fill: C.lime, "font-family": "Arial Black, Arial, sans-serif", opacity: 0 }, all);
    bang.textContent = "!";
    const bits = el("g", {}, svg);

    // Реквизит шага: лупа, машинки со счётчиком, калькулятор, сравнение, блоки сайта, самолётик, телефон с галочками
    const props = {};
    const P = (name) => (props[name] = el("g", { opacity: 0 }, svg));
    // лупа в левой руке над их сайтом
    const lupa = P("lupa");
    const lupaG = el("g", {}, lupa);
    el("circle", { cx: 12, cy: 46, r: 10, fill: "rgba(253,213,6,.24)", stroke: C.vio, "stroke-width": 3.5 }, lupaG);
    el("circle", { cx: 9, cy: 43, r: 3, fill: "rgba(255,255,255,.7)" }, lupaG);
    el("rect", { x: 17, y: 54, width: 5, height: 12, rx: 2, fill: C.leg, transform: "rotate(-35 19 60)" }, lupaG);
    // машинки выпрыгивают из ноутбука, над ним счётчик
    const cars = P("cars");
    const carEls = [0, 1, 2].map((i) => {
      const g = el("g", { "shape-rendering": "crispEdges" }, cars);
      const col = [C.lime, C.body, C.vio][i];
      el("rect", { x: 140, y: 30, width: 14, height: 5, fill: col }, g);
      el("rect", { x: 143, y: 27, width: 8, height: 3, fill: col }, g);
      el("rect", { x: 141, y: 35, width: 3, height: 3, fill: C.eye }, g);
      el("rect", { x: 150, y: 35, width: 3, height: 3, fill: C.eye }, g);
      return g;
    });
    const count = el("text", { x: 147, y: 18, "text-anchor": "middle", "font-size": 15, "font-weight": 900, fill: C.lime, "font-family": "Arial Black, Arial, sans-serif" }, cars);
    // калькулятор в руке, из него вылетают знаки
    const calc = P("calc");
    const calcG = el("g", { "shape-rendering": "crispEdges" }, calc);
    el("rect", { x: 2, y: 52, width: 16, height: 22, fill: C.frame }, calcG);
    el("rect", { x: 4, y: 54, width: 12, height: 5, fill: C.lime }, calcG);
    [[4, 61], [9, 61], [14, 61], [4, 66], [9, 66], [14, 66]].forEach(([x, y]) => el("rect", { x, y, width: 3, height: 3, fill: C.soft }, calcG));
    const signs = ["$", "+", "×", "="].map((t) => { const n = el("text", { x: 10, y: 50, "text-anchor": "middle", "font-size": 12, "font-weight": 900, fill: C.lime, "font-family": "Arial Black, Arial, sans-serif", opacity: 0 }, calc); n.textContent = t; return n; });
    // сравнение: кадр шаблона и машина клиента над головой, между ними галочка
    const cmp = P("compare");
    [[8, C.soft], [62, "#CDBFE0"]].forEach(([x, col]) => {
      el("rect", { x, y: 0, width: 34, height: 22, rx: 3, fill: C.frame }, cmp);
      el("rect", { x: x + 3, y: 3, width: 28, height: 16, fill: col }, cmp);
      el("rect", { x: x + 8, y: 11, width: 18, height: 5, fill: C.eye }, cmp);
      el("rect", { x: x + 11, y: 8, width: 11, height: 3, fill: C.eye }, cmp);
    });
    const cmpOk = el("g", {}, cmp);
    el("circle", { cx: 52, cy: 11, r: 7, fill: C.lime }, cmpOk);
    el("path", { d: "M48.5 11 l2.5 2.5 l4.5 -5", fill: "none", stroke: C.ink, "stroke-width": 2.2 }, cmpOk);
    // блоки сайта падают в стопку над ноутбуком
    const blocks = P("blocks");
    const blockEls = [[C.vio, 50], [C.lime, 40], [C.top, 46]].map(([col, w], i) => el("rect", { x: 147 - w / 2, y: 18 - i * 7, width: w, height: 6, rx: 1.5, fill: col }, blocks));
    // бумажный самолётик вылетает из ноутбука
    const plane = P("plane");
    const planeG = el("g", {}, plane);
    el("path", { d: "M0 6 L20 0 L8 10 Z", fill: "#fff" }, planeG);
    el("path", { d: "M8 10 L20 0 L10 14 Z", fill: C.soft }, planeG);
    // телефон в руке и галочки проверки
    const phone = P("checks");
    const phoneG = el("g", { "shape-rendering": "crispEdges" }, phone);
    el("rect", { x: 3, y: 48, width: 13, height: 24, rx: 2, fill: C.frame }, phoneG);
    el("rect", { x: 5, y: 51, width: 9, height: 17, fill: C.screen }, phoneG);
    const ticks = [0, 1, 2].map((i) => {
      const g = el("g", { opacity: 0 }, phone);
      el("circle", { cx: 128 + i * 19, cy: 14, r: 7, fill: C.lime }, g);
      el("path", { d: `M${124.5 + i * 19} 14 l2.5 2.5 l4.5 -5`, fill: "none", stroke: C.ink, "stroke-width": 2.2 }, g);
      return g;
    });
    const propLoops = [];

    gsap.set(all, { svgOrigin: "54 100" });
    gsap.set(bodyG, { svgOrigin: "54 88" });
    gsap.set(armL, { svgOrigin: "24 70" });
    gsap.set(armR, { svgOrigin: "84 70" });
    gsap.set(eyeEls, { transformOrigin: "50% 50%" });
    gsap.set(goBtn, { svgOrigin: "147 51" });
    gsap.set(check, { svgOrigin: "162 45" });

    const base = [], loops = [];
    let tl = null, spin = null, cur = null, alive = true;
    if (!reduce) {
      base.push(gsap.timeline({ repeat: -1, repeatDelay: 2.8 }).to(eyeEls, { scaleY: 0.12, duration: 0.07 }).to(eyeEls, { scaleY: 1, duration: 0.1 }));
      base.push(gsap.to(bodyG, { scaleY: 0.975, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: -1 }));
    }

    function spinner(on, speed) {
      spin && spin.kill(); spin = null;
      if (!on) { gsap.to(think, { opacity: 0, duration: 0.2 }); return; }
      let i = 0;
      think.textContent = GLYPHS[0];
      gsap.to(think, { opacity: 1, duration: 0.2 });
      if (reduce) { think.textContent = "✻"; return; }
      spin = gsap.to({}, { duration: speed || 0.12, repeat: -1, onRepeat: () => { i = (i + 1) % GLYPHS.length; think.textContent = GLYPHS[i]; } });
    }

    function burst(n, colors, x, y) {
      for (let i = 0; i < n; i++) {
        const r = el("rect", { x: x - 2.5, y: y - 2.5, width: 5, height: 5, fill: colors[i % colors.length], "shape-rendering": "crispEdges" }, bits);
        gsap.fromTo(r, { x: 0, y: 0, opacity: 1, rotation: 0, svgOrigin: `${x} ${y}` },
          { x: gsap.utils.random(-80, 80), y: gsap.utils.random(-60, 8), rotation: gsap.utils.random(-180, 180), opacity: 0, duration: 1.2, ease: "expo.out", onComplete: () => r.remove() });
      }
    }

    function show(name) {
      for (const k in screens) gsap.to(screens[k], { opacity: k === name ? 1 : 0, duration: 0.25 });
      gsap.to(shot, { opacity: shotOn && (name === "ishchet" || name === "sobiraet") ? 1 : 0, duration: 0.3 });
    }

    function screenImg(src) {
      shotOn = !!src;
      if (src && shotImg.getAttribute("href") !== src) {
        shotImg.setAttribute("href", src);
        if (!reduce) gsap.fromTo(shot, { scale: 0.92, svgOrigin: "147 51" }, { scale: 1, duration: 0.4, ease: "back.out(2)" });
      }
      scanTw && scanTw.kill(); scanTw = null;
      if (src && !reduce) scanTw = gsap.fromTo(scan, { y: 0 }, { y: 39, duration: 1.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
      show(cur);
    }

    // Показать, что пришло новое: короткий кивок и взгляд на экран
    function nod() {
      if (reduce || cur === "gotovo" || cur === "zhdet") return;
      gsap.timeline().to(eyes, { y: -2, duration: 0.12 }).to(eyes, { y: 0, duration: 0.2 });
    }

    function reset() {
      tl && tl.kill();
      loops.splice(0).forEach((t) => t.kill());
      gsap.killTweensOf([all, armL, armR, eyes, legEls, bang, happy, page, lens, codeEls, caret, goBtn, cursor, check, dots]);
      gsap.set(happy, { opacity: 0 }); gsap.set(eyes, { opacity: 1 }); gsap.set(bang, { opacity: 0, y: 0 });
      gsap.set([caret, check], { opacity: 1 });
      gsap.to(all, { x: 0, y: 0, rotation: 0, scaleX: 1, scaleY: 1, duration: 0.3 });
      gsap.to([armL, armR], { rotation: 0, x: 0, y: 0, duration: 0.25 });
      gsap.to(eyes, { x: 0, y: 0, duration: 0.25 });
      gsap.to(legEls, { y: 0, duration: 0.2 });
    }

    // Правая рука тянется к клавиатуре и стучит
    function typing(fast) {
      gsap.to(armR, { x: 6, y: 10, rotation: 18, duration: 0.25 });
      loops.push(gsap.to(armR, { y: 13, duration: fast ? 0.09 : 0.16, yoyo: true, repeat: -1, ease: "steps(1)", delay: 0.25 }));
    }

    function set(state) {
      if (!alive || state === cur) return;
      cur = state;
      reset();
      show(state);
      if (reduce) { spinner(state === "ishchet" || state === "sobiraet"); if (state === "gotovo") { gsap.set(eyes, { opacity: 0 }); gsap.set(happy, { opacity: 1 }); } return; }
      tl = gsap.timeline({ repeat: -1 });
      if (state === "ishchet") {
        // смотрит в экран: страница листается, лупа ищет, глаза бегают по строкам
        spinner(true, 0.13);
        gsap.to(eyes, { x: 3, duration: 0.25 });
        typing(false);
        tl.fromTo(page, { y: 0 }, { y: -48, duration: 3.2, ease: "none" }, 0)
          .fromTo(lens, { x: 122, y: 44 }, { x: 170, y: 52, duration: 1.1, ease: "sine.inOut" }, 0)
          .to(lens, { x: 128, y: 64, duration: 1, ease: "sine.inOut" }, 1.1).to(lens, { x: 122, y: 44, duration: 1.1, ease: "sine.inOut" }, 2.1)
          .to(eyes, { y: 2, duration: 0.3 }, 0.4).to(eyes, { y: -1, duration: 0.3 }, 1.6).to(eyes, { y: 1, duration: 0.3 }, 2.6);
      }
      if (state === "sobiraet") {
        // печатает: строки кода растут, курсор бежит за строкой, из-под руки вылетают пиксели
        spinner(true, 0.09);
        gsap.to(eyes, { x: 3, y: 2, duration: 0.25 });
        typing(true);
        tl.set(codeEls, { scaleX: 0, transformOrigin: "0% 50%" }, 0);
        codeSpec.forEach(([x, w], i) => {
          tl.to(codeEls[i], { scaleX: 1, duration: 0.3, ease: "steps(6)" }, 0.1 + i * 0.32)
            .set(caret, { attr: { x: 116 + x + w + 1, y: 33.5 + i * 5 } }, 0.4 + i * 0.32);
        });
        tl.call(() => burst(3, [C.lime, C.vio, C.top], 100, 76), null, 0.6).call(() => burst(3, [C.lime, C.vio, C.top], 100, 76), null, 1.6).to({}, { duration: 0.6 });
        loops.push(gsap.to(caret, { opacity: 0, duration: 0.3, yoyo: true, repeat: -1, ease: "steps(1)" }));
      }
      if (state === "zhdet") {
        // показывает, где нажать: тянет руку к экрану с «Го» и стучит по нему, поглядывает то на экран, то на тебя
        gsap.set(bang, { opacity: 1 }); spinner(false);
        loops.push(gsap.to(bang, { opacity: 0.35, duration: 0.7, yoyo: true, repeat: -1, ease: "sine.inOut" }));
        gsap.to(armR, { x: 12, y: -9, rotation: -26, duration: 0.35, ease: "power2.out" });
        loops.push(gsap.to(armR, { x: 15, duration: 0.16, yoyo: true, repeat: -1, repeatDelay: 0.05, ease: "power1.inOut", delay: 0.4 }));
        loops.push(gsap.to(goBtn, { scale: 1.12, duration: 0.45, yoyo: true, repeat: -1, ease: "sine.inOut" }));
        loops.push(gsap.fromTo(cursor, { x: 170, y: 66 }, { x: 150, y: 52, duration: 0.9, repeat: -1, repeatDelay: 0.6, ease: "power2.out" }));
        tl.to(eyes, { x: 3, y: -1, duration: 0.25 }, 0).to(eyes, { x: 0, y: 1, duration: 0.25 }, 1.5).to({}, { duration: 1.5 });
      }
      if (state === "gotovo") {
        // радуется один раз: глаза дугами, руки вверх, прыжок с переворотом и конфетти; дальше спокойно покачивается
        spinner(false);
        gsap.set(eyes, { opacity: 0 }); gsap.set(happy, { opacity: 1 });
        gsap.to(armL, { y: -16, rotation: 30, duration: 0.25 }); gsap.to(armR, { y: -16, rotation: -30, duration: 0.25 });
        gsap.fromTo(check, { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(3)" });
        tl.repeat(0);
        tl.call(() => burst(18, [C.lime, C.vio, C.body, "#fff"], 54, 46))
          .to(all, { y: -24, duration: 0.32, ease: "power2.out" })
          .to(all, { rotation: 360, duration: 0.5, ease: "power1.inOut" }, 0.05)
          .to(all, { y: 0, duration: 0.28, ease: "bounce.out" }).set(all, { rotation: 0 })
          .call(() => loops.push(gsap.to(all, { rotation: 4, duration: 0.9, yoyo: true, repeat: -1, ease: "sine.inOut", startAt: { rotation: -4 } })));
      }
      if (state === "spit") {
        // ждёт, когда человек напишет: смотрит то в экран, то на тебя, на экране «печатает…»
        spinner(false);
        dots.forEach((d, i) => loops.push(gsap.to(d, { y: -3, duration: 0.3, yoyo: true, repeat: -1, ease: "sine.inOut", delay: i * 0.15 })));
        tl.to(eyes, { x: 3, duration: 0.25 }, 0.8).to(eyes, { x: 0, duration: 0.25 }, 2.4).to({}, { duration: 1.2 });
      }
    }

    // Идёт по интерфейсу: ноги переступают, тело покачивается, пока его везут к новому месту
    function walk(sec) {
      if (reduce) return;
      const t = gsap.timeline();
      t.to([legEls[0], legEls[2]], { y: -4, duration: 0.12, yoyo: true, repeat: Math.max(1, Math.round(sec / 0.24)) * 2 - 1, ease: "steps(1)" }, 0)
        .to([legEls[1], legEls[3]], { y: -4, duration: 0.12, yoyo: true, repeat: Math.max(1, Math.round(sec / 0.24)) * 2 - 1, ease: "steps(1)", delay: 0.12 }, 0)
        .to(all, { rotation: 3, duration: sec / 4, yoyo: true, repeat: 3, ease: "sine.inOut" }, 0)
        .set(all, { rotation: 0 });
    }

    // Записка с находкой вылетает из ноутбука: точка экрана в координатах страницы
    function screenPoint() {
      const r = svg.getBoundingClientRect();
      return { x: r.left + (147 / 200) * r.width, y: r.top + (51 / 112) * r.height };
    }

    function prop(name, n) {
      propLoops.splice(0).forEach((t) => t.kill());
      for (const k in props) gsap.to(props[k], { opacity: k === name ? 1 : 0, duration: 0.25 });
      if (!name || reduce) return;
      const L = (t) => propLoops.push(t);
      if (name === "lupa") {
        // водит лупой по их сайту: рука с лупой ходит вверх-вниз и вбок
        gsap.set(lupaG, { x: 0, y: 0 });
        L(gsap.timeline({ repeat: -1 }).to(lupaG, { x: 6, y: -10, duration: 0.7, ease: "sine.inOut" }).to(lupaG, { x: -2, y: 4, duration: 0.8, ease: "sine.inOut" }).to(lupaG, { x: 0, y: 0, duration: 0.5 }));
        L(gsap.to(armL, { y: -8, rotation: 20, duration: 0.3 }));
      }
      if (name === "cars") {
        // машинки выпрыгивают из экрана, счётчик растёт до числа машин
        const total = n || 162, cnt = { v: 0 };
        L(gsap.to(cnt, { v: total, duration: 3.2, ease: "power1.out", onUpdate: () => (count.textContent = Math.round(cnt.v)), repeat: -1, repeatDelay: 1.2 }));
        carEls.forEach((c, i) => L(gsap.fromTo(c, { x: 0, y: 0, opacity: 1 }, { keyframes: [{ x: -14 - i * 18, y: -26, duration: 0.45, ease: "power2.out" }, { y: -8, duration: 0.35, ease: "bounce.out" }, { opacity: 0, duration: 0.3 }], repeat: -1, repeatDelay: 0.6, delay: i * 0.5 })));
      }
      if (name === "calc") {
        // считает: знаки вылетают из калькулятора по очереди
        L(gsap.to(armL, { y: -4, rotation: 10, duration: 0.3 }));
        signs.forEach((t, i) => L(gsap.fromTo(t, { y: 0, x: 0, opacity: 1 }, { y: -26, x: (i - 1.5) * 8, opacity: 0, duration: 1.1, ease: "power1.out", repeat: -1, repeatDelay: 1.1, delay: i * 0.55 })));
      }
      if (name === "compare") {
        // сравнивает кадр шаблона с машиной клиента: галочка загорается
        L(gsap.fromTo(cmpOk, { scale: 0, svgOrigin: "52 11" }, { scale: 1, duration: 0.45, ease: "back.out(3)", repeat: -1, repeatDelay: 1.6, yoyo: true }));
      }
      if (name === "blocks") {
        // складывает сайт: блоки падают в стопку один за другим
        L(gsap.timeline({ repeat: -1, repeatDelay: 0.5 })
          .set(blockEls, { y: -40, opacity: 0 })
          .to(blockEls, { y: 0, opacity: 1, duration: 0.45, ease: "bounce.out", stagger: 0.45 })
          .to(blockEls, { opacity: 0, duration: 0.3, delay: 0.8 }));
      }
      if (name === "plane") {
        // отправляет заявку: самолётик вылетает из ноутбука вверх и вправо
        L(gsap.fromTo(planeG, { x: 140, y: 40, opacity: 1, rotation: 0, svgOrigin: "10 7" }, { x: 210, y: -20, rotation: -15, opacity: 0, duration: 1.4, ease: "power1.in", repeat: -1, repeatDelay: 0.5 }));
      }
      if (name === "checks") {
        // проверяет на телефоне: галочки загораются по очереди
        L(gsap.to(armL, { y: -6, rotation: 14, duration: 0.3 }));
        L(gsap.timeline({ repeat: -1, repeatDelay: 0.6 }).set(ticks, { opacity: 0, scale: 0.4, svgOrigin: "147 14" })
          .to(ticks, { opacity: 1, scale: 1, duration: 0.3, ease: "back.out(3)", stagger: 0.5 }).to(ticks, { opacity: 0, duration: 0.3, delay: 0.8 }));
      }
    }

    return {
      set,
      prop,
      screen: screenImg,
      nod,
      walk,
      screenPoint,
      destroy() {
        alive = false; tl && tl.kill(); spin && spin.kill(); scanTw && scanTw.kill(); propLoops.forEach((t) => t.kill()); base.forEach((t) => t.kill()); loops.forEach((t) => t.kill());
        gsap.killTweensOf([all, armL, armR, eyes, legEls, bang, think, page, lens, codeEls, caret, goBtn, cursor, check, dots]);
        svg.remove();
      },
    };
  }

  root.mountKlodik = mountKlodik;
})(typeof window !== "undefined" ? window : globalThis);
