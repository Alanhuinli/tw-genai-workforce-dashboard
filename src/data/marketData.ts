export interface KpiStat {
  id: string;
  label: string;
  value: string;
  subValue: string;
  trend: string;
  source: string;
  accent: 'indigo' | 'emerald' | 'amber' | 'rose' | 'cyan' | 'violet';
  description: string;
}

export interface JdAnatomySample {
  id: string;
  roleGroup: string;
  surfaceTitle: string;
  platformSource: string;
  illusionNote: string;
  hiddenFields: {
    responsibilities: string[];
    toolsListed: string[];
    mustHave: string[];
    niceToHave: string[];
  };
  expertDecoding: string;
}

export const KPI_STATS: KpiStat[] = [
  {
    id: 'monthly-demand',
    label: '月均 AI 關聯招募規模',
    value: '≈ 100,000 人',
    subValue: '近 5 年需求成長 +97.6%',
    trend: '遠高於全體市場同期 +22.9%',
    source: '104 人力銀行 AI 人才趨勢報告',
    accent: 'indigo',
    description: '超過 8 成並非「AI 研發科學家」，而是分佈在各營運、製造、商管與資訊職缺內文條件中的「AI 應用協作人才」。'
  },
  {
    id: 'genai-surge',
    label: '生成式 AI 點名需求增幅',
    value: '155 倍',
    subValue: '5 年內由嘗鮮進入企業標配',
    trend: 'ChatGPT / Gemini / Copilot 入列指定工具',
    source: '104 / 1111 求職市場大數據',
    accent: 'violet',
    description: '企業不再只問「會不會用 AI 聊天」，而是在 JD 的「其他條件」與「工作內容」直接綁定產出效率與工作流改造。'
  },
  {
    id: 'pm-growth',
    label: '職缺 AI 化成長冠軍職類',
    value: '+263.1%',
    subValue: '專案／產品管理類（PM/PJM）',
    trend: '業務銷售 +247.8% ｜ 行銷 +165.4%',
    source: '104 人力銀行職類增幅統計',
    accent: 'emerald',
    description: '非純技術營運職成長速度全面超越傳統研發職，顯示市場最渴求能將 AI 落地至商業流程的跨域橋樑人才。'
  },
  {
    id: 'top-hard-skill',
    label: '企業最看重硬技能 Top 1',
    value: '流程自動化',
    subValue: '近 5 年需求暴增 +233%',
    trend: '超越單純文案生成，聚焦 n8n / Make / RPA',
    source: '104 & Cake / Yourator JD 條件統計',
    accent: 'cyan',
    description: '光會下 Prompt 不夠，企業開缺最重視將生成式 AI 串聯表單、API、資料庫與簽核流程的「端到端自動化能力」。'
  },
  {
    id: 'salary-premium',
    label: '新鮮人最高起薪溢價',
    value: '+69%',
    subValue: '財務會計類（Domain + AI 疊加）',
    trend: 'MIS / 營運門市亦高出中位數 50%~60%',
    source: '104 年輕族群薪資溢價調查',
    accent: 'amber',
    description: '含金量最高的策略並非砍掉重練轉當工程師，而是以原本的財會、製程、法務或行銷領域專業疊加 AI 自動化技能。'
  },
  {
    id: 'academic-penetration',
    label: '學術研究類 AI 滲透率',
    value: '33.7%',
    subValue: '每百個職缺有 33.7 個要求 AI 技能',
    trend: '僅次於製程規劃 (36.4%)，居非資訊職第 2',
    source: '104 非技術職 AI 化比例 & 大專徵才網',
    accent: 'rose',
    description: '台灣高教研究與校務專案高度依賴文獻探勘、統計編碼與計畫管考，大專教師與專案助理之 AI 職能已成剛性門檻。'
  }
];

export const GROWTH_BY_CATEGORY_CHART = [
  { category: '專案／產品管理 (PM)', growth: 263.1, group: '非工程營運職' },
  { category: '業務銷售／商務開發', growth: 247.8, group: '非工程營運職' },
  { category: '硬技能：流程自動化', growth: 233.0, group: '關鍵硬技能' },
  { category: '硬技能：預測分析', growth: 168.0, group: '關鍵硬技能' },
  { category: '數位行銷／企劃公關', growth: 165.4, group: '非工程營運職' },
  { category: '硬技能：自然語言處理', growth: 147.0, group: '關鍵硬技能' },
  { category: '全體 AI 關聯職缺平均', growth: 97.6, group: '市場基準' },
  { category: '台灣整體招募市場基準', growth: 22.9, group: '市場基準' }
];

