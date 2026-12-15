export type Locale = "zh" | "en";
export const locales: Locale[] = ["zh", "en"];
export const sections = [
  "about",
  "products",
  "articles",
  "brands",
  "contact",
  "faq",
  "privacy",
  "terms",
] as const;

export const text = {
  zh: {
    name: "材料展示",
    tagline: "SPECIALTY MATERIALS",
    nav: [
      "首页",
      "关于",
      "产品中心",
      "行业资讯",
      "品牌展示",
      "联系我们",
    ] as const,
    eyebrow: "面向应用 · 连接材料",
    hero: "探索材料的更多可能",
    intro: "从材料型号到应用需求，让每一次选材都有清晰的起点。",
    browse: "探索产品",
    contact: "联系我们",
    featured: "精选材料",
    featuredSub: "由你提供的产品图片构建的展示目录，技术规格将在确认后补充。",
    all: "全部",
    detail: "查看详情",
    brand: "品类",
    category: "材料类别",
    model: "产品型号",
    search: "搜索型号、品牌或关键词",
    empty: "没有匹配的产品，请调整筛选条件。",
    reset: "清除筛选",
    companyTitle: "以材料为起点，以应用为方向",
    companyText:
      "广州粤湘通新材料有限公司成立于 2026 年，注册于广州市南沙区，注册资本 300 万元，是一家专注于高分子材料与塑胶原料进出口贸易的综合服务商。公司依托华南地区产业集群与港口区位优势，开展工程塑料、通用塑胶原料、合成树脂及相关新材料的全球供应业务，具备货物进出口与进出口代理经营资质，致力于为东南亚、中东等地区的制造、加工客户提供稳定的原料采购解决方案。",
    advantages: ["品类覆盖", "贸易配套", "合规支持"],
    advantageText: [
      "主营通用塑胶原料（PP、HDPE、LDPE、ABS 等）、工程塑料（PC、POM、PA、PBT 等）及相关改性材料，可匹配注塑、挤出、吹塑等多种加工场景需求。",
      "支持 20GP/40GP 整柜及拼箱出货，可承接 FOB、CIF 等多种贸易条款，配套提供报关、物流跟踪、单证制作等全链条进出口服务。",
      "对应供货牌号可提供 COA、SDS、RoHS、REACH 相关合规文件，保障下游清关与品质核验需求。",
    ] as const,
    servicePhilosophy:
      "我们坚持「品控为先、高效响应、透明交付」的服务原则，依托稳定的上游供应链资源，为客户提供匹配的原料选型建议与灵活的供货方案。不夸大合作身份、不做无依据承诺，以实际交付能力与合规单证为基础，建立长期可信的贸易合作关系。",
    brandsTitle: "材料品牌展示",
    brandsNote:
      "品牌图片由用户提供，仅用于页面展示，不代表本企业拥有代理、合作或认证授权。",
    note: "品控为先 | 高效响应 | 透明交付",
    sample: "展示样例",
    read: "阅读文章",
    news: "行业与企业资讯",
    knowledge: "从认识材料开始",
    honors: "荣誉与资质",
    pending: "资料待补充",
    honorsText: "真实资质审核确认后将在此展示，不使用示例证书或虚构授权。",
    contactTitle: "让材料沟通更简单",
    contactText:
      "请先配置企业联系方式或人工客服渠道。当前不提供留言提交，不会保存个人信息。",
    phone: "联系电话",
    email: "电子邮箱",
    support: "在线客服",
    unconfigured: "暂未配置",
    home: "返回首页",
    parameters: "技术参数",
    parametersText:
      "密度、熔体指数、测试标准等参数尚未提供。请以经企业确认的技术资料为准。",
    application: "应用说明",
    applicationText:
      "本页用于展示产品详情结构。应用领域及适用性需结合真实技术资料和实际工况确认。",
    previous: "上一页",
    next: "下一页",
    results: "个结果",
    notFound: "页面不存在",
    notFoundText: "链接可能已变更，请返回首页继续浏览。",
    pause: "暂停轮播",
    play: "播放轮播",
    slide: "轮播图",
    menu: "切换导航",
    top: "返回顶部",
    aboutUs: "关于我们",
    faq: "常见问题",
    faqEmpty: "暂无常见问题",
    faqSearch: "搜索问题或答案…",
    faqNoResult: "没有找到匹配的问题",
    copyright: "版权所有 © {year} 粤湘通新材料。保留所有权利",
    privacy: "隐私政策",
    terms: "服务条款",
  },
  en: {
    name: "Materials Showcase",
    tagline: "SPECIALTY MATERIALS",
    nav: [
      "Home",
      "About",
      "Products",
      "News",
      "Brands",
      "Contact",
    ],
    eyebrow: "APPLICATIONS MEET MATERIALS",
    hero: "Explore what materials can make possible",
    intro:
      "A clear starting point for exploring material grades and application needs.",
    browse: "Explore products",
    contact: "Contact us",
    featured: "Featured materials",
    featuredSub:
      "A showcase using your supplied product images. Verified specifications will be added later.",
    all: "All",
    detail: "View details",
    brand: "resin type",
    category: "Material type",
    model: "Product grade",
    search: "Search grades, brands or keywords",
    empty: "No matching products. Please adjust your filters.",
    reset: "Clear filters",
    companyTitle: "Materials first. Applications in focus.",
    companyText:
      "Guangzhou Yuexiangtong New Materials Co., Ltd. was founded in 2026 and registered in Nansha District, Guangzhou, with a registered capital of RMB 3 million. We are a comprehensive service provider specializing in the import and export trade of polymer materials and plastic raw materials. Leveraging the industrial clusters and port advantages of South China, we supply engineering plastics, commodity plastic resins, synthetic resins and related new materials globally. We hold qualifications for goods import/export and import/export agency, and are committed to providing stable raw material procurement solutions for manufacturing and processing customers in Southeast Asia, the Middle East and other regions.",
    advantages: ["Product coverage", "Trade support", "Compliance support"],
    advantageText: [
      "We mainly supply commodity plastic resins (PP, HDPE, LDPE, ABS, etc.), engineering plastics (PC, POM, PA, PBT, etc.) and related modified materials, matching injection molding, extrusion, blow molding and other processing scenarios.",
      "We support 20GP/40GP full-container and LCL shipments, offer FOB, CIF and other trade terms, and provide full-chain import/export services including customs declaration, logistics tracking and document preparation.",
      "COA, SDS, RoHS and REACH compliance documents can be provided for supplied grades to support downstream customs clearance and quality verification.",
    ],
    servicePhilosophy:
      "We uphold the principles of \"quality control first, efficient response, transparent delivery.\" Backed by stable upstream supply chain resources, we provide customers with suitable material selection advice and flexible supply solutions. We do not exaggerate partnership status or make unfounded commitments; we build long-term, trusted trade relationships based on actual delivery capability and compliant documentation.",
    brandsTitle: "Material brand showcase",
    brandsNote:
      "The supplied brand image is for display only. It does not imply agency, partnership or certification.",
    note: "Quality control first | efficient response | transparent delivery",
    sample: "Demo content",
    read: "Read article",
    news: "Industry and company updates",
    knowledge: "Start with material insights",
    honors: "Credentials",
    pending: "Information pending",
    honorsText:
      "Verified credentials will be shown here. No sample certificates or invented authorizations are used.",
    contactTitle: "Start a conversation about materials",
    contactText:
      "Company contact details or a human support channel must be configured first. This version has no inquiry submission and stores no personal information.",
    phone: "Phone",
    email: "Email",
    support: "Contact support",
    unconfigured: "Not configured",
    home: "Back to home",
    parameters: "Technical specifications",
    parametersText:
      "Density, melt flow index and testing standards have not been supplied. Refer to verified technical documentation.",
    application: "Applications",
    applicationText:
      "This page demonstrates the product detail layout. Applications and suitability must be verified against real technical documentation and operating conditions.",
    previous: "Previous",
    next: "Next",
    results: "results",
    notFound: "Page not found",
    notFoundText:
      "The link may have changed. Return to the home page to continue.",
    pause: "Pause carousel",
    play: "Play carousel",
    slide: "Slide",
    menu: "Toggle navigation",
    top: "Back to top",
    aboutUs: "About us",
    faq: "FAQ",
    faqEmpty: "No frequently asked questions yet",
    faqSearch: "Search questions or answers…",
    faqNoResult: "No matching questions found",
    copyright: "© {year} Yuexiangtong New Materials. All rights reserved.",
    privacy: "Privacy Policy",
    terms: "Terms of Service",
  },
};

