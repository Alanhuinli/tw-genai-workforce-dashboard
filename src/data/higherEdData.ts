export interface CampusJobEvidence {
  institution: string;
  unitAndRole: string;
  exactCriteriaQuote: string;
  coreToolsNamed: string[];
  category: '專任／專案教師' | '研究／計畫助理' | '校務／圖資／教發職員';
}

export interface FacultyPillar {
  id: string;
  title: string;
  subtitle: string;
  statTag: string;
  painPoints: string[];
  competencies: {
    name: string;
    description: string;
    closedLoopSop: string[];
  }[];
  toolGroups: {
    groupName: string;
    tools: { name: string; usage: string }[];
  }[];
  ethicsAndRedLines: string[];
}

export interface StaffOfficeBlueprint {
  id: string;
  officeName: string;
  rolesIncluded: string;
  painPointSummary: string;
  beforeAfterWorkflow: {
    taskName: string;
    beforeManual: string;
    afterAiWorkflow: string;
    timeSavedBadge: string;
  }[];
  recommendedTools: { name: string; scenario: string }[];
  complianceRedLine: string;
}

export interface ToolDirectoryItem {
  name: string;
  category: '通用對話與長文推理' | '封閉知識庫與學術檢索' | '工作流自動化與 Agent' | 'AI 編程與快速原型' | '視覺控圖與簡報排版' | '動態影音與語音生成' | '企業辦公與數據 BI';
  coreStrength: string;
  fitCorporate: '核心必備' | '進階加分' | '特定職類';
  fitFaculty: '核心必備' | '進階加分' | '選用輔助';
  fitStaff: '核心必備' | '進階加分' | '資安管控選用';
  dataSafetyTip: string;
}

export const HIGHER_ED_POLICIES = [
  {
    title: '教育部 TAICA（臺灣大專院校人工智慧學程聯盟）跨域擴張',
    tag: '國家高教政策',
    detail: '自 113 學年度啟動並擴展至逾 63 所大專校院，打破校際與科系藩籬（涵蓋探索應用、自然語言、視覺技術、工業應用與資安），促使非資電系所（人文、商管、設計、教育）教師亦須具備 AI 融入專業課程與雙師協作素養。'
  },
  {
    title: '行政院及教育部「生成式 AI 參考指引」四大鐵律',
    tag: '校園治理底線',
    detail: '① 自主判斷與最終問責（AI 僅為輔助，產出須人工查證）；② 機敏與個資零外洩（嚴禁輸入機密公文、未公開考題、學生個資成績與未發表敏感研究數據）；③ 學術倫理透明揭露；④ 尊重智慧財產權與查核偏見。'
  },
  {
    title: '學術研究職類 AI 滲透率高達 33.7%（非資訊職第 2 名）',
    tag: '104 徵才實證',
    detail: '大專院校徵聘新進助理教授、博士後研究員與專任助理時，已將「系統性文獻 AI 探勘、R/Python 統計腳本協作、長篇計畫報告跨檔彙整」列為實質篩選門檻。'
  }
];

export const REAL_CAMPUS_RECRUITMENT_EVIDENCE: CampusJobEvidence[] = [
  {
    institution: '國立臺灣大學（土木系 BIM 研究中心等單位）',
    unitAndRole: '計畫行政／專案助理',
    exactCriteriaQuote: '資格條件除熟悉 Office 與 Google Workspace 外，明確列載「熟悉生成式 AI 工具（如 ChatGPT、Notion AI）為加分條件」，協助研究資料整理、雙語聯繫與專案行政。',
    coreToolsNamed: ['ChatGPT', 'Notion AI', 'Google Workspace'],
    category: '研究／計畫助理'
  },
  {
    institution: '國立清華大學（校內研究中心／教學發展相關計畫）',
    unitAndRole: '計畫專任助理／教學科技人員',
    exactCriteriaQuote: '資格條件明列「電腦能力佳，願意且擅長運用 AI 工具（如 ChatGPT、NotebookLM 等）整理跨年度資料與文獻摘要」，支援工作坊與教材開發。',
    coreToolsNamed: ['NotebookLM', 'ChatGPT', 'AI 助教平台'],
    category: '研究／計畫助理'
  },
  {
    institution: '元智大學 ／ 東區 AI 資源中心（國立臺東大學）',
    unitAndRole: '圖書資訊服務處 AI 中心行政人員／專任助理',
    exactCriteriaQuote: '資格條件直接要求「具生成式 AI 工具應用經驗（如 ChatGPT、NotebookLM 等）」，工作內容涵蓋推動校務及教學 AI 工具導入、辦理教育訓練工作坊與跨單位預算管考。',
    coreToolsNamed: ['ChatGPT', 'NotebookLM', '雲端協作與簡報工具'],
    category: '校務／圖資／教發職員'
  },
  {
    institution: '國立政治大學 ／ 國立臺灣師範大學（教發中心／數位學習組）',
    unitAndRole: '科技助理／數位業務與計畫助理',
    exactCriteriaQuote: '資格條件要求「熟悉數位教學工具、海報視覺設計（如 Canva）、AI 應用及資料結構化整理能力」，負責中心社群推廣、AI 應用諮詢與數位教材支援。',
    coreToolsNamed: ['Canva', 'ChatGPT', '數位教學平台'],
    category: '校務／圖資／教發職員'
  },
  {
    institution: '國立臺北教育大學 ／ 臺北市立大學（系所國科會與教育部計畫）',
    unitAndRole: '專任研究／專案助理 & 跨域新聘專任教師',
    exactCriteriaQuote: '助理職缺明列「熟悉 AI 生成工具（ChatGPT、Claude、Gemini、NotebookLM），善用其輔助資料分析或教材開發」；新聘專任教師則將「生成式人工智慧跨域教學與研究」納入授課專長條件。',
    coreToolsNamed: ['ChatGPT', 'Claude', 'Gemini', 'NotebookLM'],
    category: '專任／專案教師'
  },
  {
    institution: '靜宜大學 ／ 國立臺灣科技大學 ／ 國立臺灣師範大學（各學院徵聘師資）',
    unitAndRole: '資訊、設計、商管、地科等系所專任／專案教師',
    exactCriteriaQuote: '於教育部全國大專教師人才網公告中，除傳統資訊系所外，地球科學、數位科技設計與管理學院均明文將「具備生成式 AI、資料科學與跨域課程設計能力」列為優先考量項目。',
    coreToolsNamed: ['Generative AI 課程設計', 'Python / R 資料科學', 'LLM 跨域研究'],
    category: '專任／專案教師'
  }
];

