import React, { useState } from 'react';
import {
  GraduationCap,
  BookOpen,
  Microscope,
  Handshake,
  ShieldAlert,
  CheckCircle2,
  Landmark,
  FileSearch,
  Wrench
} from 'lucide-react';
import {
  HIGHER_ED_POLICIES,
  REAL_CAMPUS_RECRUITMENT_EVIDENCE,
  FACULTY_PILLARS
} from '../data/higherEdData';

export const UniversityFacultyTab: React.FC = () => {
  const [activePillarId, setActivePillarId] = useState<string>(FACULTY_PILLARS[0].id);
  const [evidenceFilter, setEvidenceFilter] = useState<string>('全部');

  const activePillar =
    FACULTY_PILLARS.find((p) => p.id === activePillarId) || FACULTY_PILLARS[0];

  const filteredEvidence =
    evidenceFilter === '全部'
      ? REAL_CAMPUS_RECRUITMENT_EVIDENCE
      : REAL_CAMPUS_RECRUITMENT_EVIDENCE.filter((e) => e.category === evidenceFilter);

  const pillarIcons: Record<string, React.ReactNode> = {
    'faculty-teaching': <BookOpen className="w-5 h-5" />,
    'faculty-research': <Microscope className="w-5 h-5" />,
    'faculty-service': <Handshake className="w-5 h-5" />
  };

  return (
    <div className="space-y-8">
      {/* Policy & Higher Ed Governance Banner */}
      <section className="rounded-2xl border border-indigo-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-violet-950/40 p-6">
        <div className="flex items-center gap-2.5 mb-4">
          <Landmark className="w-6 h-6 text-indigo-400" />
          <h2 className="text-xl font-bold text-white">
            台灣高等教育生成式 AI 政策環境與校園徵才實證背景
          </h2>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {HIGHER_ED_POLICIES.map((pol, idx) => (
            <div key={idx} className="rounded-xl bg-slate-950/75 border border-slate-800 p-4">
              <span className="inline-block text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 mb-2">
                {pol.tag}
              </span>
              <h3 className="text-sm font-bold text-white mb-1.5">{pol.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{pol.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Faculty 3 Pillars Deep-Dive Selector */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-5">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-violet-300 bg-violet-500/15 border border-violet-500/30 px-3 py-1 rounded-full mb-2">
              <GraduationCap className="w-3.5 h-3.5" />
              大學專任／專案教師、博士後研究員核心職能分析
            </div>
            <h2 className="text-2xl font-bold text-white">
              大學教師三大場域（教學 × 研究 × 產學服務）AI 能力與工具矩陣
            </h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {FACULTY_PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                onClick={() => setActivePillarId(pillar.id)}
                className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activePillarId === pillar.id
                    ? 'bg-violet-600 text-white shadow-lg shadow-violet-600/30 ring-1 ring-violet-400'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700 border border-slate-700'
                }`}
              >
                {pillarIcons[pillar.id]}
                <span>{pillar.title.split('（')[0].replace(/^[一二三]、/, '')}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Active Pillar Header & Pain Points */}
        <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
            <h3 className="text-lg sm:text-xl font-bold text-white">{activePillar.title}</h3>
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/30">
              {activePillar.statTag}
            </span>
          </div>
          <p className="text-sm text-violet-200 mb-4">{activePillar.subtitle}</p>

          <div className="bg-slate-900/90 rounded-lg p-3.5 border border-slate-800">
            <div className="text-xs font-bold text-slate-400 mb-2">當前台灣大學教師現場面臨的核心痛點：</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {activePillar.painPoints.map((pp, i) => (
                <div key={i} className="text-xs text-slate-300 bg-slate-950/70 rounded-lg p-3 border border-slate-800/80 leading-relaxed">
                  <span className="text-rose-400 font-bold mr-1">●</span>
                  {pp}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Competencies & Closed-Loop SOPs */}
        <div className="space-y-4">
          <h4 className="text-base font-bold text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            教師應具備之生成式 AI 核心能力與可落地標準作業閉環（SOP）
          </h4>
          <div className="grid grid-cols-1 gap-4">
            {activePillar.competencies.map((comp, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-slate-950/75 border border-slate-800 p-5 space-y-3"
              >
                <div className="text-base font-bold text-cyan-300">{comp.name}</div>
                <p className="text-sm text-slate-300 leading-relaxed">{comp.description}</p>
                <div className="rounded-lg bg-slate-900/90 border border-slate-800 p-3.5">
                  <div className="text-xs font-semibold text-emerald-300 mb-2">
                    實務落地執行步驟（Closed-Loop Workflow）：
                  </div>
                  <ol className="space-y-1.5 text-xs sm:text-sm text-slate-200">
                    {comp.closedLoopSop.map((step, sIdx) => (
                      <li key={sIdx} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="inline-flex items-center justify-center w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold shrink-0 mt-0.5">
                          {sIdx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tool Stacks for Active Pillar */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {activePillar.toolGroups.map((tg, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-950/75 border border-violet-500/25 p-5"
            >
              <h4 className="text-sm font-bold text-violet-300 flex items-center gap-2 mb-3">
                <Wrench className="w-4 h-4" />
                {tg.groupName}
              </h4>
              <div className="space-y-3">
                {tg.tools.map((tool, tIdx) => (
                  <div
                    key={tIdx}
                    className="border-b border-slate-800/80 pb-2.5 last:border-0 last:pb-0"
                  >
                    <div className="font-mono text-xs sm:text-sm font-bold text-white mb-0.5">
                      {tool.name}
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed">{tool.usage}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Academic Ethics & Red Lines */}
        <div className="rounded-xl bg-rose-950/35 border border-rose-500/40 p-5">
          <h4 className="text-sm font-bold text-rose-300 flex items-center gap-2 mb-2.5">
            <ShieldAlert className="w-5 h-5 text-rose-400" />
            學術倫理、同儕審查保密與著作權紅線（大學教師絕對不可誤踩）
          </h4>
          <ul className="space-y-2 text-xs sm:text-sm text-rose-100/90">
            {activePillar.ethicsAndRedLines.map((line, idx) => (
              <li key={idx} className="flex items-start gap-2 leading-relaxed">
                <span className="text-rose-400 font-bold">⚠</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Authentic Taiwan University Recruitment Evidence */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/80 p-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div>
            <h3 className="text-lg font-bold text-white flex items-center gap-2">
              <FileSearch className="w-5 h-5 text-cyan-400" />
              台灣大專校院近期公開徵才「資格條件」點名 AI 工具實證彙整
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              取自教育部全國大專教師人才網、各大學官網徵才專區與計畫徵才公告之實際內文條件
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {['全部', '專任／專案教師', '研究／計畫助理', '校務／圖資／教發職員'].map((cat) => (
              <button
                key={cat}
                onClick={() => setEvidenceFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  evidenceFilter === cat
                    ? 'bg-cyan-600 text-white'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredEvidence.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl bg-slate-950/75 border border-slate-800 p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-cyan-300">{item.institution}</span>
                  <span className="text-[11px] px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                    {item.category}
                  </span>
                </div>
                <div className="text-sm font-bold text-white mb-2">{item.unitAndRole}</div>
                <p className="text-xs text-slate-300 leading-relaxed">{item.exactCriteriaQuote}</p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-slate-800/80">
                {item.coreToolsNamed.map((t, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-2 py-0.5 rounded bg-indigo-500/15 text-indigo-200 border border-indigo-500/30 text-[11px] font-mono"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
