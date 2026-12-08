import React, { useState, useMemo } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Legend,
  Tooltip
} from 'recharts';
import {
  GitCompare,
  Compass,
  CheckSquare,
  Square,
  Sparkles,
  Search,
  ShieldCheck,
  TrendingUp
} from 'lucide-react';
import {
  THREE_WAY_COMPARISON_RADAR,
  THREE_WAY_TABLE,
  TOOL_DIRECTORY,
  MATURITY_LEVELS
} from '../data/higherEdData';

type TargetRoleType = 'corporate' | 'faculty' | 'staff';

interface DiagnosticQuestion {
  id: string;
  level: 'L1' | 'L2' | 'L3' | 'L4';
  points: number;
  text: string;
}

const DIAGNOSTIC_QUESTIONS: DiagnosticQuestion[] = [
  {
    id: 'q1',
    level: 'L1',
    points: 12,
    text: '我已養成「先去識別化（移除個資、學號、客戶機密）」後，再以包含角色、背景與格式範例（Few-shot）的結構化提示詞驅動 AI。'
  },
  {
    id: 'q2',
    level: 'L1',
    points: 12,
    text: '我對 AI 產出保持批判查證習慣，絕不盲目複製未經核實的數據、法條或參考文獻 DOI。'
  },
  {
    id: 'q3',
    level: 'L2',
    points: 13,
    text: '我會使用 NotebookLM、Claude Projects 或 Elicit 建立「封閉來源知識庫」，進行長篇 PDF 法規、文獻或百頁計畫書的零幻覺溯源統整。'
  },
  {
    id: 'q4',
    level: 'L2',
    points: 13,
    text: '我能利用自然語言請 AI 撰寫複雜 Excel 函數、VBA 巨集或基礎 R/Python 資料清理腳本，而非讓 LLM 直接心算數字。'
  },
  {
    id: 'q5',
    level: 'L2',
    points: 12,
    text: '我能結合多模態工具（如 Canva AI、Gamma、Claude Artifacts 或可控式生圖）獨立快速完成高品質簡報、海報圖卡或互動教學／產品原型。'
  },
  {
    id: 'q6',
    level: 'L3',
    points: 13,
    text: '我曾拆解重複性工作流程，運用 n8n、Make、Power Automate 或 Dify 串聯表單、信箱、API 與 AI 建立自動化工作流（AI Workflow）。'
  },
  {
    id: 'q7',
    level: 'L3',
    points: 13,
    text: '我能在團隊／課堂中建置專屬 AI 助教或內部 FAQ 問答機器人（RAG），顯著減少 50% 以上重複諮詢或開發工時。'
  },
  {
    id: 'q8',
    level: 'L4',
    points: 12,
    text: '我能結合自身深厚領域專業（Domain Know-how），制定部門／課程之 AI 品質評估標準（Rubric / Evals）、抗代寫評量或資安合規指引。'
  }
];

const ROLE_ROADMAPS: Record<
  TargetRoleType,
  { label: string; d30: string; d60: string; d90: string }
> = {
  corporate: {
    label: '企業職場專業人員／主管',
    d30: '建立個人高頻任務 Prompt 範本庫與去識別化清單；熟練以 Claude / M365 Copilot 將週報、會議紀錄與 Excel 公式撰寫提速 3 倍。',
    d60: '挑選部門 1 項最耗時的跨系統重複作業，以 n8n / Make / Power Automate 或 Dify 建立自動化 PoC 工作流並記錄前後節省工時。',
    d90: '將實作成果整理成量化作品集（問題 → 工作流架構 → 節省工時／提升轉換率），考取 iPAS AI 應用規劃師證照，爭取專案主導權或高薪轉職溢價。'
  },
  faculty: {
    label: '大學專任／專案教師與研究學者',
    d30: '全面切換至 Elicit / Scite.ai / Perplexity Academic 進行真實文獻探勘；於課程大綱增訂「生成式 AI 使用紅綠燈與透明揭露聲明規範」。',
    d60: '選定一門授課科目，將講義匯入 NotebookLM 建立零幻覺導讀庫與課前 Podcast，並用 Claude Artifacts 開發 1~2 個課堂互動模擬小網頁。',
    d90: '重構一項抗代寫過程導向期末評量（可轉化申請教育部教學實踐研究計畫！）；實驗室建立 Cursor + R/Python 可重現統計管線與 Citation Auditing 查核閉環。'
  },
  staff: {
    label: '大學行政職員／校務 IR／計畫專任助理',
    d30: '落實行政院指引去識別化規範；將處室常用公開法規（學則、抵免、教育部經費核銷要點）匯入 NotebookLM 建立秒級條文檢索庫。',
    d60: '運用 ChatGPT / Copilot 生成跨表核對 Excel 公式與 VBA 巨集解決選課／核銷／IR 報表痛點；結合 Canva AI / Gamma 建立活動海報與簡報快速產線。',
    d90: '協同圖資處於校內封閉平台（如地端 Dify）部署處室 24 小時師生多語 FAQ 問答機器人，大幅降低開學與招生季重複電話私訊負擔。'
  }
};

