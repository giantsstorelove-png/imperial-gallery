// 各章の内容。写真が1枚もない章は自動的に表示されません。
// ひとつの章を場面ごとに分けるときは、slug の代わりに groups を書きます。
const CHAPTERS_2027 = [
  {
    id: "2027-01-new-year", no: "01", en: "New Year Celebration",
    title: "新年祝賀の儀",
    text: "新しき年の、晴れやかな朝に。<br>新年祝賀の儀に臨まれる秋篠宮皇嗣同妃両殿下、佳子内親王殿下、悠仁親王殿下。冬の陽ざしにきらめくティアラと、気品あふれる装い。そして沿道に向けられる温かな笑顔が、新しい年の訪れを華やかに彩りました。",
    groups: [
      { slug: "2027-01-main-gate", title: "新年祝賀の儀へ【正門】" },
      { slug: "2027-01-hanzomon", title: "半蔵門にてお見送り" }
    ]
  },
  {
    slug: "2027-02-aiko-greeting", no: "02", en: "New Year's Greeting",
    title: "上皇上皇后両陛下へ<br>新年のご挨拶<br>【愛子内親王殿下】",
    text: "まばゆい笑顔とともに、新しい年へ。<br>上皇上皇后両陛下へ新年のご挨拶に向かわれる愛子内親王殿下。輝くティアラと純白の装いに、やわらかな光が差し込みます。車窓から手を振ってくださるその笑顔に、新春の喜びがあふれていました。"
  },
  {
    slug: "2027-03-general-audience", no: "03", en: "New Year General Audience",
    title: "新年一般参賀に臨まれる<br>秋篠宮ご一家",
    text: "新春の喜びを、人々とともに。<br>新年一般参賀に臨まれる秋篠宮皇嗣同妃両殿下、佳子内親王殿下、悠仁親王殿下。澄んだ冬の光のなか、車窓から向けられる穏やかなまなざしと晴れやかな笑顔に、国民とともに新しい年を祝われる温かなお心が感じられます。"
  }
];

