// Compatibility wrapper around the original site data.
// `site-data-base.mjs` preserves the existing public site; this module adds the
// Happivilles and Fadzil Enterprise profiles plus small directory updates without
// duplicating the full site-data source.
import * as base from "./site-data-base.mjs";
import { happivillesProfiles } from "./happivilles-profile.mjs";
import { fadzilEnterpriseProfiles } from "./fadzil-enterprise-profile.mjs";
import { interviewArticle, interviewCopy, interviewPages } from "./china-press-interview.mjs";
import { motdFeatureArticle, motdFeatureCopy, motdFeaturePages } from "./china-press-motd-feature.mjs";
import { installDirectory } from "./business-directory.mjs";

export const origin = base.origin;
export const localeConfig = base.localeConfig;

export const routeSlugs = {
  ...base.routeSlugs,
  businessDirectory: "directory",
  chinaPressInterview: "news/china-press-business-interview",
  motdChinaPressFeature: "news/china-press-motd-food-music-feature",
  happivilles: "lifestyle/happivilles",
  fadzilEnterprise: "automotive/fadzil-enterprise"
};
export const routeIds = Object.keys(routeSlugs);

export const seoTitles = {
  en: {
    ...base.seoTitles.en,
    home: "TPK Park | Taman Perindustrian Kinrara (Kinrara Industrial Park)",
    happivilles: "Happivilles Puchong | Personal Development & Wellness | TPK Park",
    kia4sService: "Kia Puchong Sales & Service | TPK Park",
    fadzilEnterprise: "Fadzil Enterprise Puchong | Recond Car Sales | TPK Park"
  },
  ms: {
    ...base.seoTitles.ms,
    happivilles: "Happivilles Puchong | Pembangunan Diri & Kesejahteraan | TPK Park",
    kia4sService: "Kia Puchong Jualan & Servis | TPK Park",
    fadzilEnterprise: "Fadzil Enterprise Puchong | Jualan Kereta Recond | TPK Park"
  },
  zh: {
    ...base.seoTitles.zh,
    happivilles: "Happivilles快乐坊蒲种 | 个人成长与身心探索 | TPK Park",
    kia4sService: "Kia Puchong蒲种 | 销售与维修 | TPK Park",
    fadzilEnterprise: "Fadzil Enterprise蒲种 | Recond进口车销售 | TPK Park"
  }
};

export const jadeExhibitionLastModified = base.jadeExhibitionLastModified;
export const routeLastModified = {
  ...base.routeLastModified,
  home: "2026-12-16",
  kucheBath: "2026-12-16",
  businessDirectory: "2026-10-07",
  forseeLens: "2026-10-07",
  baagus: "2026-10-03",
  signature: "2026-10-03",
  homeLiving: "2026-12-16",
  news: "2026-12-16",
  profile: "2026-12-22",
  publicRecord: "2026-10-03",
  chinaPressInterview: "2026-09-23",
  motdChinaPressFeature: "2026-10-03",
  about: "2026-09-18",
  lifestyle: "2026-10-03",
  motd: "2026-10-03",
  happivilles: "2026-09-17",
  automotive: "2026-10-03",
  kia4sService: "2026-09-17",
  techtricsAuto: "2026-09-19",
  techtraAcademy: "2026-09-19",
  fadzilEnterprise: "2026-09-17"
};

export function routePath(locale, routeId) {
  const prefix = localeConfig[locale].prefix;
  const slug = routeSlugs[routeId];
  const parts = [prefix, slug].filter(Boolean);
  return parts.length ? `/${parts.join("/")}/` : "/";
}

export const images = base.images;
export const leasingInventory = base.leasingInventory;
export const articles = [motdFeatureArticle, interviewArticle, ...base.articles];
export const profileSources = [
  {
    ...motdFeatureArticle, year: "2026", category: "place", featured: true,
    locales: ["en", "zh"],
    summary: {
      en: "China Press explores MOTD’s food, music and dining experience at TPK Park, featuring partner Wong Shung Yen（黄松延 / SY）.",
      zh: "《中国报》走进TPK Park的MOTD，介绍料理、音乐与用餐体验，以及合伙人黄松延（Wong Shung Yen / SY）。"
    }
  },
  { ...interviewArticle, year: "2026", category: "place", featured: true },
  ...base.profileSources
];

const profileLinkedInLabels = {
  en: "View LinkedIn profile",
  ms: "Lihat profil LinkedIn",
  zh: "查看领英个人档案"
};