export const FACULTY_PILLARS: FacultyPillar[] = [
  {
    id: 'faculty-teaching',
    title: '一、教學創新與評量重構維度（Teaching）',
    subtitle: '從「防堵學生用 AI 作弊」全面轉型為「人機協作學習設計師與 AI 助教架構者」',
    statTag: '課程大綱 AI 規範與評量改革已成各校教發中心核心指標',
    painPoints: [
      '傳統回家申論作業與讀書心得極易被學生用 LLM 一鍵代寫，失去鑑別度。',
      '大班授課或跨域選修（如 TAICA 學程）學生先備知識落差大，課後重複性基礎問答耗盡教師心力。',
      '製作互動式視覺化教材與多難度練習題庫耗時過長。'
    ],
    competencies: [
      {
        name: '1. 抗 AI 代寫之「過程導向評量重構力」（Assessment Redesign）',
        description: '設計 AI 無法單獨完成、必須結合學生高階批判思考、在地實地田野調查或即時口頭答辯的評量機制，並於教學大綱（Syllabus）訂定清晰的「生成式 AI 使用紅綠燈與揭露規範」。',
        closedLoopSop: [
          '在 Syllabus 明訂哪些作業「禁用」、「限用（需附 Prompt 對話連結與揭露聲明）」或「必用 AI 協作」。',
          '將作業改為「讓 AI 先生成初稿 → 學生負責找出 AI 的 3 個邏輯漏洞／幻覺並附上真實學術文獻佐證修正」。',
          '搭配 Claude / ChatGPT 快速產製精細的 Rubric（多維度評量尺規）與課堂即時情境思辨題。'
        ]
      },
      {
        name: '2. 零幻覺「封閉式課程 AI 助教」建置能力',
        description: '將教師自編講義、指定教科書授權章節與課程規定匯入封閉式 RAG 環境，打造不會超出課綱亂答的 24 小時專屬學習助教。',
        closedLoopSop: [
          '使用 NotebookLM 匯入本學期週次講義 PDF，一鍵產出課前導讀 FAQ、詞彙表與雙人對談 Podcast 音訊供學生通勤預習。',
          '運用校內 LMS AI 助教模組、Dify 或 Claude Projects 設定蘇格拉底式引導 System Prompt（「不直接給學生程式碼／標準答案，而是反問提示引導學生自己推導」）。'
        ]
      },
      {
        name: '3. 互動模擬微教材快速開發（Vibe Teaching Materials）',
        description: '即使非資工系教師，也能透過自然語言生成課堂可即時拖拉參數的動態模擬網頁（如經濟供需曲線、統計抽樣分布、化學反應或力學視覺化）。',
        closedLoopSop: [
          '在 Claude Artifacts 或 Gemini Canvas 輸入教學概念與公式，3 分鐘生成互動式 HTML 圖表嵌回課程簡報。',
          '結合 Gamma / Canva 快速將純文字講義轉化為結構清晰的視覺化投影片。'
        ]
      }
    ],
    toolGroups: [
      {
        groupName: '封閉教材導讀與專屬 AI 助教',
        tools: [
          { name: 'NotebookLM', usage: '上傳指定講義與文獻，零幻覺溯源問答＋生成課前導讀語音對談' },
          { name: 'Claude Projects / Custom GPTs', usage: '設定「蘇格拉底式引導教學法」不直接洩漏解答的課程助教' },
          { name: '校內 LMS AI 助教 / Dify', usage: '結合校內帳號權限控管之全班 24 小時課業輔導機器人' }
        ]
      },
      {
        groupName: '教案評量設計與互動教材呈現',
        tools: [
          { name: 'Claude (含 Artifacts)', usage: '細膩 Rubric 評分尺規設計＋免寫程式生成課堂互動模擬小網頁' },
          { name: 'ChatGPT / Gemini', usage: '多難度情境題庫設計、跨領域個案改寫與課堂破冰活動發想' },
          { name: 'Gamma / Canva', usage: '課程大綱一鍵轉現代化簡報、教學資訊圖表快速排版' }
        ]
      }
    ],
    ethicsAndRedLines: [
      '嚴禁將「學生未匿名之作業原文與成績評語」直接丟入公開免費版模型批改（違反個資法與受教評量公平性）。',
      '严禁單憑「AI 偵測器（AI Detector）」高誤判率分數直接判定學生作弊零分，應以口頭答辯與創作歷程紀錄綜合認定。',
      '上傳第三方教科書 PDF 至公開雲端平台前須確認合理使用與著作權授權範圍。'
    ]
  },
  {
    id: 'faculty-research',
    title: '二、高嚴謹度學術研究維度（Research）',
    subtitle: '以「零幻覺引用查核閉環」駕馭大規模文獻探勘、統計程式協作與國際期刊寫作',
    statTag: '學術研究職類 AI 滲透率 33.7%｜對幻覺容忍度為 0%',
    painPoints: [
      '跨領域研究初期面對數千篇英文文獻，人工篩選與萃取研究設計極度耗時。',
      '通用型聊天機器人極易「一本正經捏造不存在的論文標題、作者與假 DOI」，一旦誤引直接重創學術聲譽。',
      '非資工背景學者撰寫 R / Python / MATLAB 複雜統計模型或資料視覺化腳本門檻高。'
    ],
    competencies: [
      {
        name: '1. 系統性文獻探勘與研究缺口（Research Gap）結構化定位',
        description: '揚棄用普通聊天框問文獻的危險習慣，改用直連真實學術資料庫（Semantic Scholar / OpenAlex / PubMed）之研究型 AI 工具進行矩陣式比對。',
        closedLoopSop: [
          '以 Elicit / Perplexity (Academic) / Gemini Deep Research 檢索真實論文，自動抽取各篇之「樣本規模、自變項／依變項、統計方法與研究限制」成比較表。',
          '透過 ResearchRabbit / Connected Papers 展開引文網路圖譜，並以 Scite.ai 確認該關鍵文獻在後續研究是被「實證支持」還是「遭到反駁」。'
        ]
      },
      {
        name: '2. 嚴格的「抗幻覺與引用真實性查核能力」（Citation Auditing）',
        description: '建立「AI 僅能用來檢索線索與整理已下載之真實 PDF，絕不直接採信 AI 憑空生成的參考文獻列表」之實驗室鐵律。',
        closedLoopSop: [
          '將確認真實下載之 30~50 篇核心期刊 PDF 匯入 NotebookLM，要求每一句文獻回顧綜合論述皆須附帶原始 PDF 段落引註座標。',
          '投稿前逐筆核對 Zotero / EndNote 書目之 DOI、年份、頁碼與原文論點是否 100% 吻合（防止二次曲解引用）。'
        ]
      },
      {
        name: '3. 統計分析／模擬程式碼協作與國際期刊合規潤飾',
        description: '利用 AI IDE 加速實驗數據清理、統計檢定與出版級圖表繪製，並在國際出版商（Nature / Elsevier / IEEE / APA）倫理框架下精準潤飾英文論述與審稿回覆信（Rebuttal Letter）。',
        closedLoopSop: [
          '以去識別化結構樣本請 Cursor / GitHub Copilot 撰寫可重現（Reproducible）之 R (ggplot2) 或 Python 統計腳本，本機離線跑完真實敏感數據。',
          '運用 Claude / Writefull / Paperpal 針對英文初稿進行學術語氣精煉與 Reviewer 尖銳提問之結構化逐點回覆草擬，並於論文 Acknowledgments / Methods 依規撰寫 AI 輔助潤飾揭露聲明。'
        ]
      }
    ],
    toolGroups: [
      {
        groupName: '真實學術資料庫檢索與引文圖譜',
        tools: [
          { name: 'Elicit / Consensus', usage: '直連逾 2 億篇真實學術論文，批次萃取研究方法與實驗數據矩陣' },
          { name: 'Scite.ai', usage: '智慧引文查核：辨識某篇論文被後人「支持、提及或反駁」之上下文' },
          { name: 'Perplexity (Academic) / Gemini Deep Research', usage: '跨學科前沿議題大規模深度綜述與即時來源標註' },
          { name: 'ResearchRabbit', usage: '視覺化文獻共引網路，發掘容易遺漏的關鍵奠基論文' }
        ]
      },
      {
        groupName: '統計編程協作與學術英文潤飾',
        tools: [
          { name: 'Cursor / GitHub Copilot', usage: '自然語言協作撰寫 Python / R / MATLAB 統計模型與高解析出版圖表' },
          { name: 'NotebookLM', usage: '匯入已確認真實之 PDF 文獻包進行跨篇方法論對照與精準溯源' },
          { name: 'Writefull / Paperpal / Claude', usage: '銜接 Overleaf (LaTeX) 與 Word 之專業學術英文語法精修與邏輯檢查' }
        ]
      }
    ],
    ethicsAndRedLines: [
      '【最高學倫紅線】國際期刊嚴禁將任何生成式 AI 列為共同作者（Co-author），且嚴禁以 AI 捏造、美化或篡改實驗數據與顯微影像。',
      '【同儕審查保密紅線】擔任期刊審稿人（Reviewer）或國科會計畫審查委員時，**絕對禁止**將受審之未發表手稿或計畫書上傳至外部 AI 生成審稿意見（嚴重違反保密倫理）。',
      '【人體試驗 IRB 紅線】含受試者隱私之醫療／心理訪談原始逐字稿，必須經完全去識別化且獲 IRB 規範許可之本地端環境始得處理。'
    ]
  },
  {
    id: 'faculty-service',
    title: '三、產學合作、大型計畫撰寫與實驗室治理維度（Grants & Service）',
    subtitle: '加速國科會／教育部教學實踐研究計畫構思，打造不斷層的研究團隊知識庫',
    statTag: '有效縮短跨領域計畫書前期架構收斂與結案報告彙整 50% 以上工時',
    painPoints: [
      '每年撰寫國科會專題計畫、教育部教學實踐研究計畫與產學合作提案，行政格式與效益指標繁瑣。',
      '碩博士生每兩年畢業輪替，實驗室儀器操作 SOP、Codebase 與踩坑經驗經常隨畢業而斷層流失。'
    ],
    competencies: [
      {
        name: '1. 競爭型研究計畫架構對齊與亮點提煉',
        description: '運用 AI 輔助檢視研究計畫初稿是否完整扣合徵求重點（如研究原創性、研究方法可行性、預期學術與社會影響力指標）。',
        closedLoopSop: [
          '將歷年公開獲補助計畫摘要趨勢與教育部／國科會徵求說明書匯入 NotebookLM，檢核自身研究設計之邏輯缺口（核心創新點仍由學者親自原創撰寫）。',
          '針對產學合作企業痛點，快速將艱深學術語言轉譯為企業決策者易懂的商業價值簡報（Pitch Deck）。'
        ]
      },
      {
        name: '2. 實驗室／研究團隊「活體知識傳承庫」建置',
        description: '帶領研究生將每週 Meeting 紀錄、實驗失敗排查筆記與程式碼註解結構化沉澱為團隊內部 AI 知識庫。',
        closedLoopSop: [
          '利用 Notion AI 或地端部署知識庫收錄實驗室歷屆論文、儀器 SOP 與常見 Bug 解法，讓新生入學第一週即可透過問答快速上手。'
        ]
      }
    ],
    toolGroups: [
      {
        groupName: '計畫構思輔助與團隊知識治理',
        tools: [
          { name: 'NotebookLM / Notion AI', usage: '實驗室歷年 SOP 傳承庫、跨年度計畫成果彙整與徵求重點對照' },
          { name: 'Claude / Gamma', usage: '將學術研究成果快速轉譯為產學媒合商業提案簡報與甘特圖架構' }
        ]
      }
    ],
    ethicsAndRedLines: [
      '涉及產學合作廠商尚未公開之專利配方、製程參數或營業秘密，嚴禁上傳任何公有雲 AI 平台。',
      '申請國科會／教育部計畫時，應遵循各部會最新「研究誠信與生成式 AI 使用指引」，核心研究構想與撰述須確保研究者原創問責。'
    ]
  }
];