const CHAPTERS_2026 = [
  {
    slug: "02-tokyo-station", no: "02", en: "Tokyo Station",
    title: "東京駅での天皇陛下",
    text: "赤煉瓦の駅舎に、穏やかな微笑み。<br>集まった人々ひとりひとりへ、陛下はやさしく手を振ってくださいました。その飾らないお姿に、国民に寄り添い続ける天皇のあり方が静かに映し出されています。"
  },
  {
    slug: "03-masako", no: "03", en: "Empress Masako",
    title: "雅子さま",
    text: "凛として、<ruby>嫋<rt>たお</rt></ruby>やかに。<br>世界を見つめてこられた深いまなざしと、包み込むような温かな笑顔。皇后陛下のお姿は、いつも人々の心をやわらかく照らしています。"
  },
  {
    slug: "04-garden-party", no: "04", en: "Garden Party",
    title: "園遊会に参加される雅子さま、愛子さま",
    text: "華やかなお着物に、こぼれるような笑顔。<br>母と娘、お二人が交わす温かな空気が、窓越しにも伝わってきます。受け継がれていく気品と優しさが、晴れやかな一日を彩りました。"
  },
  {
    slug: "05-kannamesai", no: "05", en: "Kannamesai",
    title: "神嘗祭のため皇居に入られる皇族の皆様",
    text: "その年に実った初穂を神々に捧げ、感謝を伝える古来の祭儀、神嘗祭。<br>祈りの日に皇居へと向かわれる皆様は、沿道の人々にも変わらぬ笑顔で応えてくださいました。"
  },
  {
    slug: "06-aomori-kokuspo", no: "06", en: "Aomori Kokuspo",
    title: "第80回国民スポーツ大会<br>（青の煌めきあおもり国スポ）",
    text: "大会の名にふさわしい、鮮やかな青のお召し物。<br>北の大地に集ったアスリートと人々へ、まっすぐな笑顔とエールが届けられました。その明るさは、会場を包む何よりの励ましとなりました。"
  },
  {
    slug: "07-hiroshima", no: "07", en: "Hiroshima",
    title: "悠仁親王殿下<br>【広島奉迎・平和記念公園】",
    text: "祈りの地、広島。<br>若き親王殿下は静かな面持ちで平和記念公園を歩まれました。平和を願う心は、こうして次の世代へと確かに受け継がれていきます。"
  },
  {
    slug: "08-osaka", no: "08", en: "Osaka",
    title: "大阪行幸啓<br>（11月14日〜15日）",
    text: "天皇皇后両陛下、大阪へ。<br>車窓から向けられる穏やかな笑顔に、沿道は温かな歓声に包まれました。並んで手を振られるお二人のお姿には、寄り添い合う深い絆と、人々を思うお心が映し出されています。"
  },
  {
    slug: "09-singapore", no: "09", en: "Singapore",
    title: "愛子内親王殿下<br>【シンガポールご出発】",
    text: "笑顔とともに、海の向こうへ。<br>ご出発の朝、車窓からこぼれる晴れやかな笑顔。国と国とを温かくつなぐ架け橋となられるそのお姿に、新しい時代の皇室の輝きが感じられます。"
  },
  {
    slug: "10-youth-speech", no: "10", en: "Youth Speech",
    title: "佳子内親王殿下<br>「第48回少年の主張全国大会〜わたしの主張2026〜」",
    text: "次代を担う若者たちへ、温かなまなざしを。<br>少年少女が自らの思いを言葉にする「少年の主張全国大会」へ。車窓から向けられる柔らかな笑顔には、若い世代を見守り、励ますお心が表れています。"
  },
  {
    slug: "11-aiko-birthday", no: "11", en: "Birthday",
    title: "愛子内親王殿下のお誕生日<br>【上皇上皇后両陛下へのご挨拶】",
    text: "お誕生日の日、満面の笑みで。<br>上皇上皇后両陛下へのご挨拶に向かわれる愛子さま。陽だまりのような明るいお召し物と、こぼれるような笑顔に、世代を越えて受け継がれていくご家族の温もりが感じられます。"
  },
  {
    slug: "12-musashino", no: "12", en: "Musashino",
    title: "シンガポールご報告のため、武蔵野陵ご参拝<br>【皇居に戻られるシーン・半蔵門】",
    text: "旅を終え、感謝の祈りを。<br>シンガポールご訪問を終えられ、ご報告のため武蔵野陵を参拝された愛子さま。半蔵門から皇居へ戻られる車窓には、大切なお務めを果たされた安堵と、変わらぬ穏やかな笑顔がありました。"
  },
  {
    slug: "13-empress-birthday-akishino", no: "13", en: "Empress's Birthday",
    title: "皇后陛下のお誕生日<br>【祝賀行事に向かわれる秋篠宮皇嗣同妃両殿下・佳子内親王殿下】",
    text: "皇后陛下のお誕生日をお祝いして。<br>祝賀行事へ向かわれる秋篠宮皇嗣同妃両殿下と佳子内親王殿下。鮮やかな青のお召し物に映える佳子さまの晴れやかな笑顔から、皇后陛下を心からお祝いする温かな思いが伝わってきます。"
  },
  {
    slug: "14-empress-birthday", no: "14", en: "To Sento Imperial Palace",
    title: "皇后陛下のお誕生日<br>【仙洞御所に向かわれる皇后陛下】",
    text: "お誕生日の日、上皇上皇后両陛下のもとへ。<br>仙洞御所へ向かわれる皇后陛下。やわらかな藤色のお召し物と穏やかな笑顔に、ご家族を大切にされるお心と、国民に寄り添い続けるお姿が重なります。"
  },
  {
    slug: "15-mikagura", no: "15", en: "Mikagura",
    title: "賢所御神楽の儀<br>【皇居に入られる佳子内親王殿下】",
    text: "祈りの夜を前に。<br>賢所御神楽の儀に参列されるため、皇居へ入られる佳子内親王殿下。白のお召し物に、厳かな儀式に臨まれる凛とした気品が漂います。",
    note: {
      title: "賢所御神楽の儀とは",
      body: "宮中三殿のひとつで、皇祖・天照大御神をおまつりする<ruby>賢所<rt>かしこどころ</rt></ruby>で、毎年12月中旬に行われる宮中祭祀です。夕刻から夜更けにかけて、<ruby>庭燎<rt>にわび</rt></ruby>（かがり火）が焚かれるなか、宮内庁式部職楽部の楽師が古来の<ruby>御神楽<rt>みかぐら</rt></ruby>を奏で、神様のみ心をお慰めします。天皇陛下が拝礼され、皇族の皆様も参列されます。<br>その起源は平安時代中期にさかのぼり、千年もの長きにわたって大切に受け継がれてきました。神楽の始まりは、天岩戸にお隠れになった天照大御神をお迎えするため、神々が歌い舞ったという神話にあるともいわれています。"
    }
  },
  {
    slug: "16-emperor-emeritus-birthday", no: "16", en: "Emperor Emeritus's Birthday",
    title: "上皇陛下のお誕生日<br>【仙洞御所を訪れられる天皇皇后両陛下・愛子内親王殿下】",
    text: "ご家族そろって、お祝いの日に。<br>上皇陛下のお誕生日をお祝いするため、仙洞御所を訪れられた天皇皇后両陛下と愛子内親王殿下。やさしい若草色のお召し物で、何度も手を振ってくださる愛子さまの笑顔に、世代を超えて受け継がれる皇室の温かな絆が感じられます。"
  },
  {
    slug: "17-taisho-centennial", no: "17", en: "Centennial Memorial Rite",
    title: "大正天皇百年式年祭<br>【参列される秋篠宮ご一家】",
    text: "百年の時を超えて、祈りをつなぐ。<br>大正天皇の崩御から百年の節目に行われた式年祭。雨の降るなか、参列される秋篠宮皇嗣同妃両殿下、佳子内親王殿下、悠仁親王殿下の静かな眼差しに、歴代の天皇を敬い、祈りを受け継いでいかれる皇室の歩みが重なります。"
  },
  {
    slug: "18-kako-birthday", no: "18", en: "Princess Kako's Birthday",
    title: "佳子内親王殿下のお誕生日",
    text: "晴れの日に、澄みわたる青をまとって。<br>お誕生日を迎えられた佳子内親王殿下。鮮やかな青のお召し物と髪飾りに、冬のやわらかな光が差し込みます。車窓から手を振ってくださる明るい笑顔が、沿道をあたたかく包みました。"
  },
  {
    slug: "19-oharae", no: "19", en: "Oharae",
    title: "大祓の儀<br>【皇族代表・佳子内親王殿下】",
    text: "一年を清め、新しい年へ。<br>皇族を代表して大祓の儀に臨まれる佳子内親王殿下。清らかな白のお召し物に、大切なお務めへ向かわれる凛とした美しさと、沿道に向けられる優しい微笑みが重なります。",
    note: {
      title: "大祓の儀とは",
      body: "<ruby>大祓<rt>おおはらえ</rt></ruby>は、知らず知らずのうちに積もった罪や<ruby>穢<rt>けが</rt></ruby>れを祓い清める、古くから伝わる神事です。宮中では毎年6月と12月の末に、皇居の<ruby>神嘉殿<rt>しんかでん</rt></ruby>の前庭で行われ、皇室の方々と国民のためにお祓いが行われます。儀式には、皇族の代表の方が参列されます。<br>12月の大祓は、一年の穢れを祓い、清らかな心で新しい年を迎えるための、締めくくりの祈りです。"
    }
  }
];