export const products = [
  {
    id: "8400",
    model: "8400",
    category: "POE",
    brand: "DOW",
    image: "8400.jpg",
  },
  {
    id: "8440",
    model: "8440",
    category: "POE",
    brand: "DOW",
    image: "8440.jpg",
  },
  {
    id: "8450",
    model: "8450",
    category: "POE",
    brand: "DOW",
    image: "8450jpg.jpg",
  },
  {
    id: "8480",
    model: "8480",
    category: "POE",
    brand: "DOW",
    image: "8480.jpg",
  },
  {
    id: "8540",
    model: "8540",
    category: "POE",
    brand: "DOW",
    image: "8540.jpg",
  },
  {
    id: "8842",
    model: "8842",
    category: "POE",
    brand: "DOW",
    image: "8842.jpg",
  },
];

/**
 * 查询本地演示产品，B步可替换为公共API实现。
 * query匹配型号/类别/品牌，忽略大小写及首尾空格；
 * category、brand为空表示不限制，各条件同时满足才返回产品。
 */
export function filterProducts(query = "", category = "", brand = "") {
  const term = query.trim().toLowerCase();
  return products.filter(
    (product) =>
      (!category || product.category === category) &&
      (!brand || product.brand === brand) &&
      `${product.model} ${product.category} ${product.brand}`
        .toLowerCase()
        .includes(term),
  );
}

/**
 * 将语言之后的路径数组解析为页面类型和详情ID。
 * 空数组代表首页；仅接受已定义栏目及存在的详情，不匹配则返回null供页面显示404。
 */
export function resolvePath(parts: string[]) {
  if (parts.length === 0) return { type: "home", id: "" };
  if (
    parts.length === 1 &&
    sections.includes(parts[0] as (typeof sections)[number])
  )
    return { type: parts[0]!, id: "" };
  if (parts.length === 2) {
    if (parts[0] === "products")
      return { type: "product", id: parts[1]! };
    if (parts[0] === "articles")
      return { type: "article", id: parts[1]! };
  }
  return null;
}