export const PENETRATION_AND_PREMIUM_CHART = [
  { name: '製程規劃類', penetration: 36.4, premium: 42, note: '智慧工廠良率與 SOP 知識庫' },
  { name: '學術研究／高教專題', penetration: 33.7, premium: 35, note: '文獻探勘、統計腳本與計畫彙整' },
  { name: '品保／品管類 (QA/QC)', penetration: 28.0, premium: 38, note: 'AOI 異常分析與 8D 報告自動化' },
  { name: '財務／會計稽核類', penetration: 21.5, premium: 69, note: '新鮮人溢價冠軍：Excel/VBA/Copilot 對帳' },
  { name: '網管／系統維運 (MIS)', penetration: 26.8, premium: 58, note: '腳本自動化、資安防護與地端 LLM 部署' },
  { name: '數位行銷／視覺設計', penetration: 25.4, premium: 45, note: 'AIGC 多模態控圖與多版本 A/B 素材' }
];

export const JD_ANATOMY_SAMPLES: JdAnatomySample[] = [
  {
    id: 'sample-marketing',
    roleGroup: '行銷企劃職類',
    surfaceTitle: '品牌數位行銷企劃專員（職稱無 AI 字眼）',
    platformSource: '104 人力銀行 ／ Cake 常見實際職缺結構',
    illusionNote: '表面看似傳統社群與活動企劃，實則在內文要求一人抵三人的多模態 AI 內容產線。',
    hiddenFields: {
      responsibilities: [
        '負責 FB / IG / Threads / EDM 日常內容策劃，運用生成式 AI 進行多版本廣告文案改寫（A/B Testing）與短影音腳本開發。',
        '操作 Meta / Google Ads 並透過 AI 輔助快速解讀 GA4 投放數據報表、歸納競品動態摘要。',
        '執行官網部落格 SEO 與 GEO（生成式搜尋引擎優化）內容佈局。'
      ],
      toolsListed: ['GA4', 'Meta Ads', 'ChatGPT', 'Claude', 'Canva (Magic Studio)', 'CapCut (剪映)'],
      mustHave: [
        '並非「聽過 ChatGPT」，面試時須能具體展示如何設計結構化 Prompt 對齊品牌語調、去除「AI 罐頭感」。',
        '具備基本視覺審美與短影音網感，能獨立以 Canva AI / Midjourney 完成日常配圖。'
      ],
      niceToHave: [
        '曾利用 Make / Zapier / n8n 建立社群排程或競品輿情自動摘要流程者優先錄取。',
        '請附上「AI 協作前後產出效率或轉換率提升」之具體作品集。'
      ]
    },
    expertDecoding: '雇主真正考核的是「品牌語調控制力（Brand-Voice Prompting）」＋「圖文影音單兵閉環交付力」，純手寫慢產型企劃正快速失去面試機會。'
  },
  {
    id: 'sample-swe',
    roleGroup: '軟體工程職類',
    surfaceTitle: '資深全端／後端軟體工程師（職稱無 AI 字眼）',
    platformSource: 'Cake (CakeResume) ／ Yourator ／ 104 科技業職缺結構',
    illusionNote: '基本門檻仍考驗系統架構與資安底蘊，但預設開發工具鏈已全面轉向 Vibe Coding 與 RAG 串接。',
    hiddenFields: {
      responsibilities: [
        '負責核心 SaaS 平台微服務開發與 API 設計，運用現代 AI Coding 工具進行重構、自動化單元測試與跨檔案除錯。',
        '參與企業內部知識庫問答模組開發，串接第三方 LLM API 與向量資料庫。'
      ],
      toolsListed: ['TypeScript / Python', 'PostgreSQL (pgvector)', 'Cursor', 'GitHub Copilot', 'Claude Code'],
      mustHave: [
        '熟悉 AI-Assisted Development 工作流，具備嚴格的 Code Review 把關能力，能辨識 AI 生成程式碼之幻覺、效能瓶頸與資安漏洞。',
        '理解 RESTful API、JSON Schema 與非同步串流處理。'
      ],
      niceToHave: [
        '具備 RAG（檢索增強生成）、LangChain / Dify、Embedding 選型與 Token 成本優化實戰經驗大加分。',
        '曾於團隊建立 Cursor Rules / AI 協作開發規範者尤佳。'
      ]
    },
    expertDecoding: '工程師已從「純手刻語法的 Coder」轉型為「AI 系統導師（AI Orchestrator）」，不懂架構審查卻盲貼 AI 程式碼、或拒絕使用 AI 提效者皆會被淘汰。'
  },
  {
    id: 'sample-finance',
    roleGroup: '財務會計職類',
    surfaceTitle: '財務會計分析專員（新鮮人起薪溢價最高 +69%）',
    platformSource: '104 ／ 1111 上市櫃與外商財會職缺結構',
    illusionNote: '職稱最傳統，但一旦在「其他條件」具備自動化與 AI 報表協作能力，起薪立刻拉開顯著級距。',
    hiddenFields: {
      responsibilities: [
        '負責月結關帳、費用分攤檢核、預算執行差異分析與管理報表視覺化編製。',
        '協助優化財會對帳流程，減少跨系統（ERP 與 Excel）人工重複核對工時。'
      ],
      toolsListed: ['ERP (SAP/鼎新)', 'Excel 樞紐與進階函數', 'Microsoft 365 Copilot', 'Power BI', 'Power Automate'],
      mustHave: [
        '熟悉會計準則與稅務法規，具備極高數字敏感度與零容錯交叉查核習慣。',
        '能運用 AI 工具輔助撰寫複雜 Excel 公式、VBA 巨集或資料清洗邏輯。'
      ],
      niceToHave: [
        '曾使用 Power Automate 或 Python 自動化處理發票／單據核對與關帳報表者薪資從優核敘。',
        '具嚴格營業秘密保護意識，熟悉資料去識別化與企業封閉型 AI 規範。'
      ]
    },
    expertDecoding: '財會人員不需要自己背誦 VBA 語法，但必須懂得「精準描述對帳邏輯讓 AI 生成自動化腳本，並以會計專業驗算結果零誤差」。'
  },
  {
    id: 'sample-univ-staff',
    roleGroup: '大學校務與計畫行政',
    surfaceTitle: '大學高教深耕／研究中心／系所計畫專任助理',
    platformSource: '各大學官網徵才專區 ／ 104 ／ 行政院事求人實際公告彙整',
    illusionNote: '臺大、清大、政大、國北教大、元智等校近期徵才公告已直接將 NotebookLM、ChatGPT、Canva 寫入資格條件！',
    hiddenFields: {
      responsibilities: [
        '辦理教育部／國科會計畫行政事務（公文簽辦、經費核銷控管、跨處室協調與管考進度追蹤）。',
        '彙整跨年度計畫執行數據與文獻資料，撰寫計畫成果報告並製作簡報與活動宣傳圖卡。',
        '支援 AI 素養工作坊、教師社群活動籌辦與會議紀錄整理。'
      ],
      toolsListed: ['Word / Excel / PowerPoint', 'ChatGPT / Claude / Gemini', 'NotebookLM', 'Canva', 'Notion AI'],
      mustHave: [
        '學士或碩士以上學歷，熟悉公文書寫與電腦文書處理。',
        '熟悉生成式 AI 工具（如 ChatGPT、NotebookLM 等），能善用其輔助長篇文獻整理、會議摘要與資料分析。'
      ],
      niceToHave: [
        '具備 Canva 視覺排版即戰力（能獨立產出工作坊海報與成果懶人包）及雙語（EMI）行政書信溝通能力者尤佳。',
        '熟悉校務資料去識別化規範與行政院生成式 AI 參考指引。'
      ]
    },
    expertDecoding: '大學行政專案人力精簡但管考報告極為龐雜，能用 NotebookLM 建立零幻覺法規／成果庫、搭配 Canva 快速出圖的「AI 賦能型助理」成為各校搶手人才。'
  }
];