// TOP画像。上から順に切り替わります。
// pos / posSp：PC・スマホで写真のどこを中心に見せるか、zoom / zoomSp：拡大率
// fileSp：スマホだけ別の写真にするとき、side：PCで左側に寄せて見せる（正方形に近い写真用）、downSp：スマホで写真を下げる量（上のリンクとティアラの重なりを避ける）、lift：PCで写真を上げる量。お顔と文字の重なりを避ける
const HERO_2027 = [
  { file: "2027-top/01.jpg", alt: "車窓から手を振られる悠仁さま", pos: "67% 59%", posSp: "45% 30%", zoom: 1.35, zoomSp: 1.25 },
  { file: "2027-top/02.jpg", alt: "ティアラをつけ、手を振られる佳子さま", pos: "50% 45%", posSp: "61% 50%", lift: "6%", downSp: "46px" },
  { file: "2027-top/03.jpg", alt: "ティアラをつけ、笑顔で手を振られる愛子さま", pos: "50% 12%", posSp: "52% 40%", side: true, downSp: "46px" }
];
const HERO_2026 = [
  { file: "top/DSC00383.jpg", alt: "車窓から笑顔で手を振られる愛子さま", pos: "30% 40%", posSp: "47% 40%" },
  { file: "top/19.jpg", alt: "笑顔で手を振られる佳子さま", pos: "50% 6%", posSp: "52% 0%" },
  { file: "top/05.jpg", alt: "広島を訪問された悠仁さま", pos: "46% 34%", posSp: "53% 50%", zoom: 1.55 }
];
const HERO_INTERVAL = 6500; // 切り替わる間隔（ミリ秒）