export const STAFF_CORE_COMPETENCIES = [
  {
    num: '01',
    title: '去識別化公文與百頁計畫報告跨檔彙整力',
    desc: '先嚴格遮蔽個資與機敏經費，再以封閉式文獻工具跨檔案提煉高教深耕／教育部管考報告摘要、會議決議追蹤表與公文簽呈草稿。'
  },
  {
    num: '02',
    title: '校務研究 (IR) 數據清洗與 Excel / VBA 自動化',
    desc: '免背程式語法，以精準自然語言驅動 AI 生成複雜 Excel 跨表公式（XLOOKUP/QUERY）、VBA 巨集與數千筆學生質性問卷語意分類。'
  },
  {
    num: '03',
    title: '繁複校內外法規之零幻覺 RAG 問答庫建置',
    desc: '將最新學則、抵免辦法與經費核銷支給標準 PDF 匯入 NotebookLM 或校內 Dify，打造附帶條文頁碼出處的師生自助問答助手。'
  },
  {
    num: '04',
    title: 'EMI 雙語化校園專業行政文書轉譯力',
    desc: '將選課公告、姊妹校 MOU 與國際生簽證須知精準轉化為符合英美高教行政慣用語（Higher Ed Terminology）之雙語文件。'
  },
  {
    num: '05',
    title: '輕量化活動企劃與多媒體視覺即戰力',
    desc: '單兵運用 AI 文案＋Canva Magic Studio 快速完成學術研討會、招生說明會海報、成果懶人包圖卡與社群短影音字幕。'
  }
];

