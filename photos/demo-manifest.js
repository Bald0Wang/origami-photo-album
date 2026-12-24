// Built-in illustrated SVG demo cards (zero personal photos, works offline & on GitHub Pages)
(() => {
  const svgUri = (w, h, inner) =>
    "data:image/svg+xml;charset=utf-8," +
    encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}">${inner}</svg>`
    );

  const DEMO_ART = [
    {
      w: 720, h: 960, ch: "ch1", cap: "初雪落满松林",
      art: `<rect width="720" height="960" fill="#a8c3c8"/><circle cx="560" cy="190" r="68" fill="#fae29b"/>
        <path d="M0 640 Q210 560 420 620 Q580 570 720 630 V960 H0Z" fill="#eef4ef"/>
        <path d="M0 730 Q260 680 510 725 Q630 695 720 735 V960 H0Z" fill="#faf7ef"/>
        <g fill="#2f5e4b" stroke="#244e3d" stroke-width="6" stroke-linejoin="round">
          <polygon points="180,340 280,680 80,680"/><polygon points="340,420 425,700 255,700"/>
          <polygon points="560,390 650,700 470,700"/>
        </g>
        <g fill="#fffdf8" opacity=".88"><circle cx="140" cy="180" r="9"/><circle cx="290" cy="240" r="7"/><circle cx="430" cy="150" r="10"/><circle cx="620" cy="310" r="8"/><circle cx="220" cy="340" r="6"/></g>`
    },
    {
      w: 960, h: 720, ch: "ch1", cap: "山谷亮灯的木屋",
      art: `<rect width="960" height="720" fill="#8eb0b8"/><circle cx="180" cy="140" r="56" fill="#fbe5a2"/>
        <path d="M0 470 Q280 390 540 460 Q780 390 960 450 V720 H0Z" fill="#dce7e2"/>
        <path d="M0 545 Q340 500 660 545 Q840 520 960 550 V720 H0Z" fill="#faf7ef"/>
        <rect x="330" y="360" width="300" height="190" fill="#f7eedb" stroke="#244e3d" stroke-width="8"/>
        <polygon points="295,365 480,235 665,365" fill="#d45f50" stroke="#244e3d" stroke-width="8" stroke-linejoin="round"/>
        <rect x="380" y="420" width="76" height="74" rx="6" fill="#f6cc68" stroke="#244e3d" stroke-width="6"/>
        <rect x="504" y="420" width="76" height="74" rx="6" fill="#f6cc68" stroke="#244e3d" stroke-width="6"/>
        <path d="M452 550 V460 Q480 432 508 460 V550Z" fill="#2f5e4b" stroke="#244e3d" stroke-width="6"/>`
    },
    {
      w: 720, h: 960, ch: "ch1", cap: "窗边一盏暖黄台灯",
      art: `<rect width="720" height="960" fill="#f5ecda"/>
        <rect x="130" y="120" width="460" height="460" rx="16" fill="#7aa0aa" stroke="#244e3d" stroke-width="10"/>
        <line x1="360" y1="120" x2="360" y2="580" stroke="#244e3d" stroke-width="10"/>
        <line x1="130" y1="350" x2="590" y2="350" stroke="#244e3d" stroke-width="10"/>
        <circle cx="480" cy="220" r="42" fill="#fae29b"/>
        <rect x="90" y="640" width="540" height="32" rx="10" fill="#cfa980" stroke="#244e3d" stroke-width="8"/>
        <polygon points="240,640 310,490 410,490 480,640" fill="#eab84d" opacity=".25"/>
        <path d="M310 490 H410 L438 565 H282Z" fill="#f4c75c" stroke="#244e3d" stroke-width="8" stroke-linejoin="round"/>
        <rect x="348" y="565" width="24" height="75" fill="#2f5e4b" stroke="#244e3d" stroke-width="7"/>`
    },
    {
      w: 840, h: 840, ch: "ch1", cap: "圣诞花环与冬青果",
      art: `<rect width="840" height="840" fill="#f8f2e4"/>
        <circle cx="420" cy="400" r="215" fill="none" stroke="#2f5e4b" stroke-width="64"/>
        <circle cx="420" cy="400" r="215" fill="none" stroke="#3f735d" stroke-width="26" stroke-dasharray="28 18"/>
        <g fill="#d45f50" stroke="#244e3d" stroke-width="5">
          <circle cx="420" cy="185" r="18"/><circle cx="605" cy="310" r="16"/><circle cx="570" cy="545" r="18"/>
          <circle cx="270" cy="545" r="16"/><circle cx="235" cy="310" r="18"/>
        </g>
        <g fill="#eab84d" stroke="#244e3d" stroke-width="4">
          <circle cx="525" cy="215" r="13"/><circle cx="628" cy="435" r="13"/><circle cx="315" cy="215" r="13"/><circle cx="212" cy="435" r="13"/>
        </g>
        <path d="M350 615 Q420 570 490 615 L465 710 L420 650 L375 710Z" fill="#d45f50" stroke="#244e3d" stroke-width="8" stroke-linejoin="round"/>`
    },
    {
      w: 960, h: 720, ch: "ch2", cap: "午后热可可与姜饼",
      art: `<rect width="960" height="720" fill="#f4ead6"/>
        <rect x="0" y="485" width="960" height="235" fill="#d8b58b" stroke="#244e3d" stroke-width="8"/>
        <ellipse cx="380" cy="540" rx="160" ry="38" fill="#fbf7ee" stroke="#244e3d" stroke-width="7"/>
        <path d="M275 340 H485 V485 Q485 535 380 535 Q275 535 275 485Z" fill="#d45f50" stroke="#244e3d" stroke-width="8"/>
        <path d="M485 375 C555 375 555 468 485 468" fill="none" stroke="#244e3d" stroke-width="14"/>
        <path d="M335 290 Q315 245 345 205 M395 280 Q415 230 385 185 M445 295 Q465 250 438 215" fill="none" stroke="#7c9c8d" stroke-width="8" stroke-linecap="round"/>
        <circle cx="690" cy="495" r="76" fill="#c98e5b" stroke="#244e3d" stroke-width="8"/>
        <circle cx="665" cy="480" r="10" fill="#244e3d"/><circle cx="715" cy="480" r="10" fill="#244e3d"/>
        <path d="M665 520 Q690 542 715 520" fill="none" stroke="#fbf7ee" stroke-width="8" stroke-linecap="round"/>`
    },
    {
      w: 720, h: 960, ch: "ch2", cap: "壁炉前打盹的橘猫",
      art: `<rect width="720" height="960" fill="#efe3cd"/>
        <rect x="110" y="130" width="500" height="440" rx="14" fill="#fbf7ee" stroke="#244e3d" stroke-width="10"/>
        <path d="M210 570 V340 Q360 220 510 340 V570Z" fill="#32403a" stroke="#244e3d" stroke-width="8"/>
        <path d="M360 355 C420 425 430 510 360 555 C290 510 300 425 360 355Z" fill="#e57350"/>
        <path d="M360 415 C395 460 398 515 360 545 C322 515 325 460 360 415Z" fill="#f7cc64"/>
        <ellipse cx="360" cy="760" rx="230" ry="95" fill="#3a6d57" stroke="#244e3d" stroke-width="8"/>
        <ellipse cx="360" cy="735" rx="125" ry="68" fill="#e69a5c" stroke="#244e3d" stroke-width="8"/>
        <circle cx="275" cy="710" r="54" fill="#e69a5c" stroke="#244e3d" stroke-width="8"/>
        <polygon points="236,675 248,625 278,662" fill="#e69a5c" stroke="#244e3d" stroke-width="7"/>
        <polygon points="282,660 306,622 320,672" fill="#e69a5c" stroke="#244e3d" stroke-width="7"/>`
    },
    {
      w: 720, h: 960, ch: "ch2", cap: "叠得高高的精装相册",
      art: `<rect width="720" height="960" fill="#f7f1e3"/>
        <rect x="90" y="720" width="540" height="46" rx="10" fill="#cda67d" stroke="#244e3d" stroke-width="8"/>
        <rect x="155" y="610" width="410" height="110" rx="14" fill="#2f5e4b" stroke="#244e3d" stroke-width="8"/>
        <rect x="195" y="505" width="350" height="105" rx="14" fill="#d45f50" stroke="#244e3d" stroke-width="8"/>
        <rect x="220" y="405" width="300" height="100" rx="14" fill="#eab84d" stroke="#244e3d" stroke-width="8"/>
        <rect x="275" y="255" width="170" height="145" rx="16" fill="#fbf7ee" stroke="#244e3d" stroke-width="8"/>
        <circle cx="360" cy="328" r="44" fill="#8eb0b8" stroke="#244e3d" stroke-width="8"/>
        <circle cx="360" cy="328" r="18" fill="#244e3d"/>`
    },
    {
      w: 960, h: 720, ch: "ch2", cap: "阳台的冬日小盆栽",
      art: `<rect width="960" height="720" fill="#f8f4ea"/>
        <circle cx="720" cy="180" r="110" fill="#fae29b" opacity=".55"/>
        <rect x="0" y="510" width="960" height="210" fill="#ebe0cb" stroke="#244e3d" stroke-width="8"/>
        <path d="M360 380 H600 L565 565 H395Z" fill="#d4725a" stroke="#244e3d" stroke-width="8" stroke-linejoin="round"/>
        <rect x="340" y="345" width="280" height="44" rx="10" fill="#df826a" stroke="#244e3d" stroke-width="8"/>
        <path d="M480 345 C470 220 355 180 315 245 C365 290 430 300 480 345Z" fill="#3c735c" stroke="#244e3d" stroke-width="7"/>
        <path d="M480 345 C490 205 615 170 650 238 C595 288 530 300 480 345Z" fill="#2f5e4b" stroke="#244e3d" stroke-width="7"/>
        <path d="M480 345 C445 200 475 110 515 115 C540 165 515 260 480 345Z" fill="#4f896f" stroke="#244e3d" stroke-width="7"/>`
    },
    {
      w: 960, h: 720, ch: "ch3", cap: "海风与条纹灯塔",
      art: `<rect width="960" height="720" fill="#d7eaec"/>
        <circle cx="240" cy="185" r="72" fill="#f8d882"/>
        <rect x="0" y="475" width="960" height="245" fill="#639fb0"/>
        <path d="M0 545 Q120 515 240 545 T480 545 T720 545 T960 545 V720 H0Z" fill="#4a8799"/>
        <path d="M560 520 Q690 420 840 485 L960 520 V720 H520Z" fill="#efe2c6" stroke="#244e3d" stroke-width="8"/>
        <polygon points="650,470 680,190 740,190 770,470" fill="#fbf7ee" stroke="#244e3d" stroke-width="8"/>
        <polygon points="668,310 752,310 758,365 662,365" fill="#d45f50"/>
        <polygon points="676,220 744,220 748,265 672,265" fill="#d45f50"/>
        <polygon points="662,190 710,130 758,190" fill="#2f5e4b" stroke="#244e3d" stroke-width="8"/>`
    },
    {
      w: 720, h: 960, ch: "ch3", cap: "穿越云海的热气球",
      art: `<rect width="720" height="960" fill="#c7dfe3"/>
        <g fill="#fffdf8" opacity=".9">
          <ellipse cx="170" cy="240" rx="110" ry="44"/><ellipse cx="560" cy="310" rx="125" ry="48"/>
          <ellipse cx="220" cy="760" rx="170" ry="58"/><ellipse cx="530" cy="800" rx="190" ry="62"/>
        </g>
        <path d="M360 150 C520 150 565 320 495 455 C450 535 420 585 415 620 H305 C300 585 270 535 225 455 C155 320 200 150 360 150Z" fill="#e06f5c" stroke="#244e3d" stroke-width="8"/>
        <path d="M360 150 C435 150 455 320 415 620 H305 C265 320 285 150 360 150Z" fill="#f6d57a" stroke="#244e3d" stroke-width="7"/>
        <rect x="315" y="665" width="90" height="72" rx="10" fill="#cfa980" stroke="#244e3d" stroke-width="8"/>
        <line x1="325" y1="620" x2="330" y2="665" stroke="#244e3d" stroke-width="6"/>
        <line x1="395" y1="620" x2="390" y2="665" stroke="#244e3d" stroke-width="6"/>`
    },
    {
      w: 960, h: 720, ch: "ch3", cap: "樱花季的铁道漫步",
      art: `<rect width="960" height="720" fill="#fdeee9"/>
        <path d="M0 490 Q320 430 640 480 Q820 450 960 485 V720 H0Z" fill="#d9e5d6"/>
        <polygon points="360,720 455,465 505,465 600,720" fill="#e8ddc8" stroke="#244e3d" stroke-width="6"/>
        <circle cx="200" cy="240" r="140" fill="#f3a8b8" opacity=".88"/><circle cx="770" cy="220" r="155" fill="#f6b9c6" opacity=".88"/>
        <path d="M170 540 L205 260 M795 540 L765 240" stroke="#5d484f" stroke-width="24" stroke-linecap="round"/>
        <g fill="#f08ea3"><circle cx="380" cy="250" r="10"/><circle cx="510" cy="190" r="9"/><circle cx="445" cy="340" r="8"/><circle cx="590" cy="310" r="10"/></g>`
    },
    {
      w: 720, h: 960, ch: "ch3", cap: "山顶露营的满天星河",
      art: `<rect width="720" height="960" fill="#233b44"/>
        <g fill="#fae29b"><circle cx="130" cy="150" r="5"/><circle cx="260" cy="220" r="4"/><circle cx="440" cy="130" r="6"/><circle cx="585" cy="240" r="5"/><circle cx="350" cy="300" r="4"/><circle cx="620" cy="145" r="4"/></g>
        <path d="M510 110 A55 55 0 1 0 565 180 A42 42 0 1 1 510 110Z" fill="#fae29b"/>
        <polygon points="0,720 220,420 440,720" fill="#2f5259"/><polygon points="280,720 530,380 720,720" fill="#26454c"/>
        <rect x="0" y="700" width="720" height="260" fill="#1e3633"/>
        <polygon points="180,785 360,545 540,785" fill="#e59d52" stroke="#182a27" stroke-width="8" stroke-linejoin="round"/>
        <polygon points="300,785 360,640 420,785" fill="#fbe095"/>`
    },
    {
      w: 720, h: 960, ch: "ch4", cap: "复古胶片机与底片",
      art: `<rect width="720" height="960" fill="#f2e8d5"/>
        <rect x="110" y="320" width="500" height="330" rx="34" fill="#3a4a44" stroke="#244e3d" stroke-width="10"/>
        <rect x="110" y="320" width="500" height="95" rx="28" fill="#e7dec9" stroke="#244e3d" stroke-width="10"/>
        <rect x="175" y="275" width="95" height="45" rx="10" fill="#d45f50" stroke="#244e3d" stroke-width="8"/>
        <circle cx="385" cy="495" r="118" fill="#efe6d4" stroke="#244e3d" stroke-width="10"/>
        <circle cx="385" cy="495" r="78" fill="#2a464f" stroke="#244e3d" stroke-width="8"/>
        <circle cx="358" cy="468" r="22" fill="#8eb0b8" opacity=".65"/>
        <rect x="155" y="455" width="58" height="42" rx="8" fill="#eab84d" stroke="#244e3d" stroke-width="6"/>`
    },
    {
      w: 960, h: 720, ch: "ch4", cap: "写给未来的手绘明信片",
      art: `<rect width="960" height="720" fill="#f5ede0"/>
        <rect x="115" y="115" width="730" height="490" rx="12" fill="#fffdf8" stroke="#244e3d" stroke-width="9"/>
        <line x1="485" y1="165" x2="485" y2="555" stroke="#244e3d" stroke-width="5" stroke-dasharray="10 10"/>
        <rect x="695" y="160" width="102" height="122" rx="6" fill="#d45f50" stroke="#244e3d" stroke-width="6"/>
        <circle cx="746" cy="221" r="28" fill="#f8dc8c"/>
        <g stroke="#4c7262" stroke-width="8" stroke-linecap="round" opacity=".55">
          <line x1="535" y1="360" x2="795" y2="360"/><line x1="535" y1="425" x2="770" y2="425"/><line x1="535" y1="490" x2="725" y2="490"/>
        </g>
        <path d="M180 430 L275 270 L370 430Z" fill="#3b6e58" stroke="#244e3d" stroke-width="7"/>
        <circle cx="365" cy="235" r="36" fill="#eab84d"/>`
    },
    {
      w: 840, h: 840, ch: "ch4", cap: "玻璃花房里的满屋阳光",
      art: `<rect width="840" height="840" fill="#f7f3e8"/>
        <path d="M130 700 V340 Q420 110 710 340 V700Z" fill="#e5f0ec" stroke="#244e3d" stroke-width="10"/>
        <line x1="420" y1="190" x2="420" y2="700" stroke="#244e3d" stroke-width="6"/>
        <line x1="130" y1="440" x2="710" y2="440" stroke="#244e3d" stroke-width="6"/>
        <circle cx="290" cy="590" r="82" fill="#4f866d" stroke="#244e3d" stroke-width="7"/>
        <circle cx="535" cy="565" r="96" fill="#2f5e4b" stroke="#244e3d" stroke-width="7"/>
        <circle cx="420" cy="615" r="70" fill="#89ad97" stroke="#244e3d" stroke-width="7"/>
        <circle cx="575" cy="505" r="22" fill="#e27d96"/><circle cx="255" cy="545" r="20" fill="#eab84d"/>`
    },
    {
      w: 960, h: 720, ch: "ch4", cap: "落日余晖里的双人剪影",
      art: `<rect width="960" height="720" fill="#f4b78a"/>
        <rect x="0" y="0" width="960" height="360" fill="#e88d72" opacity=".6"/>
        <circle cx="480" cy="405" r="145" fill="#fde39b"/>
        <path d="M0 475 Q260 440 520 475 Q760 440 960 475 V720 H0Z" fill="#3a5256"/>
        <circle cx="415" cy="445" r="34" fill="#24373a"/><path d="M365 595 Q415 480 465 595Z" fill="#24373a"/>
        <circle cx="535" cy="460" r="30" fill="#24373a"/><path d="M490 595 Q535 492 580 595Z" fill="#24373a"/>`
    }
  ];

  const CHAPTERS = [
    { id: "ch1", index: 1, name: "初雪序章", sub: "冬日微光 · 温暖启程" },
    { id: "ch2", index: 2, name: "暖屋日常", sub: "热茶炉火 · 闪光片段" },
    { id: "ch3", index: 3, name: "旅途风景", sub: "山海晴空 · 沿途记事" },
    { id: "ch4", index: 4, name: "珍藏瞬间", sub: "手绘留念 · 时光画廊" }
  ];

  const chMap = Object.fromEntries(CHAPTERS.map((c) => [c.id, c.name]));

  window.ALBUM_DEMO_META = {
    title: "时光立体书",
    subtitle: "珍藏每一帧温暖时光 · 示例插画相册",
    coverTop: "my memory",
    coverMain: "album",
    theme: "warm-winter",
    isDemo: true,
    count: DEMO_ART.length
  };

  window.ALBUM_DEMO_CHAPTERS = CHAPTERS;

  window.ALBUM_DEMO_PHOTOS = DEMO_ART.map((d, idx) => {
    const uri = svgUri(d.w, d.h, d.art);
    const ratio = d.w / d.h;
    const orient = ratio < 0.88 ? "portrait" : (ratio > 1.14 ? "landscape" : "square");
    const num = idx + 1;
    const pad = String(num).padStart(2, "0");
    return {
      id: `demo-${pad}`,
      index: num,
      chapterId: d.ch,
      chapterName: chMap[d.ch] || "示例",
      caption: d.cap,
      full: uri,
      thumb: uri,
      width: d.w,
      height: d.h,
      orient,
      isGif: false,
      sourceName: `demo-illustration-${pad}.svg`
    };
  });
})();