// 年ごとのページ。いちばん上の年が、サイトを開いたときに表示されます（ほかの年は ?year=2026 のように開く）。
const YEARS = [
  { year: "2027", chapters: CHAPTERS_2027, hero: HERO_2027 },
  { year: "2026", chapters: CHAPTERS_2026, hero: HERO_2026 }
];
const chapterId = ch => ch.id || ch.slug;
const yearUrl = y => (y === YEARS[0] ? "./" : `?year=${y.year}`);
const asked = new URLSearchParams(location.search).get("year");
const PAGE = YEARS.find(y => y.year === asked) || YEARS[0];
const hashId = decodeURIComponent(location.hash.slice(1));

// 以前のリンク（#19-oharae など）で開かれたときは、その章がある年のページへ移動する
const home = YEARS.find(y => y.chapters.some(ch => chapterId(ch) === hashId));
if (home && home !== PAGE) location.replace(yearUrl(home) + location.hash);

document.title = `${PAGE.year}年 ─ 祈りと微笑み ─ 皇室フォトギャラリー`;
document.getElementById("heroYear").textContent = PAGE.year;
YEARS.filter(y => y !== PAGE).forEach(y => {
  document.querySelectorAll(".year-links").forEach(box => {
    const a = document.createElement("a");
    a.href = yearUrl(y);
    a.textContent = `${y.year}年 皇室画像はこちら`;
    box.append(a);
  });
});

const gallery = document.getElementById("gallery");
const nav = document.getElementById("nav");
const menuList = document.getElementById("menuList");
const menuBtn = document.getElementById("menuBtn");
const all = []; // ライトボックス用の写真一覧
const grids = []; // 各章の写真の並び

PAGE.chapters.forEach(ch => {
  const groups = (ch.groups || [{ slug: ch.slug }])
    .map(g => ({ ...g, photos: window.PHOTOS[g.slug] || [] }))
    .filter(g => g.photos.length);
  const total = groups.reduce((n, g) => n + g.photos.length, 0);
  if (!total) return;

  const id = chapterId(ch);
  const sec = document.createElement("section");
  sec.className = "chapter";
  sec.id = id;
  const plainTitle = ch.title.replace(/<br>/g, " ");
  sec.innerHTML = `
    <div class="chapter-head">
      <div>
        <p class="chapter-no">${ch.no}<small>${ch.en}</small></p>
        <h2 class="chapter-title">${ch.title}</h2>
      </div>
      <p class="chapter-text">${ch.text}<span class="chapter-count">${total} ${total === 1 ? "PHOTO" : "PHOTOS"}</span></p>
    </div>
    ${ch.note ? `<aside class="chapter-note"><p class="note-title">${ch.note.title}</p><p class="note-body">${ch.note.body}</p></aside>` : ""}`;

  let count = 0;
  groups.forEach(({ slug, title, photos }) => {
    const name = title ? `${plainTitle}　${title}` : plainTitle;
    if (title) {
      const h = document.createElement("h3");
      h.className = "scene-title";
      h.textContent = title;
      sec.appendChild(h);
    }
    const grid = document.createElement("div");
    grid.className = "grid" + (photos.length === 1 ? " one" : photos.length <= 4 ? " few" : "");
    photos.forEach(([file, w, h], i) => {
      const index = all.length;
      count++;
      all.push({
        src: `images/${slug}/${file}`,
        cap: `${name}　${i + 1} / ${photos.length}`,
        dl: `photo-by-honmitsu_${PAGE.year}-${ch.no}-${String(count).padStart(2, "0")}.jpg`
      });
      const fig = document.createElement("figure");
      fig.className = "photo";
      fig.innerHTML = `<img src="images/${slug}/thumb/${file}" width="${w}" height="${h}" loading="lazy" alt="${name} ${i + 1}">`;
      fig.addEventListener("click", () => openLb(index));
      fig.dataset.ratio = h / w;
      grid.appendChild(fig);
    });
    grids.push(grid);
    sec.appendChild(grid);
  });
  gallery.appendChild(sec);

  const a = document.createElement("a");
  a.href = "#" + id;
  a.textContent = ch.no;
  a.title = plainTitle;
  nav.appendChild(a);

  const li = document.createElement("li");
  li.innerHTML = `<a href="#${id}"><span class="menu-no">${ch.no}</span><span class="menu-title"></span><span class="menu-count">${total}</span></a>`;
  li.querySelector(".menu-title").innerHTML = ch.title;
  menuList.appendChild(li);
});