export const STAFF_OFFICES_BLUEPRINT: StaffOfficeBlueprint[] = [
  {
    id: 'office-academic',
    officeName: '教務處 ＆ 各系所辦公室',
    rolesIncluded: '註冊組、課務組、招生試務人員、系辦行政秘書／助教',
    painPointSummary: '每逢選課、學分抵免、轉系雙主修與畢業審查季，大量學生重複詢問相同學則條文；中英文課程大綱格式檢核與教務會議紀錄工作量極大。',
    beforeAfterWorkflow: [
      {
        taskName: '學分抵免與學則法規諮詢',
        beforeManual: '人工翻閱數十頁 PDF 學則與各系規定逐一回覆信件／電話（每件 10~15 分鐘）',
        afterAiWorkflow: '將最新學則與各系抵免辦法匯入 NotebookLM / 校內 FAQ Bot，秒級定位精確條號與頁碼供職員複核回覆',
        timeSavedBadge: '節省 75% 重複諮詢工時'
      },
      {
        taskName: '排課衝堂與畢業學分試算表公式檢核',
        beforeManual: '人工以肉眼比對多個 Excel 分頁，極易漏看特殊選修認列條件',
        afterAiWorkflow: '提供「空白欄位結構範本」請 ChatGPT / M365 Copilot 撰寫複合條件驗證公式與 VBA 高亮異常清單於本機執行',
        timeSavedBadge: '報表核對提速 4 倍'
      }
    ],
    recommendedTools: [
      { name: 'NotebookLM', scenario: '建立零幻覺之校內學則、選課辦法與教師升等法規檢索庫' },
      { name: 'M365 Copilot (Excel) / ChatGPT', scenario: '生成複雜跨表檢核公式、系務／教務會議逐字稿轉正式紀錄草稿' }
    ],
    complianceRedLine: '【個資絕對紅線】嚴禁將含學生姓名、學號、身分證號、聯絡電話與歷年成績單原始檔上傳至任何未經校方簽署企業級隔離協議之公有雲 AI；入學考試未公開命題試卷嚴禁接觸任何連網 AI。'
  },
  {
    id: 'office-ctld',
    officeName: '教學發展中心（CTLD）＆ 數位學習組',
    rolesIncluded: '教師專業發展專案人員、數位教材科技助理、TA 培訓專員',
    painPointSummary: '需密集舉辦全校教師 AI 賦能工作坊、產出大量操作懶人包、活動宣傳海報與成果影音，並第一線解答教師數位教學工具疑問。',
    beforeAfterWorkflow: [
      {
        taskName: 'AI 教學工作坊企劃、宣傳海報與課後精華懶人包',
        beforeManual: '外包設計或人工慢慢排版海報、重聽 2 小時錄影手打重點講義（耗時 2~3 天）',
        afterAiWorkflow: '錄影音軌自動轉逐字稿 → Claude 提煉結構化教學步驟懶人包 → Canva AI / Gamma 30 分鐘生成系列圖卡與簡報',
        timeSavedBadge: '產出效率提升 5 倍'
      }
    ],
    recommendedTools: [
      { name: 'Canva (Magic Studio)', scenario: '研習海報、社群懶人包圖卡與電子報快速視覺設計（政大／臺師大徵才指定）' },
      { name: 'Claude / ChatGPT + Gamma', scenario: '工作坊議程設計、教學指引手冊編纂與簡報一鍵排版' },
      { name: 'CapCut (剪映) / Whisper', scenario: '教師研習錄影自動上精準中英字幕與精華短片剪輯' }
    ],
    complianceRedLine: '中心對外發布之 AI 生成示範圖像與教材應主動標註「由生成式 AI 輔助產製」，作為全校著作權與透明揭露之標竿示範。'
  },
  {
    id: 'office-ir-sprout',
    officeName: '校務研究辦公室（IR）＆ 高教深耕計畫辦公室',
    rolesIncluded: 'IR 資料分析師、高教深耕管考專案經理、校務企劃人員',
    painPointSummary: '須整合教育部校務基本資料庫、新生註冊率、休退學預警、畢業流向與數萬筆教學評鑑質性回饋，並彙整全校各單位子計畫撰寫數百頁高教深耕成果報告。',
    beforeAfterWorkflow: [
      {
        taskName: '全校數千筆學生開放式問卷／教學評鑑質性文本分析',
        beforeManual: '人工逐筆閱讀貼標籤分類（耗時數週且標準不一）',
        afterAiWorkflow: '經去識別化與 k-匿名處理後，運用地端 LLM 或 Python + API 自動進行主題聚類（Topic Modeling）、正負向情緒分析與改進建議提取',
        timeSavedBadge: '數週壓縮至 2 小時'
      },
      {
        taskName: '高教深耕跨處室百頁管考成果報告彙整',
        beforeManual: '各子計畫繳交格式不一之 Word 檔，專案經理熬夜人工統整摘要與 KPI 達成率',
        afterAiWorkflow: '以 NotebookLM / Claude 統一萃取各子計畫「量化 KPI 達成值、質性亮點個案與待改善項目」，統一文風並生成高層決策儀表板摘要',
        timeSavedBadge: '彙整工時減少 65%'
      }
    ],
    recommendedTools: [
      { name: 'Cursor / ChatGPT (輔助 R/Python/SQL)', scenario: '校務數據清洗、休退學邏輯迴歸預測腳本與視覺化圖表生成' },
      { name: 'Power BI + 地端開源 LLM', scenario: '零外洩環境下之校務治理互動儀表板與質性問卷語意診斷' },
      { name: 'NotebookLM / Claude', scenario: '跨年度教育部計畫管考指標對齊與大型成果報告書統整' }
    ],
    complianceRedLine: '【IR 資料治理紅線】校務基本資料庫涉及敏感個資與小樣本系所識別風險，必須嚴格執行 PDPA 去識別化、雜湊遮蔽與 k-匿名化（或全程於校內地端伺服器運算），嚴禁將原始明細表上傳外部雲端。'
  },
  {
    id: 'office-student-admissions',
    officeName: '學務處 ＆ 招生事務辦公室',
    rolesIncluded: '招生策略企劃、生輔組、課外活動組、職涯發展中心人員',
    painPointSummary: '少子化下招生宣傳必須精準打中高中生社群語感；學務端獎助學金、就學貸款、宿舍申請與職涯履歷健檢業務高度集中於開學與畢業季。',
    beforeAfterWorkflow: [
      {
        taskName: '高中生分眾招生圖文／短影音企劃與 FAQ 應答',
        beforeManual: '傳統公文式招生簡章高中生不想看；招生季電話與私訊塞爆辦公室',
        afterAiWorkflow: '將各系特色與出路餵入 AI 轉譯為高中生 IG / Threads 短影音腳本與懶人包，並於招生官網部署 Dify 24h 招生簡章問答機器人',
        timeSavedBadge: '攔截 70% 基本重複私訊'
      }
    ],
    recommendedTools: [
      { name: 'ChatGPT / Claude + Canva AI', scenario: '科系亮點轉譯高中生社群貼文、Open House 校園開放日活動企劃' },
      { name: '校內 Dify / LINE OA 智能客服', scenario: '招生簡章時程、宿舍申請、獎助學金資格 24 小時精準溯源問答' },
      { name: '104 / Cake AI 履歷健檢協作', scenario: '職涯中心輔導應屆畢業生對齊業界 JD 優化履歷與模擬面試' }
    ],
    complianceRedLine: '【特種敏感個資紅線】學生心理諮商輔導紀錄、性別平等事件調查、校安通報個案及中低收入戶弱勢補助名冊，**100% 絕對禁止**輸入任何外部 AI 工具！'
  },
  {
    id: 'office-rd-grants',
    officeName: '研發處、產學合作處 ＆ 國科會／教育部計畫專任助理',
    rolesIncluded: '研究推動組、產學育成經理、各院系教授實驗室／計畫專任助理',
    painPointSummary: '需隨時追蹤國科會、教育部、經濟部數十種補助案徵求要點變更、協助教師檢核申請資格與經費編列基準，並處理繁瑣產學合約與核銷。',
    beforeAfterWorkflow: [
      {
        taskName: '最新部會補助計畫徵求要點差異比對與公告',
        beforeManual: '人工逐字比對今年與去年數十頁徵求手冊差異，耗時且易漏看新增限制條款',
        afterAiWorkflow: '將新舊兩年度徵求 PDF 同時放入 NotebookLM，一鍵產出「今年新增規定、經費編列上限異動與校內截止日提醒懶人包」發送全校教師',
        timeSavedBadge: '法規比對由 1 天縮至 20 分鐘'
      }
    ],
    recommendedTools: [
      { name: 'NotebookLM', scenario: '國科會／教育部各類計畫徵求手冊與經費支給標準精準比對（清大／國北教大徵才點名）' },
      { name: 'Perplexity / Gemini', scenario: '協助產學媒合前快速調查合作企業背景與產業技術趨勢' },
      { name: 'Notion AI / ChatGPT', scenario: '多項計畫案里程碑追蹤、會議紀錄與中英文成果摘要撰擬' }
    ],
    complianceRedLine: '教師尚未申請專利之研發成果技術揭露書、產學合作企業保密協議（NDA）標的內容，嚴禁上傳公有雲模型。'
  },
  {
    id: 'office-international-emi',
    officeName: '國際事務處 ＆ 雙語教育推動中心（EMI）',
    rolesIncluded: '國際交流專案人員、境外生輔導員、華語中心與 EMI 計畫助理',
    painPointSummary: '每日需與歐美日及新南向（越南、印尼等）姊妹校往返大量外文信件、草擬雙語合作備忘錄（MOU），並將全校行政表單轉為道地英文與多國語言。',
    beforeAfterWorkflow: [
      {
        taskName: '境外生入學／簽證／居留證多國語言指引與姊妹校英文公文',
        beforeManual: '人工中翻英耗時且易出現中式英文，非英語系（如越南語／印尼語）溝通困難',
        afterAiWorkflow: '建立「大學官方雙語專有名詞對照表（Glossary）」餵給 Claude / DeepL Write，秒級產出符合國際高教禮儀之英文信函與越／印多語生活指引',
        timeSavedBadge: '跨語文書效率提升 5 倍'
      }
    ],
    recommendedTools: [
      { name: 'Claude / DeepL Write', scenario: '結合校方專有名詞表進行高品質學術外交信函、MOU 初稿與雙語法規潤飾' },
      { name: 'Teams / Google Meet 即時翻譯與紀要', scenario: '跨國姊妹校線上會議即時雙語字幕與英文會議紀錄自動生成' },
      { name: 'Canva 多語批次排版', scenario: '一鍵將中文校園生活安全須知圖卡轉換為英、越、印、日多語版本' }
    ],
    complianceRedLine: '境外生護照影本、居留證號、財力證明與入出境異常紀錄處理時須嚴格遮蔽個資，不得將證件照片直接上傳外部免費 AI 辨識。'
  },
  {
    id: 'office-general-finance-hr',
    officeName: '總務處、主計室（會計室）＆ 人事室',
    rolesIncluded: '採購營繕人員、主計審核員、出納、人事任免與教育訓練專員',
    painPointSummary: '受《政府採購法》或私校採購規範、教育部經費核銷規定高度約束；各系所助理常因發票抬頭、差旅費標準填錯導致主計室反覆退件重審；人事室需規劃全校教職員數位轉型培訓。',
    beforeAfterWorkflow: [
      {
        taskName: '經費核銷常見退件原因自助檢核與採購招標文件初檢',
        beforeManual: '主計與採購同仁每天花大量時間電話解釋「講座鐘點費內外聘標準、印刷費核銷附件規定」',
        afterAiWorkflow: '將《教育部補助及委辦經費核銷要點》與校內退件 Top 30 案例建成校內封閉檢索助手，讓系所送件前先行 AI 自檢；人事室用 AI 設計分級職能培訓課綱',
        timeSavedBadge: '降低 40% 核銷退補件率'
      }
    ],
    recommendedTools: [
      { name: 'Microsoft 365 Copilot / 校內封閉 AI', scenario: '租戶隔離下之人事差勤／預算執行率 Excel 複雜公式生成與招標規範比對' },
      { name: 'Power Automate', scenario: '定期契約到期提醒、財產盤點通知與教職員研習時數自動統計派發' },
      { name: 'NotebookLM (僅放公開法規)', scenario: '政府採購法公開條文、勞基法與教育部公開支給標準查詢' }
    ],
    complianceRedLine: '【行政院指引最高機密紅線】教職員工薪資清冊、考績獎懲、教評會升等審查投票紀錄、採購案底價與投標廠商機敏資料，**全面禁止**輸入任何外部生成式 AI！'
  },
  {
    id: 'office-library-it',
    officeName: '圖書資訊處（圖書館 ＋ 計算機與資訊網路中心）',
    rolesIncluded: '系統開發／網管工程師、資安管理師、學科指導館員',
    painPointSummary: '計中肩負全校 AI 算力／私有模型建置、校務系統串接與防範資安外洩重任；圖書館館員則需轉型教導全校師生如何合法使用學術 AI 檢索並辨識假文獻。',
    beforeAfterWorkflow: [
      {
        taskName: '校園私有安全 AI 閘道建置與館藏學術 AI 素養推廣',
        beforeManual: '各處室各自買個人帳號風險難控；學生拿 ChatGPT 虛構書目來圖書館找書卻查無此書',
        afterAiWorkflow: '計中以地端開源模型（Llama/Gemma）搭配 Dify / Open WebUI 架設「校內零外洩 AI 平台」供行政處理敏感業務；圖書館開設 Elicit / Scite 與書目真偽查證必修微課程',
        timeSavedBadge: '建立全校合規安全護城河'
      }
    ],
    recommendedTools: [
      { name: 'Ollama / vLLM + Dify / Open WebUI', scenario: '架設校內私有雲／地端 LLM 與處室專屬 RAG 知識庫平台' },
      { name: 'Cursor / GitHub Copilot', scenario: '校務資訊系統維護、API 串接與資安腳本自動化開發' },
      { name: 'Elicit / Scite.ai / EndNote & Zotero', scenario: '圖書館學科館員指導師生進行真實文獻檢索與引文稽核' }
    ],
    complianceRedLine: '須落實校內 AI 平台之 RBAC（角色權限控管）、API 呼叫日誌稽核與防範 Prompt Injection 越權存取跨處室資料庫。'
  }
];