const profileResearch = {
  en: {
    kicker: "Research interests",
    title: "How does a working industrial park become a business destination?",
    text: [
      "Wong Shung Yen’s research interests have developed alongside three decades of professional experience in Malaysia’s property industry.",
      "His academic research at Universiti Tunku Abdul Rahman (UTAR) explores how the physical environment, private management and the clustering of businesses shape the way people experience an established industrial estate.",
      "His particular interests include industrial park renewal, place management, servicescape, business clustering and destination recognition."
    ],
    linkLabel: "View ORCID research profile",
    newTab: "Opens in a new tab"
  },
  ms: {
    kicker: "Minat penyelidikan",
    title: "Bagaimanakah taman perindustrian yang masih beroperasi boleh menjadi destinasi perniagaan?",
    text: [
      "Pengalaman selama tiga dekad dalam industri hartanah Malaysia membentuk minat Wong Shung Yen terhadap penyelidikan.",
      "Penyelidikan beliau di Universiti Tunku Abdul Rahman (UTAR) meneliti bagaimana persekitaran fizikal, pengurusan oleh pihak swasta dan pengelompokan perniagaan mempengaruhi pengalaman orang ramai di taman perindustrian yang telah lama dibangunkan.",
      "Bidang tumpuan beliau merangkumi pembaharuan taman perindustrian, pengurusan tempat, persekitaran perkhidmatan (servicescape), pengelompokan perniagaan dan cara orang ramai mengenali sesuatu kawasan sebagai destinasi perniagaan."
    ],
    linkLabel: "Lihat profil penyelidik di ORCID",
    newTab: "Dibuka dalam tab baharu"
  },
  zh: {
    kicker: "研究兴趣",
    title: "工业园如何在维持生产活动的同时，成为人们专程到访的商业目的地？",
    text: [
      "黄松延的研究兴趣源于他在马来西亚房地产业三十年的实践经验。",
      "他在拉曼大学（UTAR）的研究探讨园区的实体环境、私营企业主导的管理方式和商家集聚如何影响人们在成熟工业园里的体验。",
      "他关注的课题包括工业园更新、场所管理、服务场景、商业集群，以及人们如何将一个地方视为商业目的地。"
    ],
    linkLabel: "查看 ORCID 研究者档案",
    newTab: "在新标签页中打开"
  }
};

export const site = Object.fromEntries(
  Object.entries(base.site).map(([locale, data]) => [
    locale,
    {
      ...data,
      pages: {
        ...data.pages,
        profile: {
          ...data.pages.profile,
          blocks: data.pages.profile.blocks.flatMap(block => {
            if (block.type === "timeline") {
              return [{ ...block, linkedInLabel: profileLinkedInLabels[locale], newTab: profileResearch[locale].newTab }];
            }
            if (block.type === "profileSources") return [{ type: "profileResearch", ...profileResearch[locale] }, block];
            return [block];
          })
        },
        chinaPressInterview: interviewPages[locale],
        motdChinaPressFeature: motdFeaturePages[locale],
        happivilles: happivillesProfiles[locale],
        fadzilEnterprise: fadzilEnterpriseProfiles[locale]
      }
    }
  ])
);

for (const [locale, copy] of Object.entries(interviewCopy)) {
  seoTitles[locale].chinaPressInterview = `${copy.title} | TPK Park`;
  site[locale].nav.chinaPressInterview = copy.eyebrow;
  const blocks = site[locale].pages.news.blocks;
  const previous = blocks.find(block => block.type === "newsFeature");
  const updates = blocks.find(block => block.type === "newsUpdates");
  if (previous && updates) updates.items.unshift({ ...previous });
  const latest = { type: "newsFeature", kicker: copy.latest, category: copy.category,
    date: interviewArticle.date, title: copy.title, text: copy.summary,
    image: interviewArticle.image, alt: copy.alt, route: "chinaPressInterview", linkLabel: copy.readSummary };
  site[locale].pages.news.blocks = blocks.map(block => block === previous ? latest : block);
}

for (const [locale, copy] of Object.entries(motdFeatureCopy)) {
  seoTitles[locale].motdChinaPressFeature = `${copy.title} | TPK Park`;
  site[locale].nav.motdChinaPressFeature = copy.eyebrow;
  const blocks = site[locale].pages.news.blocks;
  const previous = blocks.find(block => block.type === "newsFeature");
  const updates = blocks.find(block => block.type === "newsUpdates");
  if (previous && updates) updates.items.unshift({ ...previous });
  const latest = { type: "newsFeature", kicker: copy.latest, category: copy.category,
    date: motdFeatureArticle.date, title: copy.title, text: copy.summary,
    image: motdFeatureArticle.image, alt: copy.alt, route: "motdChinaPressFeature", linkLabel: copy.readSummary };
  site[locale].pages.news.blocks = blocks.map(block => block === previous ? latest : block);
}

