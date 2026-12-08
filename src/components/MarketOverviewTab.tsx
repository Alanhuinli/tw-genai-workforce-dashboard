import React, { useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
  Legend
} from 'recharts';
import {
  SearchCheck,
  AlertTriangle,
  Sparkles,
  Wrench,
  CheckCircle2,
  PlusCircle,
  TrendingUp,
  Layers,
  Building2
} from 'lucide-react';
import {
  GROWTH_BY_CATEGORY_CHART,
  PENETRATION_AND_PREMIUM_CHART,
  JD_ANATOMY_SAMPLES,
  PLATFORM_COMPARISON,
  JD_EVOLUTION_STAGES
} from '../data/marketData';

export const MarketOverviewTab: React.FC = () => {
  const [selectedSampleId, setSelectedSampleId] = useState<string>(JD_ANATOMY_SAMPLES[0].id);
  const activeSample = JD_ANATOMY_SAMPLES.find((s) => s.id === selectedSampleId) || JD_ANATOMY_SAMPLES[0];

  return (
    <div className="space-y-8">
      {/* Core Methodology Interactive JD X-Ray */}
      <section className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-indigo-950/40 p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 border border-amber-500/30 px-3 py-1 text-xs font-semibold text-amber-300 mb-2">
              <AlertTriangle className="w-3.5 h-3.5" />
              專家核心方法論：不看職缺標題表象，深入拆解「徵才內文四大隱藏欄位」
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-white">
              職缺 JD 內文「隱性 AI 條件」X 光透視鏡
            </h2>
            <p className="text-sm text-slate-300 mt-1">
              若僅搜尋標題含「AI」的職缺，會漏掉超過 <span className="text-amber-300 font-semibold">80% 的真實職場需求</span>。點選下方四種「標題完全不含 AI」的一般常見職缺，檢視雇主藏在內文裡的真實篩選標準：
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {JD_ANATOMY_SAMPLES.map((sample) => (
              <button
                key={sample.id}
                onClick={() => setSelectedSampleId(sample.id)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedSampleId === sample.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 ring-1 ring-indigo-400'
                    : 'bg-slate-800/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700'
                }`}
              >
                {sample.roleGroup}
              </button>
            ))}
          </div>
        </div>

        {/* Active Sample Anatomy Card */}
        <div className="mt-6 space-y-5">
          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <div className="text-xs text-slate-400 font-medium">{activeSample.platformSource}</div>
              <div className="text-lg font-bold text-white mt-0.5 flex items-center gap-2">
                <SearchCheck className="w-5 h-5 text-indigo-400 shrink-0" />
                求職網表面職稱：{activeSample.surfaceTitle}
              </div>
              <p className="text-xs sm:text-sm text-amber-300/90 mt-1">{activeSample.illusionNote}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Field 1: 工作內容 */}
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-cyan-300 mb-3">
                <Layers className="w-4 h-4" />
                ① 【工作內容】(Responsibilities) 隱藏要求
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                {activeSample.hiddenFields.responsibilities.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-cyan-400 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Field 2: 必備條件 */}
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-emerald-300 mb-3">
                <CheckCircle2 className="w-4 h-4" />
                ② 【工作技能／必備條件】(Must-Have) 實質門檻
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                {activeSample.hiddenFields.mustHave.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-emerald-400 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Field 3: 擅長工具 */}
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-violet-300 mb-3">
                <Wrench className="w-4 h-4" />
                ③ 【擅長工具】(Tools Listed) 點名清單
              </div>
              <div className="flex flex-wrap gap-2">
                {activeSample.hiddenFields.toolsListed.map((tool, idx) => (
                  <span
                    key={idx}
                    className="px-2.5 py-1 rounded-lg bg-violet-500/15 border border-violet-500/30 text-violet-200 text-xs font-mono font-medium"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>

            {/* Field 4: 其他／加分條件 */}
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-4">
              <div className="flex items-center gap-2 text-sm font-bold text-amber-300 mb-3">
                <PlusCircle className="w-4 h-4" />
                ④ 【其他條件／加分條件】(Nice-to-Have) 錄取決勝點
              </div>
              <ul className="space-y-2 text-sm text-slate-300">
                {activeSample.hiddenFields.niceToHave.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="text-amber-400 font-bold mt-0.5">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl bg-indigo-500/10 border border-indigo-500/30 p-4 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
            <div className="text-sm text-indigo-100 leading-relaxed">
              <span className="font-bold text-indigo-300">HR 與 AI 專家解碼：</span>
              {activeSample.expertDecoding}
            </div>
          </div>
        </div>
      </section>

      {/* Two Macro Data Charts */}
      <section className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Chart 1: 5-year Growth */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              近 5 年職缺內文「AI 條件需求增幅」排行 (%)
            </h3>
            <span className="text-xs text-slate-400">資料來源：104 AI 人才趨勢報告</span>
          </div>
          <p className="text-xs text-slate-400 mb-4">
            非工程營運職（產品專案管理、業務銷售、行銷）成長率全面領跑；企業指定硬技能以「流程自動化 (+233%)」居冠。
          </p>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={GROWTH_BY_CATEGORY_CHART}
                layout="vertical"
                margin={{ top: 5, right: 28, left: 20, bottom: 5 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis
                  type="number"
                  stroke="#94a3b8"
                  fontSize={12}
                  tickFormatter={(v) => `+${v}%`}
                />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={150}
                  stroke="#cbd5e1"
                  fontSize={12}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#f8fafc'
                  }}
                  formatter={(value: number) => [`+${value}%`, '近 5 年需求增幅']}
                />
                <Bar dataKey="growth" radius={[0, 6, 6, 0]}>
                  {GROWTH_BY_CATEGORY_CHART.map((entry, index) => {
                    const color =
                      entry.group === '非工程營運職'
                        ? '#10b981'
                        : entry.group === '關鍵硬技能'
                        ? '#6366f1'
                        : '#64748b';
                    return <Cell key={`cell-${index}`} fill={color} />;
                  })}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap gap-4 mt-3 text-xs text-slate-300 justify-center">
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-emerald-500 inline-block" /> 非工程營運職增幅
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-indigo-500 inline-block" /> 企業指定關鍵硬技能增幅
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded-sm bg-slate-500 inline-block" /> 大盤市場比較基準
            </span>
          </div>
        </div>

        {/* Chart 2: Non-IT AI Penetration vs Fresh Grad Salary Premium */}
        <div className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 shadow-lg">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400" />
              非純軟體職類「AI 滲透率」與「新鮮人起薪溢價」對照
            </h3>
            <span className="text-xs text-slate-400">資料來源：104 / 1111 公開統計彙整</span>
          </div>
          <p className="text-xs text-slate-400 mb-4">
            製程規劃 (36.4%) 與學術研究 (33.7%) 之 AI 滲透率最高；財務會計結合 AI 自動化則創造高達 +69% 的年輕族群起薪溢價。
          </p>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={PENETRATION_AND_PREMIUM_CHART}
                margin={{ top: 10, right: 20, left: 0, bottom: 20 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" vertical={false} />
                <XAxis
                  dataKey="name"
                  stroke="#cbd5e1"
                  fontSize={11}
                  interval={0}
                  angle={-12}
                  textAnchor="end"
                />
                <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(v) => `${v}%`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#0f172a',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#f8fafc'
                  }}
                  formatter={(value: number, name: string) => [
                    `${value}%`,
                    name === 'penetration' ? '職缺 AI 滲透率 (每百缺佔比)' : '年輕族群起薪溢價幅度'
                  ]}
                />
                <Legend
                  formatter={(value) =>
                    value === 'penetration' ? '職缺 AI 滲透率 (%)' : 'Domain + AI 起薪溢價 (%)'
                  }
                />
                <Bar dataKey="penetration" fill="#38bdf8" radius={[6, 6, 0, 0]} />
                <Bar dataKey="premium" fill="#f59e0b" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      {/* 3-Stage Evolution */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <h3 className="text-lg font-bold text-white mb-4">
          台灣求職網徵才條件的「三階段演進軌跡」（2023 → 2026）
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {JD_EVOLUTION_STAGES.map((item, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-5 border ${
                idx === 2
                  ? 'bg-indigo-950/40 border-indigo-500/40 ring-1 ring-indigo-500/20'
                  : 'bg-slate-950/60 border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-mono text-slate-400">{item.stage}</span>
                <span
                  className={`text-xs px-2.5 py-0.5 rounded-full font-semibold ${
                    idx === 2
                      ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {item.badge}
                </span>
              </div>
              <h4 className="text-base font-bold text-white mb-2">{item.title}</h4>
              <p className="text-xs text-cyan-300 bg-slate-900/90 rounded-lg p-2.5 border border-slate-800 mb-2.5 font-medium">
                {item.jdPattern}
              </p>
              <p className="text-xs text-slate-300 leading-relaxed">{item.reality}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 5-Platform Comparison Table */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6 overflow-hidden">
        <div className="flex items-center gap-2 mb-4">
          <Building2 className="w-5 h-5 text-indigo-400" />
          <h3 className="text-lg font-bold text-white">
            台灣五大徵才管道「生成式 AI 條件寫法與審核重點」橫向解析
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400 text-xs uppercase">
                <th className="py-3 px-4 font-semibold min-w-[150px]">徵才平台</th>
                <th className="py-3 px-4 font-semibold min-w-[190px]">主力產業與職缺定位</th>
                <th className="py-3 px-4 font-semibold min-w-[230px]">AI 條件藏在哪個欄位？</th>
                <th className="py-3 px-4 font-semibold min-w-[200px]">高頻點名關鍵字／工具</th>
                <th className="py-3 px-4 font-semibold min-w-[220px]">雇主最認同的能力佐證</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-200">
              {PLATFORM_COMPARISON.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-800/40 transition-colors">
                  <td className="py-3.5 px-4 font-bold text-indigo-300">{row.platform}</td>
                  <td className="py-3.5 px-4 text-slate-300 text-xs leading-relaxed">{row.positioning}</td>
                  <td className="py-3.5 px-4 text-slate-300 text-xs leading-relaxed">{row.whereAiHides}</td>
                  <td className="py-3.5 px-4 text-cyan-300 font-mono text-xs leading-relaxed">{row.topKeywords}</td>
                  <td className="py-3.5 px-4 text-emerald-300 text-xs leading-relaxed">{row.proofExpected}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};