export const THREE_WAY_COMPARISON_RADAR = [
  { dimension: '商業變現與速度導向', corporate: 95, faculty: 45, staff: 55 },
  { dimension: '跨系統流程自動化 (n8n/API)', corporate: 90, faculty: 50, staff: 68 },
  { dimension: '抗幻覺與引文溯源嚴謹度', corporate: 78, faculty: 100, staff: 92 },
  { dimension: '長篇法規／文獻跨檔綜合力', corporate: 72, faculty: 96, staff: 94 },
  { dimension: '多模態圖文簡報即戰力', corporate: 84, faculty: 75, staff: 85 },
  { dimension: '個資／學倫／公文合規約束', corporate: 82, faculty: 98, staff: 99 }
];

export const THREE_WAY_TABLE = [
  {
    aspect: '首要核心價值目標',
    corporate: '商業變現、降本增效、縮短產品上市與交付週期（ROI 決策）',
    faculty: '知識原創突破、高階思辨育才、研究方法與實證嚴謹度',
    staff: '校務行政減負、法規核銷零失誤、計畫管考達標與師生服務品質'
  },
  {
    aspect: '徵才條件最看重的 AI 能力',
    corporate: '跨系統工作流自動化（n8n / Make / Copilot）＋本業產出倍增實績',
    faculty: '抗幻覺學術文獻探勘、抗代寫課程評量重構、R/Python 統計編程協作',
    staff: '去識別化長篇計畫／公文彙整（NotebookLM）、IR/Excel 公式自動化、EMI 雙語與 Canva 視覺'
  },
  {
    aspect: '對 AI「幻覺」的容忍度',
    corporate: '中～低（行銷發想容忍度高；程式碼與財會報表須人工 Review）',
    faculty: '絕對為零（捏造單筆假 DOI 引文或篡改數據即構成嚴重違反學術倫理）',
    staff: '極低（學則抵免學分、招生簡章資格、教育部核銷標準不容許答錯任何條款）'
  },
  {
    aspect: '主力工具生態偏好',
    corporate: '商業 SaaS、AI IDE（Cursor / Copilot）、節點自動化（n8n / Make）與 AIGC（Midjourney / ComfyUI）',
    faculty: '真實學術檢索 AI（Elicit / Scite / Perplexity Academic）、NotebookLM、長邏輯模型（Claude）與 Writefull',
    staff: '封閉文獻溯源與高整合辦公工具（NotebookLM、ChatGPT/Claude、M365 Copilot、Canva、校內地端 Dify）'
  },
  {
    aspect: '最高合規與倫理紅線',
    corporate: '客戶個資保護、企業營業秘密不外洩、AIGC 素材商用著作權授權',
    faculty: '論文 AI 輔助透明揭露聲明、嚴禁未發表同儕審稿上傳外部 AI、IRB 受試者保護',
    staff: '行政院生成式 AI 參考指引、機密公文與採購底價禁令、學生個資成績與諮商紀錄絕對隔離'
  }
];