export const ComparisonAndDiagnosticTab: React.FC = () => {
  const [toolSearch, setToolSearch] = useState<string>('');
  const [toolCategoryFilter, setToolCategoryFilter] = useState<string>('全部類別');
  const [targetRole, setTargetRole] = useState<TargetRoleType>('staff');
  const [checkedIds, setCheckedIds] = useState<string[]>(['q1', 'q2']);

  const toggleQuestion = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const totalScore = useMemo(() => {
    return DIAGNOSTIC_QUESTIONS.filter((q) => checkedIds.includes(q.id)).reduce(
      (acc, q) => acc + q.points,
      0
    );
  }, [checkedIds]);

  const currentMaturity = useMemo(() => {
    if (totalScore >= 80) return MATURITY_LEVELS[3];
    if (totalScore >= 55) return MATURITY_LEVELS[2];
    if (totalScore >= 28) return MATURITY_LEVELS[1];
    return MATURITY_LEVELS[0];
  }, [totalScore]);

  const categories = [
    '全部類別',
    '通用對話與長文推理',
    '封閉知識庫與學術檢索',
    '工作流自動化與 Agent',
    'AI 編程與快速原型',
    '視覺控圖與簡報排版',
    '動態影音與語音生成',
    '企業辦公與數據 BI'
  ];

  const filteredTools = useMemo(() => {
    return TOOL_DIRECTORY.filter((t) => {
      const matchCat = toolCategoryFilter === '全部類別' || t.category === toolCategoryFilter;
      const q = toolSearch.trim().toLowerCase();
      const matchText =
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.coreStrength.toLowerCase().includes(q) ||
        t.dataSafetyTip.toLowerCase().includes(q);
      return matchCat && matchText;
    });
  }, [toolSearch, toolCategoryFilter]);

  const badgeStyle = (fit: string) => {
    if (fit === '核心必備')
      return 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30';
    if (fit === '進階加分')
      return 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30';
    return 'bg-slate-800 text-slate-300 border border-slate-700';
  };

  return (
    <div className="space-y-8">
      {/* Section 1: 3-Way Radar & Comparison Matrix */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl space-y-6">
        <div className="flex items-center gap-2.5">
          <GitCompare className="w-6 h-6 text-indigo-400" />
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              企業職場 vs. 大學教師 vs. 大學行政職員：生成式 AI 職能權重三方對照
            </h2>
            <p className="text-xs sm:text-sm text-slate-400">
              為什麼企業好用的 AI 工作流不能直接照搬進大學？從目標導向、幻覺容忍度到資安學倫邊界完整比對
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-center">
          {/* Radar Chart */}
          <div className="xl:col-span-5 rounded-xl bg-slate-950/80 border border-slate-800 p-4">
            <h3 className="text-sm font-bold text-center text-white mb-1">
              三方場域 AI 職能六維度權重差異雷達圖
            </h3>
            <div className="h-80 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart
                  cx="50%"
                  cy="50%"
                  outerRadius="68%"
                  data={THREE_WAY_COMPARISON_RADAR}
                >
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="dimension" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name="一般企業職場"
                    dataKey="corporate"
                    stroke="#f59e0b"
                    fill="#f59e0b"
                    fillOpacity={0.25}
                  />
                  <Radar
                    name="大學教師"
                    dataKey="faculty"
                    stroke="#a855f7"
                    fill="#a855f7"
                    fillOpacity={0.25}
                  />
                  <Radar
                    name="大學行政職員"
                    dataKey="staff"
                    stroke="#06b6d4"
                    fill="#06b6d4"
                    fillOpacity={0.25}
                  />
                  <Legend />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '0.75rem',
                      color: '#f8fafc'
                    }}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 3-Way Table */}
          <div className="xl:col-span-7 overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-3 px-3 font-semibold min-w-[120px]">比較維度</th>
                  <th className="py-3 px-3 font-semibold text-amber-300 min-w-[180px]">
                    一般企業職場
                  </th>
                  <th className="py-3 px-3 font-semibold text-violet-300 min-w-[180px]">
                    大學教師（教學／研究）
                  </th>
                  <th className="py-3 px-3 font-semibold text-cyan-300 min-w-[180px]">
                    大學行政職員（各處室）
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80">
                {THREE_WAY_TABLE.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-800/35">
                    <td className="py-3 px-3 font-bold text-white">{row.aspect}</td>
                    <td className="py-3 px-3 text-slate-300 leading-relaxed">{row.corporate}</td>
                    <td className="py-3 px-3 text-slate-300 leading-relaxed">{row.faculty}</td>
                    <td className="py-3 px-3 text-slate-300 leading-relaxed">{row.staff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 2: L1-L4 Competency Maturity Model */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <h3 className="text-lg font-bold text-white flex items-center gap-2 mb-4">
          <TrendingUp className="w-5 h-5 text-emerald-400" />
          跨職類生成式 AI 應用能力成熟度四階層模型（L1 → L4）
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {MATURITY_LEVELS.map((m, idx) => (
            <div
              key={m.level}
              className={`rounded-xl p-4 border flex flex-col justify-between ${
                idx === 2
                  ? 'bg-indigo-950/35 border-indigo-500/40'
                  : idx === 3
                  ? 'bg-emerald-950/30 border-emerald-500/40'
                  : 'bg-slate-950/70 border-slate-800'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-lg font-mono font-extrabold text-indigo-300">
                    {m.level}
                  </span>
                  <span className="text-[11px] text-slate-400">成熟度階層 {idx + 1}</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-1.5">{m.name}</h4>
                <p className="text-xs text-amber-300/90 mb-3 leading-relaxed">{m.tagline}</p>
                <ul className="space-y-1.5 text-xs text-slate-300 mb-3">
                  {m.capabilities.map((c, cIdx) => (
                    <li key={cIdx} className="flex items-start gap-1.5 leading-relaxed">
                      <span className="text-indigo-400 font-bold">•</span>
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pt-2.5 border-t border-slate-800 text-[11px] font-mono text-cyan-300">
                代表工具：{m.representativeTools}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Section 3: Interactive AI Competency Self-Diagnostic & 30-60-90 Day Roadmap */}
      <section className="rounded-2xl border border-indigo-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 p-6 shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 bg-indigo-500/15 border border-indigo-500/30 px-3 py-1 rounded-full mb-2">
              <Compass className="w-3.5 h-3.5" />
              互動式 AI 職能落差診斷儀
            </div>
            <h3 className="text-xl font-bold text-white">
              檢測您的生成式 AI 成熟度等級（L1～L4）與專屬 30-60-90 天升級藍圖
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
              先選擇您的身分角色，再勾選您目前已能穩定做到的實務行為：
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {(['corporate', 'faculty', 'staff'] as TargetRoleType[]).map((roleKey) => (
              <button
                key={roleKey}
                onClick={() => setTargetRole(roleKey)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  targetRole === roleKey
                    ? 'bg-indigo-600 text-white shadow-lg ring-1 ring-indigo-400'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {ROLE_ROADMAPS[roleKey].label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Checklist */}
          <div className="lg:col-span-7 space-y-2.5">
            {DIAGNOSTIC_QUESTIONS.map((q) => {
              const checked = checkedIds.includes(q.id);
              return (
                <button
                  key={q.id}
                  onClick={() => toggleQuestion(q.id)}
                  className={`w-full text-left rounded-xl p-3.5 border transition-all flex items-start gap-3 cursor-pointer ${
                    checked
                      ? 'bg-indigo-600/15 border-indigo-400/60 text-white'
                      : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  {checked ? (
                    <CheckSquare className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                  )}
                  <div className="flex-1 text-xs sm:text-sm leading-relaxed">
                    <span className="font-mono text-[11px] px-1.5 py-0.5 rounded bg-slate-800 text-cyan-300 mr-2">
                      {q.level}
                    </span>
                    {q.text}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Score & Roadmap */}
          <div className="lg:col-span-5 rounded-xl bg-slate-950/85 border border-slate-800 p-5 flex flex-col justify-between space-y-5">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold text-slate-400">目前診斷總分</span>
                <span className="text-2xl font-mono font-extrabold text-indigo-300">
                  {totalScore} / 100
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden mb-4">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 via-cyan-400 to-emerald-400 transition-all duration-300"
                  style={{ width: `${totalScore}%` }}
                />
              </div>

              <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/30 p-3.5 mb-4">
                <div className="text-xs text-indigo-300 font-semibold">
                  對應成熟度落點：{currentMaturity.level}
                </div>
                <div className="text-base font-bold text-white mt-0.5">
                  {currentMaturity.name}
                </div>
                <p className="text-xs text-slate-300 mt-1">{currentMaturity.tagline}</p>
              </div>

              <div className="space-y-3">
                <div className="text-xs font-bold text-emerald-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  專屬【{ROLE_ROADMAPS[targetRole].label}】30-60-90 天行動方案：
                </div>
                <div className="rounded-lg bg-slate-900 p-3 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  <span className="font-bold text-cyan-300 block mb-0.5">Day 1 – 30（打底與零幻覺合規）：</span>
                  {ROLE_ROADMAPS[targetRole].d30}
                </div>
                <div className="rounded-lg bg-slate-900 p-3 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  <span className="font-bold text-violet-300 block mb-0.5">Day 31 – 60（封閉知識庫與多模態實戰）：</span>
                  {ROLE_ROADMAPS[targetRole].d60}
                </div>
                <div className="rounded-lg bg-slate-900 p-3 border border-slate-800 text-xs text-slate-300 leading-relaxed">
                  <span className="font-bold text-amber-300 block mb-0.5">Day 61 – 90（自動化落地與可驗證實績）：</span>
                  {ROLE_ROADMAPS[targetRole].d90}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Filterable GenAI Tool Ecosystem Directory */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/85 p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-cyan-400" />
              台灣職場與大專校院高頻點名「生成式 AI 工具生態系」適配總表
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              涵蓋企業、大學教師與大學行政職員之適配評級及資安合規操作建議
            </p>
          </div>
          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={toolSearch}
              onChange={(e) => setToolSearch(e.target.value)}
              placeholder="搜尋工具名稱或用途..."
              className="w-full rounded-xl bg-slate-950 border border-slate-700 pl-9 pr-3 py-2 text-xs sm:text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setToolCategoryFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                toolCategoryFilter === cat
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-xs">
                <th className="py-3 px-3 font-semibold min-w-[180px]">工具／平台名稱</th>
                <th className="py-3 px-3 font-semibold min-w-[140px]">工具類型</th>
                <th className="py-3 px-3 font-semibold min-w-[240px]">核心職場／學術應用強項</th>
                <th className="py-3 px-3 font-semibold text-center min-w-[95px]">企業職場</th>
                <th className="py-3 px-3 font-semibold text-center min-w-[95px]">大學教師</th>
                <th className="py-3 px-3 font-semibold text-center min-w-[105px]">大學職員</th>
                <th className="py-3 px-3 font-semibold min-w-[230px]">資安與落地合規備註</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80">
              {filteredTools.map((tool, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40">
                  <td className="py-3 px-3 font-mono font-bold text-white">{tool.name}</td>
                  <td className="py-3 px-3 text-xs text-cyan-300">{tool.category}</td>
                  <td className="py-3 px-3 text-xs text-slate-300 leading-relaxed">
                    {tool.coreStrength}
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold ${badgeStyle(tool.fitCorporate)}`}>
                      {tool.fitCorporate}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold ${badgeStyle(tool.fitFaculty)}`}>
                      {tool.fitFaculty}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center">
                    <span className={`inline-block px-2 py-0.5 rounded-full text-[11px] font-semibold ${badgeStyle(tool.fitStaff)}`}>
                      {tool.fitStaff}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-xs text-amber-200/90 leading-relaxed">
                    {tool.dataSafetyTip}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