export const PLATFORM_COMPARISON = [
  {
    platform: '104 人力銀行',
    positioning: '全產業龍頭（上市櫃科技、製造傳產、服務業、大專校院主力）',
    whereAiHides: '集中於自由填寫之「其他條件」與「工作內容」；結構化「擅長工具」以 ChatGPT、Gemini、Copilot 為主。',
    topKeywords: '流程自動化 (+233%)、ChatGPT、Gemini、Copilot、Power Automate、Python、NLP',
    proofExpected: '經濟部「iPAS AI 應用規劃師」證照、機器人／自動化證照、具體量化節省工時之專案描述。'
  },
  {
    platform: '1111 人力銀行',
    positioning: '科技製造、傳產數位轉型（化工業、建築、倉儲物流、中小企業）',
    whereAiHides: '常見於傳產轉型職缺之「工作技能」與「加分條件」，強調舊職位升級 AI 協作與數據整合。',
    topKeywords: 'AI Agent（AI 代理人）、LLM 應用、SQL / Python 數據地基、資安合規、辦公自動化',
    proofExpected: '第三方電腦教育／資策會生成式 AI 實作證書、跨部門系統整合或 ERP 報表優化實績。'
  },
  {
    platform: 'Cake (原 CakeResume)',
    positioning: '外商、軟體 SaaS、AI-Native 團隊、數位行銷與跨域新世代人才',
    whereAiHides: '直接列於「必備條件 (Requirements)」與「加分條件 (Nice to Have)」，工具點名最前衛精準。',
    topKeywords: 'Cursor、Claude、n8n、Make、Dify、RAG、Midjourney、ComfyUI、Vibe Prototyping',
    proofExpected: '個人線上作品集（Portfolio）、GitHub Repo、自動化 Workflow 節點截圖或可互動 Demo 連結。'
  },
  {
    platform: 'Yourator',
    positioning: '台灣數位新創、網路電商、文創媒體、MarTech 與敏捷開發團隊',
    whereAiHides: '連實習生（BD Intern / 行銷實習）與 PM 職缺皆在「加分條件」要求 API / Webhook 與 AI 自動化串接。',
    topKeywords: 'n8n、Webhook、REST API、LangChain、Cursor、Midjourney、Runway / Kling、SEO/GEO',
    proofExpected: '高度自主學習力證明、曾獨立用 No-Code / AI 工具解決團隊重複性痛點的 Side Project。'
  },
  {
    platform: '大專校院徵才網 ／ 事求人',
    positioning: '教育部全國大專教師人才網、各大學人事室徵才專區、公部門計畫案',
    whereAiHides: '專任教師見於「學術專長／授課領域」；行政與計畫助理明列於「資格條件」之電腦與軟體能力項下。',
    topKeywords: '生成式 AI 跨域教學、NotebookLM、ChatGPT、Claude、Canva、校務研究 (IR)、雙語文書',
    proofExpected: '教師：AI 融入教學大綱與跨域研究論文／國科會計畫；職員：公文與長篇計畫報告高效彙整、視覺排版與個資合規意識。'
  }
];

