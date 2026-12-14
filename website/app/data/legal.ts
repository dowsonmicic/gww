// 法务页面正文：隐私政策与服务条款（中英文）。

export interface LegalSection {
  heading: string;
  paragraphs?: string[];
  items?: string[];
}

export interface LegalDoc {
  title: string;
  updated: string;
  intro: string;
  sections: LegalSection[];
}

export const privacyPolicy: LegalDoc = {
  title: "隐私政策",
  updated: "最后更新：2026年12月14日",
  intro:
    "粤湘通新材料致力于保护我们业务合作伙伴的隐私和安全。本隐私政策详细说明了我们如何处理通过网站 https://yvexiangtong.com/ 收集的信息。",
  sections: [
    {
      heading: "1. 信息收集",
      paragraphs: ["我们收集您在与我们网站互动时自愿提供的信息。这包括："],
      items: [
        "联系方式：姓名、公司名称、公司邮箱、电话号码和WhatsApp号码。",
        "咨询详情：产品规格、技术要求、项目图纸以及运输/目的地偏好。",
        "通信记录：当您联系我们进行技术支持、材料报价或样品请求时的通信记录。",
        "技术数据：通过 Cookie 自动收集的信息（如 IP 地址、浏览器类型和访问时长），以优化我们的网站性能。",
      ],
    },
    {
      heading: "2. 我们如何使用您的数据",
      paragraphs: ["我们处理您的数据以实现以下合法商业目的："],
      items: [
        "报价与订购：为准备准确的价目表，处理运输物流（FOB/CIF/CFR），并处理采购订单。",
        "技术支持：提供关于聚合物等级、配方溶液及技术数据表（TDS）的专业建议。",
        "物流示例：用于管理您为检测所要求的材料样品的发货和跟踪。",
        "服务更新：告知您产品目录、品牌里程碑或相关贸易信息的重要变更。",
      ],
    },
    {
      heading: "3. 数据保护与安全",
      paragraphs: ["我们非常重视您业务信息的安全："],
      items: [
        "保密性：所有共享的项目图纸和专有技术要求均严格保密。",
        "限制访问：对您的数据的访问仅限于与您的贸易咨询直接相关的粤湘通新材料授权人员。",
        "安全基础设施：我们采用行业标准的安全协议，防止未经授权的访问、篡改或泄露您的信息。",
      ],
    },
    {
      heading: "4. 数据共享与披露",
      items: [
        "无商业销售：我们不会向第三方营销公司出售、出租或交易您的个人或商业信息。",
        "服务提供商：我们可能会与经过核实的运输伙伴或金融机构共享必要的物流或付款信息，仅为便于完成您的订单（例如电汇或信用证处理）。",
        "法律合规：如法律要求或出于善意认为为遵守法律程序所必需，我们可能会披露相关信息。",
      ],
    },
    {
      heading: "5. 您的数据权利",
      paragraphs: ["您有权："],
      items: [
        "访问/更新：请求访问或更正我们所持有的信息。",
        "抹除：请求我们从活跃数据库中删除您的联系信息（受已完成贸易合同法律记录要求约束）。",
        "退出：随时请求停止接收与服务相关的通信。",
      ],
    },
    {
      heading: "6. 本政策的更新",
      paragraphs: [
        '我们可能会定期更新本政策。顶部的"最后更新"日期将显示何时进行更改。我们鼓励您不时查看本页面。',
      ],
    },
    {
      heading: "7. 联系信息",
      paragraphs: ["如对本政策有任何疑问或欲行使您的数据权利，请联系我们的合规团队："],
      items: [
        "公司：粤湘通新材料有限公司",
        "电子邮件：info@yvexiangtong.com",
        "商务电话：+86 18229431229",
      ],
    },
  ],
};

