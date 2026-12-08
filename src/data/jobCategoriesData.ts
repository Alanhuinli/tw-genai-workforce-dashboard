export interface ToolBadge {
  name: string;
  purpose: string;
}

export interface RadarMetric {
  subject: string;
  score: number;
  fullMark: number;
}

export interface JobCategoryAnalysis {
  id: string;
  name: string;
  shortName: string;
  iconName: string;
  highlightBadge: string;
  marketStat: string;
  commonTitlesNoAi: string[];
  jdBreakdown: {
    responsibilities: string[];
    toolsField: string[];
    mustHaveSkills: string[];
    niceToHaveBonus: string[];
  };
  coreCompetencies: {
    title: string;
    detail: string;
  }[];
  essentialTools: ToolBadge[];
  advancedBonusTools: ToolBadge[];
  radarProfile: RadarMetric[];
  interviewProof: string;
}

export const JOB_CATEGORIES: JobCategoryAnalysis[] = [
  {
    id: 'software-it',
    name: '軟體研發與資訊工程類',
    shortName: '軟體研發／MIS',
    iconName: 'Code2',
    highlightBadge: '月均缺額最大 (~2.7萬人)',
    marketStat: '軟體工程約 1.7 萬人＋工程研發約 1 萬人｜Vibe Coding 與 RAG 架構成標配',
    commonTitlesNoAi: [
      '前端工程師 (Frontend Engineer)',
      '後端／全端工程師 (Backend / Full-Stack)',
      '軟體測試工程師 (QA / SDET)',
      '系統維運／網管工程師 (MIS / DevOps)'
    ],
    jdBreakdown: {
      responsibilities: [
        '運用現代 AI 輔助開發工具進行跨檔案程式碼重構、自動化測試腳本生成與快速除錯，提升研發交付產能。',
        '串接 OpenAI / Anthropic / Gemini 等 LLM API，建置企業內部知識檢索（RAG）或客服對話 Agent 模組。',
        '監控 API Token 消耗成本、推論延遲（Latency）並防範提示詞注入（Prompt Injection）等資安風險。'
      ],
      toolsField: ['GitHub Copilot', 'Cursor', 'Claude Code', 'Python / TypeScript', 'Docker'],
      mustHaveSkills: [
        '熟悉 AI-Assisted Development 工作流，具備嚴謹架構設計與 Code Review 能力，絕不盲目複製含幻覺或資安漏洞之 AI 程式碼。',
        '熟悉 RESTful API、JSON Schema 結構化輸出（Structured Outputs）與版本控制。'
      ],
      niceToHaveBonus: [
        '具備 RAG 檢索增強生成架構、Embedding 模型選型及向量資料庫（pgvector / Milvus / Pinecone）實作經驗。',
        '熟悉 LangChain / LlamaIndex / Dify 開發框架，或具地端開源模型（vLLM / Ollama）部署經驗（MIS 職缺高薪加分）。'
      ]
    },
    coreCompetencies: [
      { title: 'AI 協作編程與架構把關力', detail: '從手刻語法轉向 Context 餵養、規格驅動開發與高強度安全性 Code Review。' },
      { title: '企業級 RAG 與 Agent 系統整合', detail: '解決文件切塊（Chunking）、混合檢索準確率、權限隔離與 Token 成本控制。' }
    ],
    essentialTools: [
      { name: 'Cursor', purpose: '跨檔案 AI 原生程式碼編輯與重構' },
      { name: 'GitHub Copilot', purpose: '企業合規 IDE 即時補全與 PR 審查' },
      { name: 'ChatGPT / Claude', purpose: '系統架構討論、Regex 與測試案例生成' }
    ],
    advancedBonusTools: [
      { name: 'Claude Code / Windsurf', purpose: '終端機與專案級自主代理開發' },
      { name: 'LangChain / LlamaIndex', purpose: 'LLM 應用與多步推理管線編排' },
      { name: 'Dify + pgvector / Milvus', purpose: '視覺化企業 RAG 知識庫與向量檢索' },
      { name: 'Ollama / vLLM', purpose: '企業內網地端開源模型私有化部署' }
    ],
    radarProfile: [
      { subject: '提示與上下文工程', score: 88, fullMark: 100 },
      { subject: '流程與API自動化', score: 92, fullMark: 100 },
      { subject: '抗幻覺與品質查核', score: 90, fullMark: 100 },
      { subject: '多模態視覺影音', score: 35, fullMark: 100 },
      { subject: 'RAG與系統架構', score: 96, fullMark: 100 },
      { subject: '資安與合規治理', score: 88, fullMark: 100 }
    ],
    interviewProof: '準備一個「結合 RAG 或 Tool Calling 的可運行 Side Project」，並能在白板／現場說明你如何透過 Cursor Rules 控制程式碼品質，以及如何評估檢索準確率。'
  },
  {
    id: 'pm-pjm',
    name: '產品管理與專案管理類',
    shortName: '產品／專案管理',
    iconName: 'Workflow',
    highlightBadge: '5年需求增幅 +263.1% 全場第1',
    marketStat: '月均需求翻升逾 3.6 倍｜最搶手的「業務痛點轉 AI 工作流」橋樑角色',
    commonTitlesNoAi: [
      '產品經理 (Product Manager, PM)',
      '專案經理 (Project Manager, PJM)',
      '數位轉型專案副理／專員',
      '商業營運流程企劃 (Business Operations)'
    ],
    jdBreakdown: {
      responsibilities: [
        '盤點跨部門（行銷、客服、營運、研發）高重複性作業痛點，規劃並落地生成式 AI 與低代碼自動化工作流。',
        '撰寫含 AI 模組之產品規格書（PRD），定義 System Prompt 邏輯、邊界防護條件與輸出品質驗收標準（Evals）。',
        '快速製作可互動產品原型（Interactive Prototype），縮短與利害關係人及工程團隊之溝通落差。'
      ],
      toolsField: ['Notion AI', 'ChatGPT', 'Claude', 'Jira / Confluence AI', 'Figma'],
      mustHaveSkills: [
        '具備極強的流程拆解能力（將模糊業務需求拆解為「輸入 → 判斷規則 → AI 處理 → 人工審核 → 輸出」節點）。',
        '理解 LLM 能力邊界（Context Window、幻覺風險、延遲與 API 成本結構）。'
      ],
      niceToHaveBonus: [
        '熟悉 n8n、Make、Zapier 等自動化平台，能獨立串接 Webhook / JSON / REST API 完成 PoC 概念驗證。',
        '曾使用 Cursor、v0、Claude Artifacts 或 Dify 快速打造出內部小工具並量化「節省工時」實績。'
      ]
    },
    coreCompetencies: [
      { title: 'Vibe Prototyping 快速原型驗證力', detail: '不需等待工程排程，半天內以自然語言生成可點擊互動的 UI 原型驗證商業假設。' },
      { title: '端到端業務流程重塑（Workflow Redesign）', detail: '不只用 AI 寫會議紀錄，而是重構整個跨部門資料流轉與自動化觸發機制。' }
    ],
    essentialTools: [
      { name: 'Claude (Artifacts)', purpose: '長篇 PRD 撰寫與一鍵生成互動介面原型' },
      { name: 'ChatGPT', purpose: '使用者訪談分析、競品矩陣與邊界情境發想' },
      { name: 'Notion AI', purpose: '專案進度知識庫、會議行動項自動派發' }
    ],
    advancedBonusTools: [
      { name: 'n8n / Make', purpose: '節點式跨系統 API 與 AI Agent 工作流串接' },
      { name: 'Dify / Coze', purpose: '免寫底層後端快速搭建企業級 RAG 與 Agent PoC' },
      { name: 'v0.dev / Lovable / Cursor', purpose: '自然語言生成高擬真前端互動原型' }
    ],
    radarProfile: [
      { subject: '提示與上下文工程', score: 92, fullMark: 100 },
      { subject: '流程與API自動化', score: 95, fullMark: 100 },
      { subject: '抗幻覺與品質查核', score: 85, fullMark: 100 },
      { subject: '多模態視覺影音', score: 65, fullMark: 100 },
      { subject: 'RAG與系統架構', score: 80, fullMark: 100 },
      { subject: '資安與合規治理', score: 82, fullMark: 100 }
    ],
    interviewProof: '展示一張你親手搭建的 n8n / Make / Dify 工作流架構圖與前後工時對比數據（例如：將每週客訴分類與派單工時從 12 小時降至 40 分鐘）。'
  },
  {
    id: 'marketing-ecom',
    name: '數位行銷、公關與電商營運類',
    shortName: '數位行銷／電商',
    iconName: 'Megaphone',
    highlightBadge: '5年需求增幅 +165.4% 居第3',
    marketStat: '月均缺額破 6,000 人｜從「單點寫文案」全面升級「多模態素材量產＋GEO 佈局」',
    commonTitlesNoAi: [
      '數位行銷企劃專員',
      '社群行銷小編 (Social Media Specialist)',
      '數位廣告投手 (Performance Marketer)',
      'SEO 內容行銷／品牌公關／電商營運專員'
    ],
    jdBreakdown: {
      responsibilities: [
        '運用生成式 AI 快速產出跨平台（IG / FB / Threads / TikTok / LINE / EDM）差異化文案與短影音分鏡腳本。',
        '協助廣告投放大量產出多切角 A/B 測試文案與視覺素材，並利用 AI 萃取投放報表洞察與受眾痛點。',
        '規劃官網 SEO 文章與新興 GEO（Generative Engine Optimization，讓品牌被 AI 搜尋優先引用）內容架構。'
      ],
      toolsField: ['ChatGPT', 'Claude', 'Canva', 'CapCut (剪映)', 'GA4 / Meta Ads'],
      mustHaveSkills: [
        '具備「去 AI 罐頭味」的提示詞控制與文案編修力，能將品牌 Persona 與受眾洞察餵入 Few-shot 範例。',
        '能獨立結合 AI 文案＋Canva / 基礎生圖＋短影音字幕工具完成高頻率社群交付。'
      ],
      niceToHaveBonus: [
        '熟悉 Midjourney 產品情境圖生成，或能以 Make / Zapier 自動化蒐集社群輿情與競品廣告庫。',
        '了解 Perplexity / ChatGPT Search / Gemini AI Overviews 之 GEO 內容結構優化邏輯。'
      ]
    },
    coreCompetencies: [
      { title: '品牌語調對齊工程（Brand-Voice Alignment）', detail: '建立專屬品牌詞庫與禁用詞規則，讓 AI 產出具備真人溫度與高點擊說服力。' },
      { title: '多模態行銷資產敏捷組裝', detail: '單人即可在數小時內完成「競品研究 → 企劃簡報 → 10 組 A/B 圖文 → 短影音初剪」。' }
    ],
    essentialTools: [
      { name: 'Claude / ChatGPT', purpose: '自然語感長短文案、活動企劃與 GA4 數據解讀' },
      { name: 'Canva (Magic Studio)', purpose: '社群圖卡批次排版、智慧去背與版面自動延展' },
      { name: 'CapCut (剪映 AI)', purpose: '短影音自動語音辨識上字幕、AI 配音與節奏剪輯' }
    ],
    advancedBonusTools: [
      { name: 'Midjourney', purpose: '高質感廣告主視覺概念圖與商品情境合成底圖' },
      { name: 'Perplexity / Gemini', purpose: '即時產業趨勢檢索、競品分析與 GEO 引用測試' },
      { name: 'Gamma', purpose: '行銷提案與結案報告簡報快速視覺化' },
      { name: 'Make / ManyChat AI', purpose: '社群留言自動互動導購與輿情彙整自動化' }
    ],
    radarProfile: [
      { subject: '提示與上下文工程', score: 94, fullMark: 100 },
      { subject: '流程與API自動化', score: 72, fullMark: 100 },
      { subject: '抗幻覺與品質查核', score: 75, fullMark: 100 },
      { subject: '多模態視覺影音', score: 92, fullMark: 100 },
      { subject: 'RAG與系統架構', score: 45, fullMark: 100 },
      { subject: '資安與合規治理', score: 70, fullMark: 100 }
    ],
    interviewProof: '在作品集中附上「Prompt 迭代過程＋AI 初稿 vs. 人工精修完稿＋實際貼文互動率／ROAS 成效數據」，證明你懂行銷策略而非只會一鍵複製。'
  },
  {
    id: 'design-media',
    name: '視覺設計、影視多媒體與遊戲美術類',
    shortName: '視覺設計／影音美術',
    iconName: 'Palette',
    highlightBadge: '可控式 AIGC 管線重塑作品集',
    marketStat: 'Cake / Yourator / 104 創意職缺高度指定 Midjourney、ComfyUI 與 AI 圖生影工作流',
    commonTitlesNoAi: [
      '商業平面／視覺設計師',
      '動態影像設計師／影音剪輯師',
      'UI / UX 產品介面設計師',
      '2D 遊戲美術／概念原畫師'
    ],
    jdBreakdown: {
      responsibilities: [
        '將 AIGC 圖像與動態生成工具融入商業設計管線，加速前期 Moodboard 提案、商攝背景合成與短影音視覺特效。',
        '確保生成素材符合品牌視覺識別（VI）一致性，並以傳統專業軟體（PS / AI / AE / PR）完成精修完稿。'
      ],
      toolsField: ['Photoshop (Adobe Firefly)', 'Illustrator', 'Figma', 'Midjourney', 'Premiere / AE'],
      mustHaveSkills: [
        '深厚構圖、光影、字體排印與色彩學底蘊（AI 時代審美判斷力與精修瑕疵能力比以往更關鍵）。',
        '熟悉生成式填色、無損擴圖、局部重繪（Inpainting）與智慧去背合成。'
      ],
      niceToHaveBonus: [
        '熟悉 ComfyUI / Stable Diffusion 節點式控圖工作流（ControlNet 骨架姿勢控制、IP-Adapter / LoRA 固定角色與畫風）。',
        '具備 AI 動態影片生成經驗（Runway、Kling 可靈、Veo、Sora）並熟知商用版權合規邊界。'
      ]
    },
    coreCompetencies: [
      { title: '可控式視覺生成（Controllable AIGC）', detail: '告別隨機抽卡，能精準鎖定人物特徵、商品透視角度、光影方向與多鏡頭連貫性。' },
      { title: '商用著作權合規與混合後製力', detail: '區分公關提案草圖與正式商用授權素材（如靈活運用 Adobe Firefly 合規模型結合手繪精修）。' }
    ],
    essentialTools: [
      { name: 'Adobe Firefly (Photoshop)', purpose: '商用版權安全之生成填色、擴圖與商業修圖整合' },
      { name: 'Midjourney', purpose: '最高美學水準之概念視覺、材質光影與分鏡發想' },
      { name: 'Figma AI', purpose: 'UI 元件自動命名、文案填充與設計系統快速探索' }
    ],
    advancedBonusTools: [
      { name: 'ComfyUI / Stable Diffusion', purpose: '節點式批次控圖、ControlNet 精準構圖與專屬 LoRA' },
      { name: 'Runway / Kling / Veo / Sora', purpose: '首尾幀控制圖生影片（I2V）與動態運鏡生成' },
      { name: 'ElevenLabs / Suno', purpose: '影片旁白情緒配音與免版稅配樂Demo生成' }
    ],
    radarProfile: [
      { subject: '提示與上下文工程', score: 86, fullMark: 100 },
      { subject: '流程與API自動化', score: 68, fullMark: 100 },
      { subject: '抗幻覺與品質查核', score: 82, fullMark: 100 },
      { subject: '多模態視覺影音', score: 99, fullMark: 100 },
      { subject: 'RAG與系統架構', score: 35, fullMark: 100 },
      { subject: '資安與合規治理', score: 84, fullMark: 100 }
    ],
    interviewProof: '作品集切勿只放單張 AI 算圖！請展示「同一角色／同一真實商品在不同場景下保持 100% 一致性並結合標準字排版的完整商業視覺系列稿」。'
  },
  {
    id: 'sales-bd-cs',
    name: '業務銷售、商務開發（BD）與客戶服務類',
    shortName: '業務開發／客服',
    iconName: 'Handshake',
    highlightBadge: '5年需求增幅 +247.8% 居第2',
    marketStat: '月均缺額逾 6,200 人｜B2B 情資研究自動化與智能客服 Prompt 營運需求暴增',
    commonTitlesNoAi: [
      'B2B 業務開發經理／工程師 (Account Executive / BD)',
      '海外市場商務開發專員 (Global BD)',
      '業務助理 (Sales Coordinator)',
      '客服營運專員／客戶成功經理 (CSM)'
    ],
    jdBreakdown: {
      responsibilities: [
        '運用 AI 搜尋研究工具快速剖析潛在企業客戶財報、產業動態與採購痛點，撰寫高度客製化之多語開發信與提案簡報。',
        '（客服／CSM）管理智能客服 Chatbot 知識庫，根據真實客訴紀錄調優 AI 應答腳本（Prompt）與真人轉接閾值。',
        '（業助）透過自動化工具加速報價單整理、訂單核對與客戶拜訪紀錄待辦追蹤。'
      ],
      toolsField: ['CRM (Salesforce/HubSpot)', 'ChatGPT', 'Perplexity', 'Teams / Meet AI', 'LINE OA 後台'],
      mustHaveSkills: [
        '能善用 AI 將零散客戶通話／會議紀錄快速轉化為精準的需求痛點摘要與跟進提案。',
        '具備判斷 AI 情資真偽之警覺心（避免拿錯誤客戶資訊去拜訪造成商譽受損）。'
      ],
      niceToHaveBonus: [
        '熟悉 n8n / Zapier / Make 自動化蒐集潛在客戶名單（Lead Generation）並寫入 CRM 者強力加分。',
        '具備智能客服後台 FAQ 語料標註、意圖分類與對話流程調優經驗。'
      ]
    },
    coreCompetencies: [
      { title: 'AI 商務情資深潛力（Sales Intelligence）', detail: '拜訪前 15 分鐘內完成客戶上下游供應鏈、近期法說會重點與競品切入點深度簡報。' },
      { title: '人機協作客服腳本營運', detail: '讓 AI 攔截 70% 標準重複詢問，真人專注處理高情緒價值與高客單價續約談判。' }
    ],
    essentialTools: [
      { name: 'Perplexity / Gemini Deep Research', purpose: '附真實來源連結之目標企業與海外市場深度調查' },
      { name: 'ChatGPT / DeepL Write', purpose: '跨國商務開發信客製化與道地外語商務潤飾' },
      { name: 'Teams Copilot / 會議逐字稿 AI', purpose: '客戶拜訪重點提取、異議分析與下一步行動追蹤' }
    ],
    advancedBonusTools: [
      { name: 'n8n / Make / Apify', purpose: '潛在名單自動爬取清洗與 CRM 跟進信觸發' },
      { name: 'Dify / 企業 Chatbot 後台', purpose: '智能客服 FAQ 知識庫維護與應答 Prompt 調優' },
      { name: 'Power Automate', purpose: '業助報價單、出貨通知與合約到期自動提醒' }
    ],
    radarProfile: [
      { subject: '提示與上下文工程', score: 85, fullMark: 100 },
      { subject: '流程與API自動化', score: 82, fullMark: 100 },
      { subject: '抗幻覺與品質查核', score: 84, fullMark: 100 },
      { subject: '多模態視覺影音', score: 58, fullMark: 100 },
      { subject: 'RAG與系統架構', score: 62, fullMark: 100 },
      { subject: '資安與合規治理', score: 78, fullMark: 100 }
    ],
    interviewProof: '分享你如何用 AI 建立「陌生開發前情資研究模板」提高開信回覆率，或如何重整客服 FAQ 知識庫讓智能客服解決率提升。'
  },
  {
    id: 'finance-legal',
    name: '財務會計、金融法遵與法務智財類',
    shortName: '財務會計／法務',
    iconName: 'Scale',
    highlightBadge: '新鮮人起薪溢價最高 +69%',
    marketStat: '零幻覺容忍度最高職類｜M365 Copilot、Excel 自動化與契約封閉比對成高薪關鍵',
    commonTitlesNoAi: [
      '財務分析師 (FP&A) ／ 會計專員',
      '內部稽核／風險管理／法遵專員',
      '企業法務專員／智財專利管理師'
    ],
    jdBreakdown: {
      responsibilities: [
        '運用進階 Excel、BI 與企業授權 AI 工具加速月底關帳對帳、費用異常偵測、財務預測模型與管理報表產製。',
        '（法務／法遵）運用封閉式文獻比對工具協助中英文商業契約初審、法規異動差異對照與專利前案檢索摘要。'
      ],
      toolsField: ['Excel (VBA / Power Query)', 'Microsoft 365 Copilot', 'Power BI', 'Power Automate', 'ERP'],
      mustHaveSkills: [
        '能透過自然語言驅動 AI 編寫複雜 Excel 函數、Power Query M 語言或 VBA 巨集，大幅縮短人工貼表核對時間。',
        '具備最高等級之資安合規與事實查核意識：未公開財報數據、客戶契約與營業秘密嚴禁輸入公開免費版模型。'
      ],
      niceToHaveBonus: [
        '熟悉 Power Automate Desktop（RPA）結合 AI 辨識發票／憑證並自動匯入會計系統。',
        '具備 Python (Pandas) 財務大數據稽核或企業私有 RAG 法規庫建置經驗。'
      ]
    },
    coreCompetencies: [
      { title: '確定性腳本生成而非依賴模型心算', detail: '絕不讓 LLM 直接心算加總財報數字，而是讓 AI 寫出可驗證的 Excel 公式／Python 腳本執行精確運算！' },
      { title: '封閉來源契約比對與機敏隔離', detail: '在零外洩環境下比對新版契約與標準範本之權利義務偏移，逐條回溯原始條款核實。' }
    ],
    essentialTools: [
      { name: 'Microsoft 365 Copilot', purpose: '企業租戶隔離環境下之 Excel 差異分析與 Word 合約比對' },
      { name: 'ChatGPT Enterprise / Team', purpose: '去識別化後撰寫 VBA 巨集、Power Query 與稅務法規摘要' },
      { name: 'Power BI', purpose: '財務經營儀表板與異常趨勢視覺化預警' }
    ],
    advancedBonusTools: [
      { name: 'Power Automate', purpose: '憑證 OCR 自動提取、請款簽核與逾期應收帳款自動催稽' },
      { name: 'NotebookLM (公開法規包)', purpose: '金管會最新函令、IFRS 公報與稅法條文零幻覺溯源查詢' },
      { name: 'Python (Pandas) + Copilot', purpose: '十萬筆級交易明細異常抽樣稽核自動化' }
    ],
    radarProfile: [
      { subject: '提示與上下文工程', score: 80, fullMark: 100 },
      { subject: '流程與API自動化', score: 88, fullMark: 100 },
      { subject: '抗幻覺與品質查核', score: 99, fullMark: 100 },
      { subject: '多模態視覺影音', score: 25, fullMark: 100 },
      { subject: 'RAG與系統架構', score: 65, fullMark: 100 },
      { subject: '資安與合規治理', score: 98, fullMark: 100 }
    ],
    interviewProof: '強調你遵循「不餵機敏數字、只讓 AI 寫自動化檢核公式／VBA 並經人工交叉複核」的合規工作流，展示縮短月結關帳天數的具體案例。'
  },
  {
    id: 'hr-admin',
    name: '人力資源（HR）與行政總務類',
    shortName: '人力資源／行政',
    iconName: 'Users',
    highlightBadge: '組織內部 AI 賦能核心推手',
    marketStat: '從「表單庶務處理者」轉型為「人才職能對齊與內部知識庫架構者」',
    commonTitlesNoAi: [
      '招募管理師／人資專員 (HR Generalist / Recruiter)',
      '教育訓練與組織發展專員 (HRD / L&D)',
      '高階主管秘書／營運行政總務專員'
    ],
    jdBreakdown: {
      responsibilities: [
        '運用生成式 AI 撰寫高吸引力職缺 JD、設計結構化行為面試（STAR）題庫並輔助履歷亮點初篩對齊。',
        '將公司內部規章、差勤福利辦法與新人手冊建置為內部 AI 問答知識庫，減少重複行政諮詢。',
        '快速將各部門專業知識轉化為微課程簡報、內訓測驗題與會議決議追蹤表。'
      ],
      toolsField: ['ChatGPT', 'Notion AI', 'Microsoft 365 Copilot', 'Gamma', 'Canva'],
      mustHaveSkills: [
        '具備優異的文書結構化與跨部門溝通能力，能以 AI 快速完成會議紀要、雙語公告與制度草案。',
        '嚴守求職者與員工個人資料保護法（PDPA），嚴禁將含身分證／薪資清冊之履歷直接投入未授權外部 AI，並能覺察 AI 篩選偏見。'
      ],
      niceToHaveBonus: [
        '曾規劃或執行企業內部「員工生成式 AI 工作坊／數位轉型內訓」經驗者大加分。',
        '能運用 Power Automate / Google Workspace 自動化處理入職通知、問卷統計與表單簽核提醒。'
      ]
    },
    coreCompetencies: [
      { title: '職能模型對齊與去偏見招募輔助', detail: '用 AI 萃取高績效人才職能特徵並設計客觀評分表，同時堅持真人最終面談判斷。' },
      { title: '組織隱性知識萃取與微教材量產', detail: '訪談資深同仁後，透過 AI 快速將錄音逐字稿轉為標準 SOP 手冊與新人培訓簡報。' }
    ],
    essentialTools: [
      { name: 'ChatGPT / Claude', purpose: 'JD 優化、STAR 面試題庫設計、勞動法規草案梳理' },
      { name: 'NotebookLM / Notion AI', purpose: '員工手冊、福委規章與內訓講義封閉式問答庫' },
      { name: 'Gamma / Canva', purpose: '新人訓簡報、雇主品牌社群圖卡與內部公告視覺化' }
    ],
    advancedBonusTools: [
      { name: 'M365 Copilot / Gemini Workspace', purpose: '企業內網信件、會議逐字稿與差勤統計表安全協作' },
      { name: 'Power Automate', purpose: 'On-boarding 新人報到任務清單與表單自動派發' },
      { name: '104 / 1111 企業端 AI 媒合工具', purpose: '精準搜尋職缺內文技能標籤與被動人才邀約' }
    ],
    radarProfile: [
      { subject: '提示與上下文工程', score: 86, fullMark: 100 },
      { subject: '流程與API自動化', score: 75, fullMark: 100 },
      { subject: '抗幻覺與品質查核', score: 84, fullMark: 100 },
      { subject: '多模態視覺影音', score: 74, fullMark: 100 },
      { subject: 'RAG與系統架構', score: 64, fullMark: 100 },
      { subject: '資安與合規治理', score: 92, fullMark: 100 }
    ],
    interviewProof: '準備一份你設計的「新人入職 FAQ 知識庫架構」或「運用 AI 將內訓講義開發時間縮短 60% 的實作範本」。'
  },
  {
    id: 'manufacturing-scm',
    name: '製造製程、品保品管與供應鏈採購類',
    shortName: '製造製程／品保採購',
    iconName: 'Factory',
    highlightBadge: '製程 AI 滲透率 36.4% 非資訊職第1',
    marketStat: '品保品管 AI 滲透率亦達 28%｜台灣製造業護國神山群與傳產全面搶奪「懂產線＋懂 AI 自動化」人才',
    commonTitlesNoAi: [
      '製程規劃／製程整合工程師 (Process Engineer)',
      '品保／品管工程師 (QA / QC / Reliability)',
      '生管／物管／採購供應鏈管理師 (PMC / Procurement)',
      '智慧製造／工業工程師 (IE / CIM)'
    ],
    jdBreakdown: {
      responsibilities: [
        '結合產線生產數據與 AI 工具進行良率異常根因分析、輔助產出標準化 8D 改善報告與 FMEA 失效模式檢索。',
        '將歷年機台維修紀錄與製程 SOP 結構化匯入廠內私有知識庫，加速新進工程師異常排查效率。',
        '（採購／生管）自動化處理多語供應商交期催稽、BOM 表與報價單差異比對及庫存水位預警。'
      ],
      toolsField: ['SPC / Minitab', 'Excel VBA / Python', 'Power BI', 'Power Automate', '廠內私有 LLM'],
      mustHaveSkills: [
        '紮實製程／品管／供應鏈領域知識（Domain Know-how），能判斷 AI 統計歸納是否符合真實物理與產線機理。',
        '能運用 AI 輔助編寫數據清洗與視覺化腳本（Python / VBA），且嚴守廠區機密參數不出內網（Air-gapped / 私有雲規範）。'
      ],
      niceToHaveBonus: [
        '持有經濟部「iPAS AI 應用規劃師」認證或機器人／自動化工程師相關證照（104 製造業熱門指定證照前兩名）。',
        '具 AOI 視覺檢測模型標註協作或廠內 RAG 維修專家系統導入經驗。'
      ]
    },
    coreCompetencies: [
      { title: '產線經驗數位化與異常知識庫（RAG）轉化', detail: '把老師傅腦中的機台故障排查經驗與歷年 8D 報告轉化為可檢索的結構化語料。' },
      { title: '供應鏈單據與製程報表自動化', detail: '用 RPA + AI 消除每日跨 ERP 抄寫良率日報與催料信的低效人工。' }
    ],
    essentialTools: [
      { name: '廠內私有 LLM / ChatGPT 企業版', purpose: '8D 客訴改善報告英文撰擬、SOP 摘要與 Python/VBA 腳本生成' },
      { name: 'Power BI + Excel Copilot', purpose: '產線良率即時看板、SPC 管制圖異常趨勢解讀' }
    ],
    advancedBonusTools: [
      { name: 'Power Automate (含 AI Builder)', purpose: '供應商出貨單／檢驗報告 OCR 自動辨識入帳與異常通報' },
      { name: '廠內私有 RAG 知識庫 (Dify/地端)', purpose: '完全斷網／內網環境下之機台維修手冊與歷史異常檢索' },
      { name: 'Python (Scikit-learn/Pandas)', purpose: '製程參數關聯探勘與預防性維護預測分析' }
    ],
    radarProfile: [
      { subject: '提示與上下文工程', score: 76, fullMark: 100 },
      { subject: '流程與API自動化', score: 90, fullMark: 100 },
      { subject: '抗幻覺與品質查核', score: 94, fullMark: 100 },
      { subject: '多模態視覺影音', score: 42, fullMark: 100 },
      { subject: 'RAG與系統架構', score: 78, fullMark: 100 },
      { subject: '資安與合規治理', score: 95, fullMark: 100 }
    ],
    interviewProof: '考取「iPAS AI 應用規劃師」證照提升履歷搜尋排名，並準備「如何在不外洩廠內參數前提下，利用自動化腳本或結構化知識庫縮短異常排查時間」之案例。'
  }
];
