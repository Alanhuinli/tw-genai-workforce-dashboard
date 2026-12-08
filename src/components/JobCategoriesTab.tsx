import React, { useState, useMemo } from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';
import {
  Code2,
  Workflow,
  Megaphone,
  Palette,
  Handshake,
  Scale,
  Users,
  Factory,
  Search,
  CheckCircle2,
  Star,
  Briefcase,
  Award,
  Layers,
  Wrench
} from 'lucide-react';
import { JOB_CATEGORIES, JobCategoryAnalysis } from '../data/jobCategoriesData';

const ICON_MAP: Record<string, React.ReactNode> = {
  Code2: <Code2 className="w-5 h-5" />,
  Workflow: <Workflow className="w-5 h-5" />,
  Megaphone: <Megaphone className="w-5 h-5" />,
  Palette: <Palette className="w-5 h-5" />,
  Handshake: <Handshake className="w-5 h-5" />,
  Scale: <Scale className="w-5 h-5" />,
  Users: <Users className="w-5 h-5" />,
  Factory: <Factory className="w-5 h-5" />
};

export const JobCategoriesTab: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(JOB_CATEGORIES[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return JOB_CATEGORIES;
    return JOB_CATEGORIES.filter((cat) => {
      const blob = [
        cat.name,
        ...cat.commonTitlesNoAi,
        ...cat.jdBreakdown.responsibilities,
        ...cat.jdBreakdown.toolsField,
        ...cat.jdBreakdown.mustHaveSkills,
        ...cat.jdBreakdown.niceToHaveBonus,
        ...cat.essentialTools.map((t) => `${t.name} ${t.purpose}`),
        ...cat.advancedBonusTools.map((t) => `${t.name} ${t.purpose}`)
      ]
        .join(' ')
        .toLowerCase();
      return blob.includes(q);
    });
  }, [searchQuery]);

  const activeCategory: JobCategoryAnalysis =
    filteredCategories.find((c) => c.id === selectedId) ||
    filteredCategories[0] ||
    JOB_CATEGORIES[0];

  const quickTags = ['Cursor', 'n8n', 'NotebookLM', 'Copilot', 'ComfyUI', 'RAG', 'Power Automate', 'iPAS'];

  return (
    <div className="space-y-8">
      {/* Search & Quick Tool Filter Bar */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="輸入工具、技能或職稱反查職務需求（例：Cursor、n8n、Excel、RAG、Midjourney、會計...）"
              className="w-full rounded-xl bg-slate-950 border border-slate-700 pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-indigo-500"
            />
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-slate-400 mr-1">熱門條件快篩：</span>
            {quickTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSearchQuery(searchQuery === tag ? '' : tag)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                  searchQuery.toLowerCase() === tag.toLowerCase()
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {tag}
              </button>
            ))}
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="px-2.5 py-1 rounded-lg text-xs bg-rose-500/20 text-rose-300 hover:bg-rose-500/30 cursor-pointer"
              >
                清除篩選
              </button>
            )}
          </div>
        </div>
      </section>

      {/* 8-Category Selector Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {JOB_CATEGORIES.map((cat) => {
          const isMatched = filteredCategories.some((f) => f.id === cat.id);
          const isActive = activeCategory.id === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedId(cat.id)}
              disabled={!isMatched}
              className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                !isMatched
                  ? 'opacity-30 bg-slate-900/30 border-slate-800 cursor-not-allowed'
                  : isActive
                  ? 'bg-indigo-600/20 border-indigo-400 shadow-lg shadow-indigo-950/50 ring-1 ring-indigo-400/50'
                  : 'bg-slate-900/80 border-slate-800 hover:border-slate-600 hover:bg-slate-800/70'
              }`}
            >
              <div className="flex items-center justify-between text-indigo-300 mb-1.5">
                {ICON_MAP[cat.iconName]}
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-950/80 text-amber-300 border border-amber-500/20 truncate max-w-[140px]">
                  {cat.highlightBadge}
                </span>
              </div>
              <div className="font-bold text-sm text-white">{cat.shortName}</div>
              <div className="text-[11px] text-slate-400 mt-0.5 truncate">{cat.commonTitlesNoAi[0]}</div>
            </button>
          );
        })}
      </div>

      {/* Active Job Category Master-Detail Panel */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl space-y-6">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 px-3 py-1 rounded-full mb-2">
              {activeCategory.highlightBadge}
            </div>
            <h2 className="text-2xl font-bold text-white flex items-center gap-2.5">
              <span className="p-2 rounded-xl bg-indigo-500/20 text-indigo-300">
                {ICON_MAP[activeCategory.iconName]}
              </span>
              {activeCategory.name}
            </h2>
            <p className="text-sm text-slate-300 mt-1.5">{activeCategory.marketStat}</p>
          </div>
          <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-3.5 max-w-md">
            <div className="text-xs text-slate-400 font-semibold mb-1.5 flex items-center gap-1.5">
              <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
              常見一般徵才職稱（標題不含 AI，但內文要求 AI 條件）：
            </div>
            <div className="flex flex-wrap gap-1.5">
              {activeCategory.commonTitlesNoAi.map((t, i) => (
                <span key={i} className="text-xs bg-slate-800 text-slate-200 px-2.5 py-1 rounded-md">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Middle Grid: 4 JD Clauses + Competency Radar */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <div className="xl:col-span-2 space-y-4">
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
              <h3 className="text-sm font-bold text-cyan-300 flex items-center gap-2 mb-2.5">
                <Layers className="w-4 h-4" />
                JD 內文【工作內容】常見實際條款
              </h3>
              <ul className="space-y-2 text-sm text-slate-200">
                {activeCategory.jdBreakdown.responsibilities.map((r, i) => (
                  <li key={i} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-cyan-400 font-bold">▸</span>
                    <span>{r}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
                <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-2 mb-2.5">
                  <CheckCircle2 className="w-4 h-4" />
                  JD 內文【必備技能條件】(Must-Have)
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {activeCategory.jdBreakdown.mustHaveSkills.map((m, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-emerald-400 font-bold">✓</span>
                      <span>{m}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4">
                <h3 className="text-sm font-bold text-amber-300 flex items-center gap-2 mb-2.5">
                  <Star className="w-4 h-4" />
                  JD 內文【其他／加分條件】(Nice-to-Have)
                </h3>
                <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
                  {activeCategory.jdBreakdown.niceToHaveBonus.map((n, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="text-amber-400 font-bold">★</span>
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Core Competencies */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeCategory.coreCompetencies.map((comp, idx) => (
                <div
                  key={idx}
                  className="rounded-xl bg-indigo-950/30 border border-indigo-500/30 p-4"
                >
                  <div className="text-xs font-semibold text-indigo-300 mb-1">
                    核心生成式 AI 職能 {idx + 1}
                  </div>
                  <div className="text-sm font-bold text-white mb-1">{comp.title}</div>
                  <p className="text-xs text-slate-300 leading-relaxed">{comp.detail}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 6-Axis Radar Chart */}
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-bold text-white text-center mb-1">
                該職類 AI 六維職能權重雷達圖
              </h3>
              <p className="text-xs text-slate-400 text-center">
                綜合 104 / Cake / Yourator 徵才條件權重描繪
              </p>
            </div>
            <div className="h-64 w-full my-2">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="72%" data={activeCategory.radarProfile}>
                  <PolarGrid stroke="#334155" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar
                    name={activeCategory.shortName}
                    dataKey="score"
                    stroke="#818cf8"
                    fill="#6366f1"
                    fillOpacity={0.45}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0f172a',
                      borderColor: '#334155',
                      borderRadius: '0.75rem',
                      color: '#f8fafc'
                    }}
                    formatter={(val: number) => [`${val} / 100`, '需求強度指標']}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
            <div className="rounded-lg bg-slate-900 p-3 border border-slate-800">
              <div className="text-xs font-semibold text-slate-400 mb-1.5 flex items-center gap-1.5">
                <Wrench className="w-3.5 h-3.5 text-violet-400" />
                擅長工具欄高頻勾選：
              </div>
              <div className="flex flex-wrap gap-1.5">
                {activeCategory.jdBreakdown.toolsField.map((tf, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-0.5 rounded bg-violet-500/15 text-violet-200 border border-violet-500/30 text-xs font-mono"
                  >
                    {tf}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Tools Ecosystem Split: Essential vs Differentiator */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
          <div className="rounded-xl bg-slate-950/70 border border-emerald-500/25 p-4">
            <h4 className="text-sm font-bold text-emerald-300 mb-3">
              首要必備工具群（高頻基礎標配）
            </h4>
            <div className="space-y-2.5">
              {activeCategory.essentialTools.map((tool, idx) => (
                <div key={idx} className="flex items-start justify-between gap-3 text-xs sm:text-sm border-b border-slate-800/70 pb-2 last:border-0 last:pb-0">
                  <span className="font-mono font-semibold text-white bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded shrink-0">
                    {tool.name}
                  </span>
                  <span className="text-slate-300 text-right">{tool.purpose}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl bg-slate-950/70 border border-amber-500/25 p-4">
            <h4 className="text-sm font-bold text-amber-300 mb-3">
              進階高薪加分工具群（拉開 50%+ 溢價差距）
            </h4>
            <div className="space-y-2.5">
              {activeCategory.advancedBonusTools.map((tool, idx) => (
                <div key={idx} className="flex items-start justify-between gap-3 text-xs sm:text-sm border-b border-slate-800/70 pb-2 last:border-0 last:pb-0">
                  <span className="font-mono font-semibold text-amber-200 bg-amber-500/15 border border-amber-500/30 px-2.5 py-0.5 rounded shrink-0">
                    {tool.name}
                  </span>
                  <span className="text-slate-300 text-right">{tool.purpose}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Interviewer Verification Callout */}
        <div className="rounded-xl bg-gradient-to-r from-emerald-950/50 to-teal-950/30 border border-emerald-500/30 p-4 flex items-start gap-3">
          <Award className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
          <div className="text-sm text-emerald-100 leading-relaxed">
            <span className="font-bold text-emerald-300">面試實戰與作品集驗證指南：</span>
            {activeCategory.interviewProof}
          </div>
        </div>
      </section>
    </div>
  );
};