export const privacyPolicyEn: LegalDoc = {
  title: "Privacy Policy",
  updated: "Last updated: December 14, 2026",
  intro:
    "Yuexiangtong New Materials is committed to protecting the privacy and security of our business partners. This Privacy Policy explains how we handle information collected through our website https://yvexiangtong.com/.",
  sections: [
    {
      heading: "1. Information We Collect",
      paragraphs: [
        "We collect information you voluntarily provide when interacting with our website, including:",
      ],
      items: [
        "Contact information: name, company name, business email, phone number and WhatsApp number.",
        "Inquiry details: product specifications, technical requirements, project drawings and shipping/destination preferences.",
        "Communication records: records of your communications with us regarding technical support, material quotations or sample requests.",
        "Technical data: information automatically collected via cookies (such as IP address, browser type and visit duration) to optimize our website performance.",
      ],
    },
    {
      heading: "2. How We Use Your Data",
      paragraphs: ["We process your data for the following legitimate business purposes:"],
      items: [
        "Quotation and ordering: to prepare accurate price lists, handle shipping logistics (FOB/CIF/CFR) and process purchase orders.",
        "Technical support: to provide professional advice on polymer grades, formulation solutions and technical data sheets (TDS).",
        "Logistics: to manage the shipment and tracking of material samples you request for testing.",
        "Service updates: to notify you of important changes to our product catalog, brand milestones or related trade information.",
      ],
    },
    {
      heading: "3. Data Protection and Security",
      paragraphs: ["We take the security of your business information seriously:"],
      items: [
        "Confidentiality: all shared project drawings and proprietary technical requirements are kept strictly confidential.",
        "Restricted access: access to your data is limited to authorized personnel of Yuexiangtong New Materials directly involved in your trade inquiries.",
        "Security infrastructure: we use industry-standard security protocols to prevent unauthorized access, tampering or disclosure of your information.",
      ],
    },
    {
      heading: "4. Data Sharing and Disclosure",
      items: [
        "No commercial sale: we do not sell, rent or trade your personal or business information to third-party marketing companies.",
        "Service providers: we may share necessary logistics or payment information with verified shipping partners or financial institutions solely to facilitate the completion of your orders (e.g., wire transfer or letter of credit processing).",
        "Legal compliance: we may disclose relevant information if required by law or in good faith belief that such action is necessary to comply with legal proceedings.",
      ],
    },
    {
      heading: "5. Your Data Rights",
      paragraphs: ["You have the right to:"],
      items: [
        "Access/update: request access to or correction of the information we hold.",
        "Erasure: request deletion of your contact information from our active databases (subject to legal record-keeping requirements for completed trade contracts).",
        "Opt-out: request to stop receiving service-related communications at any time.",
      ],
    },
    {
      heading: "6. Updates to This Policy",
      paragraphs: [
        "We may update this policy from time to time. The \"Last updated\" date at the top will indicate when changes were made. We encourage you to review this page periodically.",
      ],
    },
    {
      heading: "7. Contact Information",
      paragraphs: [
        "If you have any questions about this policy or wish to exercise your data rights, please contact our compliance team:",
      ],
      items: [
        "Company: Guangzhou Yuexiangtong New Materials Co., Ltd.",
        "Email: info@yvexiangtong.com",
        "Business phone: +86 18229431229",
      ],
    },
  ],
};

export const termsOfService: LegalDoc = {
  title: "服务条款",
  updated: "最后更新：2026年12月14日",
  intro:
    "欢迎来到粤湘通新材料网站。通过访问或使用我们的服务，您同意受本服务条款的约束。如果您不同意这些条款的任何部分，请停止使用我们的网站。",
  sections: [
    {
      heading: "1. 服务范围",
      paragraphs: [
        "粤湘通新材料提供有关工程塑料、特种树脂和复合解决方案的信息。我们的服务包括技术咨询、材料报价、样品提供以及促进国际贸易操作。",
      ],
    },
    {
      heading: "2. 产品信息与技术准确性",
      items: [
        "数据可靠性：我们尽一切努力确保本网站提供的技术数据表（TDS）和材料安全数据表（MSDS）的准确性。",
        "验证：产品规格需根据具体制造批次进行核查。我们强烈建议买家在批量下单前申请样品进行测试，以确认其适用于自身具体应用。",
        "变化：我们保留在不事先通知的情况下修改、终止或更新产品供应的权利。",
      ],
    },
    {
      heading: "3. 知识产权",
      paragraphs: [
        "本网站发布的所有内容，包括但不限于品牌名称（粤湘通新材料）、标志、技术图、产品摄影及专有文档，均为本公司知识产权。未经我们明确书面同意，您不得为商业目的复制、分发或利用本内容。",
      ],
    },
    {
      heading: "4. 贸易与采购条款",
      items: [
        "咨询：所有咨询均将由我们的行业专家审核。所提供的报价在文件中规定的时间范围内有效（通常因市场波动为7–15天）。",
        "付款条款：付款通过国际银行标准进行，包括电汇（T/T）和信用证（L/C）。具体付款条款将在为每笔订单开具的正式形式发票（PI）中明确。",
        "运输与国际术语：我们遵循标准的国际贸易条款（FOB、CIF、CFR 等）。风险和所有权转移依据最终销售合同中商定的国际贸易术语进行定义。",
      ],
    },
    {
      heading: "5. 责任限制",
      items: [
        "材料的使用：粤湘通新材料不对第三方对最终用户应用中材料性能负责，前提是材料已被第三方修改、混合或加工。",
        "网站可用性：虽然我们力求全天候24小时无障碍访问，但不保证网站无错误或不中断。我们不对因网站宕机或技术故障造成的任何损害承担责任。",
      ],
    },
    {
      heading: "6. 保密性",
      paragraphs: [
        "您与粤湘通新材料之间共享的任何通信、技术规格或业务细节均视为私密和机密。我们致力于保护您的知识产权，包括定制图纸和项目特定要求，防止未经授权向第三方泄露。",
      ],
    },
    {
      heading: "7. 管辖法律与争议解决",
      paragraphs: [
        "本条款和条件受国际贸易法及适用于我们司法管辖区的商业法规的管辖和解释。因本条款或您使用我们服务产生的任何争议，将通过诚信协商解决。如无法达成解决，则应根据适用的国际贸易争端解决议定书提交具有约束力的仲裁。",
      ],
    },
    {
      heading: "8. 条款更新",
      paragraphs: ["我们保留定期更新本条款的权利。您继续使用我们的网站即表示您接受任何修订。"],
    },
    {
      heading: "9. 联系我们",
      paragraphs: ["如果您对本服务条款有疑问，请联系我们的法律及贸易支持部门："],
      items: [
        "公司：粤湘通新材料有限公司",
        "电子邮件：info@yvexiangtong.com",
        "电话：+86 18229431229",
      ],
    },
  ],
};