// 写真を列に振り分ける：番号順に、いちばん短い列へ順に入れていく
// （左上から右へ ①②③… と読める並びになる）
function columnCount(grid) {
  const max = grid.classList.contains("one") ? 1 : grid.classList.contains("few") ? 2 : 3;
  const w = window.innerWidth;
  return Math.min(max, w <= 640 ? 1 : w <= 1000 ? 2 : 3);
}
function layoutGrids() {
  grids.forEach(grid => {
    const n = columnCount(grid);
    if (grid.dataset.cols === String(n)) return;
    grid.dataset.cols = n;
    const figs = grid._figs || (grid._figs = [...grid.querySelectorAll(".photo")]);
    grid.innerHTML = "";
    const cols = Array.from({ length: n }, () => {
      const c = document.createElement("div");
      c.className = "grid-col";
      grid.appendChild(c);
      return { el: c, h: 0 };
    });
    figs.forEach(fig => {
      const col = cols.reduce((a, b) => (b.h < a.h - 0.01 ? b : a));
      col.el.appendChild(fig);
      col.h += Number(fig.dataset.ratio) + 0.02;
    });
  });
}
layoutGrids();
if (hashId && document.getElementById(hashId)) document.getElementById(hashId).scrollIntoView({ behavior: "instant" });
let resizeTimer;
window.addEventListener("resize", () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(layoutGrids, 150); });

// 目次メニュー（どこからでも章へ移動）
function setMenu(open) {
  document.body.classList.toggle("menu-open", open);
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "目次を閉じる" : "目次を開く");
  document.getElementById("menu").setAttribute("aria-hidden", !open);
  document.body.style.overflow = open ? "hidden" : "";
}
menuBtn.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
menuList.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
document.querySelector(".menu-guide").addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", e => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false); });

// スクロールで写真をふわっと表示
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("show"); io.unobserve(e.target); } });
}, { rootMargin: "0px 0px -8% 0px" });
document.querySelectorAll(".photo").forEach(el => io.observe(el));