for (const [locale, copy] of Object.entries(motdFeatureCopy)) {
  const blocks = site[locale].pages.lifestyle.blocks;
  if (!blocks.some(block => block.type === "newsFeature" && block.route === "motdChinaPressFeature")) {
    const feature = { type: "newsFeature", kicker: copy.latest, category: copy.category,
      date: motdFeatureArticle.date, title: copy.title, text: copy.summary,
      image: motdFeatureArticle.image, alt: copy.alt, route: "motdChinaPressFeature", linkLabel: copy.readSummary };
    const directoryIndex = blocks.findIndex(block => block.type === "directory");
    const insertAt = directoryIndex >= 0 ? directoryIndex + 1 : 0;
    blocks.splice(insertAt, 0, feature);
  }
}

for (const locale of Object.keys(site)) {
  const directory = site[locale].pages.lifestyle.blocks.find(block => block.type === "directory");
  if (directory) {
    directory.items = directory.items.map(item =>
      item[1] === "Happivilles" ? [item[0], item[1], "happivilles"] : item
    );
  }
}

const fadzilCategory = {
  en: "Sales",
  ms: "Jualan",
  zh: "销售"
};

for (const locale of Object.keys(site)) {
  const directory = site[locale].pages.automotive.blocks.find(block => block.type === "directory");
  if (directory) {
    if (!directory.items.some(item => item[1] === "Fadzil Enterprise")) {
      directory.items = [...directory.items, [fadzilCategory[locale], "Fadzil Enterprise", "fadzilEnterprise"]];
    } else {
      directory.items = directory.items.map(item =>
        item[1] === "Fadzil Enterprise" ? [fadzilCategory[locale], item[1], "fadzilEnterprise"] : item
      );
    }
  }
}

const kiaCategory = {
  en: "Sales & Service",
  ms: "Jualan & Servis",
  zh: "销售与维修"
};

const kiaProfileCopy = {
  en: {
    eyebrow: "Kia Puchong · Sales & Service",
    description: "Contact Kia Puchong for Kia vehicle sales enquiries and after-sales service. Its TPK Park workshop is at 59, Jalan TPK 2/8; the public branch website lists its showroom separately at Setiawalk, Puchong.",
    lead: "Kia Puchong, operated by KMW Auto Sdn Bhd, handles Kia vehicle sales and after-sales service. Its workshop is at No. 59, Jalan TPK 2/8 in TPK Park, while its public branch website lists the Kia Puchong showroom separately at Setiawalk.",
    visitText: "Kia Puchong handles both sales and after-sales service. The TPK Park workshop is at No. 59, Jalan TPK 2/8; for a showroom visit, sales consultation or test drive, confirm the meeting location with Kia Puchong because its public branch website lists the showroom separately at Setiawalk.",
    note: "Workshop hours are listed by Kia Malaysia. Confirm service appointments, sales meetings, test drives and the correct meeting location before travelling, especially on Sundays or public holidays.",
    cta: { title: "Talk to Kia Puchong about sales or service.", text: "Contact Kia Puchong for a vehicle enquiry, test-drive arrangement or workshop appointment.", button: "Call Kia Puchong", url: "tel:+60380761005" }
  },
  ms: {
    eyebrow: "Kia Puchong · Jualan & Servis",
    description: "Hubungi Kia Puchong untuk pertanyaan jualan kenderaan Kia dan servis selepas jualan. Bengkel TPK Park terletak di 59, Jalan TPK 2/8; laman awam cawangan menyenaraikan bilik pameran secara berasingan di Setiawalk, Puchong.",
    lead: "Kia Puchong, yang dikendalikan oleh KMW Auto Sdn Bhd, mengurus jualan kenderaan Kia serta servis selepas jualan. Bengkelnya berada di No. 59, Jalan TPK 2/8 di TPK Park, manakala laman awam cawangan menyenaraikan bilik pameran Kia Puchong secara berasingan di Setiawalk.",
    visitText: "Kia Puchong mengendalikan jualan dan servis selepas jualan. Bengkel TPK Park berada di No. 59, Jalan TPK 2/8; untuk lawatan bilik pameran, perbincangan jualan atau pandu uji, sahkan lokasi pertemuan dengan Kia Puchong kerana laman awam cawangan menyenaraikan bilik pameran secara berasingan di Setiawalk.",
    note: "Waktu bengkel disenaraikan oleh Kia Malaysia. Sahkan janji temu servis, pertemuan jualan, pandu uji dan lokasi pertemuan yang betul sebelum bertolak, khususnya pada hari Ahad atau cuti umum.",
    cta: { title: "Bincang dengan Kia Puchong tentang jualan atau servis.", text: "Hubungi Kia Puchong untuk pertanyaan kenderaan, aturan pandu uji atau janji temu bengkel.", button: "Telefon Kia Puchong", url: "tel:+60380761005" }
  },
  zh: {
    eyebrow: "Kia Puchong · 销售与维修",
    description: "联系Kia Puchong查询Kia新车销售及售后维修。TPK Park维修中心位于Jalan TPK 2/8门牌59号；Kia Puchong公开网站另列Setiawalk为其展厅地点。",
    lead: "Kia Puchong由KMW Auto Sdn Bhd经营，提供Kia汽车销售与售后服务。TPK Park内的维修中心位于Jalan TPK 2/8门牌59号，而Kia Puchong公开网站另列Setiawalk为其展厅地点。",
    visitText: "Kia Puchong同时处理汽车销售与售后维修。TPK Park维修中心位于Jalan TPK 2/8门牌59号；如需到展厅、进行购车咨询或安排试驾，请先向Kia Puchong确认会面地点，因为其公开网站另列Setiawalk为展厅。",
    note: "维修中心营业时间依据Kia Malaysia资料。出发前请确认维修预约、销售会面、试驾安排及正确会面地点，星期日或公共假期尤其应先确认。",
    cta: { title: "向Kia Puchong查询购车或维修。", text: "可联系Kia Puchong咨询车辆、安排试驾或预约维修。", button: "致电Kia Puchong", url: "tel:+60380761005" }
  }
};