export const termsOfServiceEn: LegalDoc = {
  title: "Terms of Service",
  updated: "Last updated: December 14, 2026",
  intro:
    "Welcome to the Yuexiangtong New Materials website. By accessing or using our services, you agree to be bound by these Terms of Service. If you do not agree to any part of these terms, please stop using our website.",
  sections: [
    {
      heading: "1. Scope of Services",
      paragraphs: [
        "Yuexiangtong New Materials provides information on engineering plastics, specialty resins and composite solutions. Our services include technical consulting, material quotation, sample provision and facilitation of international trade operations.",
      ],
    },
    {
      heading: "2. Product Information and Technical Accuracy",
      items: [
        "Data reliability: we make every effort to ensure the accuracy of the technical data sheets (TDS) and material safety data sheets (MSDS) provided on this website.",
        "Verification: product specifications should be verified against specific manufacturing batches. We strongly recommend that buyers request samples for testing before placing bulk orders to confirm suitability for their specific applications.",
        "Changes: we reserve the right to modify, discontinue or update product offerings without prior notice.",
      ],
    },
    {
      heading: "3. Intellectual Property",
      paragraphs: [
        "All content published on this website, including but not limited to brand names (Yuexiangtong New Materials), logos, technical drawings, product photography and proprietary documentation, is the intellectual property of our company. You may not copy, distribute or exploit this content for commercial purposes without our express written consent.",
      ],
    },
    {
      heading: "4. Trade and Purchase Terms",
      items: [
        "Inquiries: all inquiries will be reviewed by our industry experts. Quotations provided are valid for the time period specified in the document (typically 7–15 days due to market fluctuations).",
        "Payment terms: payment is made through standard international banking channels, including telegraphic transfer (T/T) and letter of credit (L/C). Specific payment terms will be specified in the formal proforma invoice (PI) issued for each order.",
        "Shipping and Incoterms: we follow standard international trade terms (FOB, CIF, CFR, etc.). The transfer of risk and ownership is defined according to the Incoterms agreed in the final sales contract.",
      ],
    },
    {
      heading: "5. Limitation of Liability",
      items: [
        "Use of materials: Yuexiangtong New Materials shall not be liable for the performance of materials in end-user applications by third parties, provided that the materials have been modified, blended or processed by such third parties.",
        "Website availability: while we strive for 24/7 uninterrupted access, we do not guarantee that the website will be error-free or uninterrupted. We are not liable for any damages caused by website downtime or technical failures.",
      ],
    },
    {
      heading: "6. Confidentiality",
      paragraphs: [
        "Any communications, technical specifications or business details shared between you and Yuexiangtong New Materials are treated as private and confidential. We are committed to protecting your intellectual property, including custom drawings and project-specific requirements, from unauthorized disclosure to third parties.",
      ],
    },
    {
      heading: "7. Governing Law and Dispute Resolution",
      paragraphs: [
        "These terms and conditions are governed by and construed in accordance with international trade law and commercial regulations applicable in our jurisdiction. Any disputes arising from these terms or your use of our services shall be resolved through good-faith negotiation. If no settlement cannot be reached, the matter shall be submitted to binding arbitration in accordance with applicable international trade dispute resolution protocols.",
      ],
    },
    {
      heading: "8. Updates to These Terms",
      paragraphs: [
        "We reserve the right to update these terms periodically. Your continued use of our website constitutes your acceptance of any revisions.",
      ],
    },
    {
      heading: "9. Contact Us",
      paragraphs: [
        "If you have questions about these Terms of Service, please contact our legal and trade support department:",
      ],
      items: [
        "Company: Guangzhou Yuexiangtong New Materials Co., Ltd.",
        "Email: info@yvexiangtong.com",
        "Phone: +86 18229431229",
      ],
    },
  ],
};