export const TOOL_DIRECTORY: ToolDirectoryItem[] = [
  {
    name: 'ChatGPT (Plus / Team / Enterprise)',
    category: '通用對話與長文推理',
    coreStrength: '台灣職缺點名率第 1；全能文案、企劃構思、Excel/Python 腳本生成與多模態語音視覺互動',
    fitCorporate: '核心必備',
    fitFaculty: '核心必備',
    fitStaff: '核心必備',
    dataSafetyTip: '免費／個人版預設可能用於訓練（需手動關閉）；企業與學校處理內部文件應採 Team/Enterprise/Edu 版並先去識別化。'
  },
  {
    name: 'Claude (Projects & Artifacts)',
    category: '通用對話與長文推理',
    coreStrength: '中文與學術英文語感最自然少罐頭味；超長上下文閱讀與 Artifacts 一鍵生成互動教學／產品原型網頁',
    fitCorporate: '核心必備',
    fitFaculty: '核心必備',
    fitStaff: '核心必備',
    dataSafetyTip: '極適合教師製作課堂互動模擬網頁與職員統整去識別化百頁計畫書。'
  },
  {
    name: 'Google Gemini (含 Deep Research & Workspace)',
    category: '通用對話與長文推理',
    coreStrength: '104 熱門指定工具前 3 名；超長百萬 Token 多模態理解、Deep Research 深度聯網研究報告與 Google Docs/Sheets 原生整合',
    fitCorporate: '核心必備',
    fitFaculty: '核心必備',
    fitStaff: '核心必備',
    dataSafetyTip: '大專校院若具 Google Workspace for Education 授權，可於管理員合規設定下安全協作。'
  },
  {
    name: 'NotebookLM',
    category: '封閉知識庫與學術檢索',
    coreStrength: '僅根據使用者上傳之 PDF/文件回答並標註精確段落出處，大幅消除幻覺，支援生成雙人導讀語音 Podcast',
    fitCorporate: '進階加分',
    fitFaculty: '核心必備',
    fitStaff: '核心必備',
    dataSafetyTip: '清大、國北教大、元智等校徵才直接點名！最適合建立學則法規庫、計畫要點比對與教師課程專屬導讀庫（仍勿放入機密個資）。'
  },
  {
    name: 'Perplexity AI (含 Academic 模式)',
    category: '封閉知識庫與學術檢索',
    coreStrength: '即時聯網搜尋並逐句附上真實來源網址與學術論文引用，取代傳統大海撈針式關鍵字搜尋',
    fitCorporate: '進階加分',
    fitFaculty: '核心必備',
    fitStaff: '進階加分',
    dataSafetyTip: '適合市場競品研究、產學企業背景調查與前沿文獻初探，重要引文仍須點開原始連結核實。'
  },
  {
    name: 'Elicit / Consensus / Scite.ai',
    category: '封閉知識庫與學術檢索',
    coreStrength: '專為學術研究打造，直連逾 2 億篇真實期刊論文，自動萃取研究方法表格並檢核引文支持／反駁脈絡',
    fitCorporate: '特定職類',
    fitFaculty: '核心必備',
    fitStaff: '資安管控選用',
    dataSafetyTip: '杜絕通用 LLM 虛構假 DOI 的最佳防線，大學教師與碩博生研究必備。'
  },
  {
    name: 'n8n / Make / Zapier',
    category: '工作流自動化與 Agent',
    coreStrength: '視覺化節點串接 Webhook、表單、信箱、CRM 與 LLM API，實現跨系統 24 小時自動執行工作流',
    fitCorporate: '進階加分',
    fitFaculty: '選用輔助',
    fitStaff: '進階加分',
    dataSafetyTip: '對應 104 企業硬技能第 1 名「流程自動化 (+233%)」；n8n 支援自架（Self-hosted）於企業或大學內網，保障資料主權。'
  },
  {
    name: 'Dify / Ollama (地端私有 RAG)',
    category: '工作流自動化與 Agent',
    coreStrength: '開源視覺化 LLM Agent 與 RAG 知識庫開發平台，可結合地端模型架設於企業或校園私有伺服器',
    fitCorporate: '進階加分',
    fitFaculty: '進階加分',
    fitStaff: '資安管控選用',
    dataSafetyTip: '大學圖資處與製造／金融業建置「資料不出內網」智能客服與內部法規機器人之首選架構。'
  },
  {
    name: 'Cursor / GitHub Copilot / Claude Code',
    category: 'AI 編程與快速原型',
    coreStrength: '全專案上下文理解、跨檔案重構、單元測試與統計分析腳本（Python / R / TypeScript）高效生成',
    fitCorporate: '核心必備',
    fitFaculty: '進階加分',
    fitStaff: '資安管控選用',
    dataSafetyTip: '不僅軟體工程師必備，大學量化研究學者與校務研究（IR）人員用來寫 R / Python 統計與清洗腳本效率極高。'
  },
  {
    name: 'Microsoft 365 Copilot & Power Automate',
    category: '企業辦公與數據 BI',
    coreStrength: '深度嵌入 Excel、Word、PowerPoint、Teams 與 Windows RPA 流程自動化，具備企業級租戶資安隔離',
    fitCorporate: '核心必備',
    fitFaculty: '選用輔助',
    fitStaff: '核心必備',
    dataSafetyTip: '財會、人資、總務主計與大型企業行政在合規架構下處理報表公式與簽核自動化之主力工具。'
  },
  {
    name: 'Canva (Magic Studio) / Gamma',
    category: '視覺控圖與簡報排版',
    coreStrength: '低門檻快速將文字大綱轉為高品質簡報、研習海報、社群懶人包圖卡與多語系排版轉換',
    fitCorporate: '核心必備',
    fitFaculty: '核心必備',
    fitStaff: '核心必備',
    dataSafetyTip: '台灣行銷小編、大學教發中心與系所專案助理徵才高頻指定即戰力工具。'
  },
  {
    name: 'Midjourney / ComfyUI / Adobe Firefly',
    category: '視覺控圖與簡報排版',
    coreStrength: '商業概念主視覺生成、節點式角色／構圖精準控制（ControlNet/LoRA）與 Photoshop 商用合規生成填色',
    fitCorporate: '特定職類',
    fitFaculty: '選用輔助',
    fitStaff: '資安管控選用',
    dataSafetyTip: '商業正式出版與品牌廣告務必留意模型商用授權條款（Adobe Firefly 具明確商用版權保障）。'
  },
  {
    name: 'Runway / Kling / Veo / CapCut AI',
    category: '動態影音與語音生成',
    coreStrength: '首尾幀控制圖生影片（I2V）、高擬真動態運鏡以及短影音自動語音辨識上字幕剪輯',
    fitCorporate: '特定職類',
    fitFaculty: '選用輔助',
    fitStaff: '進階加分',
    dataSafetyTip: '處理真實人物肖像動態須取得當事人授權並嚴守零人臉失真與防深偽（Deepfake）倫理規範。'
  },
  {
    name: 'Writefull / Paperpal / DeepL Write',
    category: '通用對話與長文推理',
    coreStrength: '專攻國際期刊學術英文語法精修（銜接 LaTeX / Word）與高精準度跨國商務／高教雙語文書潤飾',
    fitCorporate: '進階加分',
    fitFaculty: '核心必備',
    fitStaff: '進階加分',
    dataSafetyTip: '大學教師投稿 SCI / SSCI 期刊與國際事務處撰擬 EMI 英文公文、MOU 之專業利器。'
  }
];