// ヘッダーの背景切り替え
const header = document.querySelector(".site-header");
const toTop = document.getElementById("toTop");
const onScroll = () => {
  const past = window.scrollY > window.innerHeight * 0.8;
  header.classList.toggle("solid", past);
  toTop.classList.toggle("show", past);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ライトボックス
const lb = document.getElementById("lightbox");
const lbImg = lb.querySelector(".lb-img");
const lbCap = lb.querySelector(".lb-cap");
let cur = 0;
function show(i) {
  cur = (i + all.length) % all.length;
  lbImg.src = all[cur].src;
  lbCap.textContent = all[cur].cap;
  [cur - 1, cur + 1].forEach(j => { const p = all[(j + all.length) % all.length]; new Image().src = p.src; });
}
function openLb(i) { show(i); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; }
function closeLb() { closeDl(); lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; }
lb.querySelector(".lb-close").onclick = closeLb;
lb.querySelector(".lb-prev").onclick = e => { e.stopPropagation(); show(cur - 1); };
lb.querySelector(".lb-next").onclick = e => { e.stopPropagation(); show(cur + 1); };
lb.addEventListener("click", e => { if (e.target === lb || e.target.classList.contains("lb-figure")) closeLb(); });

// ダウンロード（利用ガイドラインへの同意を確認してから）
const dlConfirm = document.getElementById("dlConfirm");
const dlAgree = document.getElementById("dlAgree");
const dlGo = document.getElementById("dlGo");
const dlOpen = () => !dlConfirm.hidden;
function setDlEnabled(on) {
  dlGo.setAttribute("aria-disabled", String(!on));
  if (on) { dlGo.href = all[cur].src; dlGo.download = all[cur].dl; }
  else { dlGo.removeAttribute("href"); dlGo.removeAttribute("download"); }
}
function openDl() { dlAgree.checked = false; setDlEnabled(false); dlConfirm.hidden = false; dlAgree.focus(); }
function closeDl() { dlConfirm.hidden = true; }
lb.querySelector(".lb-dl").addEventListener("click", e => { e.stopPropagation(); openDl(); });
dlAgree.addEventListener("change", () => setDlEnabled(dlAgree.checked));
dlGo.addEventListener("click", () => { if (dlAgree.checked) setTimeout(closeDl, 300); });
document.getElementById("dlCancel").addEventListener("click", closeDl);
document.getElementById("dlGuide").addEventListener("click", closeLb);
dlConfirm.addEventListener("click", e => { if (e.target === dlConfirm) closeDl(); });

document.addEventListener("keydown", e => {
  if (!lb.classList.contains("open")) return;
  if (dlOpen()) { if (e.key === "Escape") closeDl(); return; }
  if (e.key === "Escape") closeLb();
  if (e.key === "ArrowLeft") show(cur - 1);
  if (e.key === "ArrowRight") show(cur + 1);
});
let tx = null;
lb.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
lb.addEventListener("touchend", e => {
  if (tx === null || dlOpen()) return;
  const dx = e.changedTouches[0].clientX - tx;
  if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  tx = null;
});

// TOP画像のスライド
(() => {
  const box = document.getElementById("heroSlides");
  const dots = document.getElementById("heroDots");
  const sp = matchMedia("(max-width: 640px)").matches;
  const exists = f => { const [slug, name] = f.split("/"); return (window.PHOTOS[slug] || []).some(p => p[0] === name); };
  const list = PAGE.hero.map(h => ({ ...h, file: (sp && h.fileSp) || h.file })).filter(h => exists(h.file));
  if (!list.length) return;
  const slides = list.map((h, i) => {
    const img = new Image();
    img.className = "hero-img" + (i === 0 ? " on" : "") + (h.side ? " side" : "") + (h.lift ? " lift" : "");
    img.alt = h.alt;
    img.setAttribute("aria-hidden", String(i !== 0));
    const set = (k, v) => v && img.style.setProperty(k, v);
    set("--pos", h.pos); set("--pos-sp", h.posSp); set("--zoom", h.zoom); set("--zoom-sp", h.zoomSp); set("--lift", h.lift); set("--down-sp", h.downSp);
    box.append(img);
    return img;
  });
  const load = i => { if (!slides[i].src) slides[i].src = `images/${list[i].file}`; };
  load(0);
  if (slides.length < 2) return;

  let now = 0, timer = null, want = 0;
  const buttons = slides.map((_, i) => {
    const b = document.createElement("button");
    b.type = "button";
    b.setAttribute("aria-label", `TOP画像 ${i + 1}枚目を表示`);
    b.addEventListener("click", () => go(i));
    dots.append(b);
    return b;
  });
  const mark = () => buttons.forEach((b, i) => b.setAttribute("aria-current", String(i === now)));
  function plan() { clearTimeout(timer); timer = setTimeout(() => go((now + 1) % slides.length), HERO_INTERVAL); }
  function go(i) {
    clearTimeout(timer);
    want = i;
    load(i);
    // 読み込みが終わってから切り替える（途中の画像を見せない）
    slides[i].decode().catch(() => {}).then(() => {
      if (want !== i) return;
      slides.forEach((el, k) => { el.classList.toggle("on", k === i); el.setAttribute("aria-hidden", String(k !== i)); });
      now = i;
      mark();
      load((i + 1) % slides.length);
      plan();
    });
  }
  mark();
  const start = () => { load(1); plan(); };
  document.readyState === "complete" ? start() : addEventListener("load", start);
})();

document.getElementById("year").textContent = new Date().getFullYear();
