// KBO Puchong’s 11 December catalogue is the source for the hours and selected products.
export const kboSource = "https://www.facebook.com/KBOpuchong/posts/pfbid02U4h2YGtiMnNQaEUH6AXpAwYPuFTeLCCsnXscwch5tRrvX4eTELba617SRqTsjD2bl";
export const kboClosingTime = "2026-12-20T20:00:00+08:00";
export const kboCarnival = {
  en: {
    title: "KBO Year End Carnival 2026",
    hours: "16–20 December 2026 · 10 am–8 pm daily",
    location: "39G, Jalan TPK 2/8, TPK Park, Puchong",
    offer: "KBO is offering up to 80% off selected kitchen and bathroom products, subject to KBO’s terms and stock availability.",
    detail: "Compare cooker hoods, hobs and shower sets in the showroom. KBO has announced 20 lucky draw prizes. Check participating models, stock and draw terms with the showroom team.",
    guide: "Visit the KBO showroom", directions: "Get directions", source: "See KBO’s product catalogue"
  },
  ms: {
    title: "Karnival Akhir Tahun KBO 2026",
    hours: "16–20 Disember 2026 · 10 pagi hingga 8 malam setiap hari",
    location: "39G, Jalan TPK 2/8, TPK Park, Puchong",
    offer: "KBO menawarkan diskaun sehingga 80% untuk barangan dapur dan bilik mandi terpilih, tertakluk pada syarat KBO dan ketersediaan stok.",
    detail: "Bandingkan hud dapur, dapur memasak dan set pancuran di bilik pameran. KBO turut menyediakan 20 hadiah cabutan bertuah. Semak model yang terlibat, stok dan syarat cabutan dengan kakitangan KBO.",
    guide: "Kunjungi bilik pameran KBO", directions: "Dapatkan arah", source: "Lihat katalog produk KBO"
  },
  zh: {
    title: "KBO 2026 年终嘉年华",
    hours: "2026年12月16日至20日 · 每天上午10点至晚上8点",
    location: "蒲种金銮工业园（TPK Park）· 39G, Jalan TPK 2/8",
    offer: "KBO 指定厨卫用品折扣高达80%，优惠以 KBO 的条款及现有库存为准。",
    detail: "可到展厅比较抽油烟机、炉灶和花洒套装。KBO 另备有20份幸运抽奖奖品。优惠型号、库存和抽奖细则请向展厅人员查询。",
    guide: "查看 KBO 蒲种展厅", directions: "路线导航", source: "查看 KBO 优惠产品目录"
  }
};

// Evaluate on every question so a warm server cannot keep offering an expired promotion.
export function kboReference(locale, now = Date.now()) {
  if (now < Date.parse("2026-12-16T00:00:00+08:00") || now >= Date.parse(kboClosingTime)) return "";
  const { title, hours, location, offer, detail } = kboCarnival[locale];
  const time = new Date(now + 8 * 3600000).toISOString().slice(0,16).replace("T", " ");
  return "\n" + JSON.stringify({ id: "kucheBath", malaysiaTime: time, title, hours, location, offer, detail });
}