export const MATURITY_LEVELS = [
  {
    level: 'L1',
    name: '結構化提示與查證層（基礎門檻）',
    tagline: '已經不是加分項，而是所有白領與教職員的數位讀寫基本功',
    capabilities: [
      '掌握角色、背景脈絡、限制條件與輸出格式（Few-shot）之結構化 Prompt 設計。',
      '具備強烈「去識別化」習慣（絕不貼入個資與機密）與人工事實查核能力。'
    ],
    representativeTools: 'ChatGPT、Claude、Gemini、DeepL Write'
  },
  {
    level: 'L2',
    name: '封閉知識庫與多模態協作層（職場與校園即戰力）',
    tagline: '目前大專校院專案助理與一般企業專員徵才最核心的錄取標準',
    capabilities: [
      '能以 NotebookLM / Projects 建立「零幻覺封閉來源知識庫」處理長篇法規、文獻與計畫書。',
      '能驅動 AI 生成正確的 Excel 跨表公式／VBA，並結合 Canva / Gamma 快速完成圖文簡報交付。'
    ],
    representativeTools: 'NotebookLM、Elicit、M365 Copilot、Canva AI、Gamma'
  },
  {
    level: 'L3',
    name: '跨系統工作流自動化與 Agent 串接層（高薪溢價分水嶺）',
    tagline: '創造 50%~69% 薪資溢價、在 Cake / Yourator / 104 脫穎而出的關鍵能力',
    capabilities: [
      '能拆解部門重複性 SOP，運用 n8n / Make / Power Automate / Dify 串聯表單、API、資料庫與 LLM。',
      '（工程／研究／IR）能以 Cursor / Copilot 協作開發可重現之統計分析管線或 RAG 檢索服務。'
    ],
    representativeTools: 'n8n、Make、Power Automate、Dify、Cursor、Python/R + AI'
  },
  {
    level: 'L4',
    name: '領域知識治理與組織架構重塑層（專家、主管與教授核心價值）',
    tagline: 'AI 無法取代的人類頂層職能：定義問題、把關倫理、設計評量與問責決策',
    capabilities: [
      '以深厚 Domain Know-how 判斷 AI 產出之專業真偽、設計抗代寫之高階教學評量或高 ROI 商業模式。',
      '制定處室／企業之 AI 品質檢核標準（Evaluation）、PDPA 個資去識別化流程與地端資安治理架構。'
    ],
    representativeTools: '地端私有 LLM 治理架構、校務／企業 AI 指引與評估體系（Evals & Governance）'
  }
];