export const JD_EVOLUTION_STAGES = [
  {
    stage: 'Stage 1｜2023 – 2024 上半年',
    title: '擅長工具欄「點名嘗鮮期」',
    badge: '表面加分',
    jdPattern: '在 JD 底部附註：「熟悉 ChatGPT 或 AI 繪圖工具尤佳」。',
    reality: '企業尚無標準工作流，僅期待員工自發用免費版 AI 加速寫文案或翻譯信件。'
  },
  {
    stage: 'Stage 2｜2024 下半年 – 2025',
    title: '其他／加分條件「工作流擴散期」',
    badge: '篩選分水嶺',
    jdPattern: '在加分條件明確指定：「具 Prompt 拆解邏輯，曾使用 Cursor / n8n / Make / Midjourney 控圖或自動化者優先面試」。',
    reality: '求職者開始出現兩極分化，能拿出自動化實績者獲得顯著面試邀約紅利與起薪溢價。'
  },
  {
    stage: 'Stage 3｜2026 現況主流',
    title: '工作內容與必備條件「系統落地標配期」',
    badge: '核心交付門檻',
    jdPattern: '直接寫入日常工作職責：「建置部門封閉式 RAG 知識庫、協同 AI Agent 管線交付多版本素材／程式碼，並確保零幻覺與資安合規」。',
    reality: '單純「會聊天問答」已無優勢；「領域專業（Domain Know-how）× 工作流自動化 × 品質審查問責」成為錄取鐵三角。'
  }
];