for (const locale of Object.keys(site)) {
  const directory = site[locale].pages.automotive.blocks.find(block => block.type === "directory");
  if (directory) {
    directory.items = directory.items.map(item =>
      item[1] === "Kia 4S Service" ? [kiaCategory[locale], item[1], ...(item.slice(2))] : item
    );
  }

  const kiaPage = site[locale].pages.kia4sService;
  if (kiaPage) {
    const copy = kiaProfileCopy[locale];
    kiaPage.eyebrow = copy.eyebrow;
    kiaPage.description = copy.description;
    kiaPage.lead = copy.lead;
    kiaPage.cta = copy.cta;
    const visit = kiaPage.blocks?.find(block => block.type === "businessVisit");
    if (visit) {
      visit.text = copy.visitText;
      visit.note = copy.note;
    }
  }
}

// TPK Park and Taman Perindustrian Kinrara name the same place, not nested areas.
// Keep the Chinese alternative name to one explanatory sentence on each EN/MS
// About page. Company management scope, navigation and business profiles stay intact.
const aboutPlaceNames = {
  en: {
    title: "About TPK Park — Taman Perindustrian Kinrara",
    lead: "TPK Park and Taman Perindustrian Kinrara are names for the same place, also known in Chinese as 金銮工业园. This website highlights selected properties, businesses and place-renewal initiatives associated with the area, together with TPK Park Sdn. Bhd.'s work on the properties and projects under its management."
  },
  ms: {
    title: "Tentang TPK Park — Taman Perindustrian Kinrara",
    lead: "TPK Park dan Taman Perindustrian Kinrara merujuk kepada tempat yang sama, yang turut dikenali sebagai 金銮工业园 dalam bahasa Cina. Laman web ini mengetengahkan hartanah, perniagaan dan inisiatif pembaharuan terpilih yang berkaitan dengan kawasan tersebut, termasuk usaha TPK Park Sdn. Bhd. berkaitan hartanah dan projek di bawah pengurusannya."
  }
};

for (const [locale, copy] of Object.entries(aboutPlaceNames)) {
  site[locale].pages.about = { ...site[locale].pages.about, ...copy };
}

// Avoid implying that TPK Park sits inside a separate Kinrara Industrial Park.
site.en.pages.home = {
  ...site.en.pages.home,
  description: "Discover TPK Park (Taman Perindustrian Kinrara), Puchong: Home & Living showrooms, automotive services, dining and commercial premises for rent."
};

installDirectory(site, seoTitles);

export const primaryNav = ["businessDirectory", ...base.primaryNav];
export const socialLinks = base.socialLinks;
