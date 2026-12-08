import React, { useState } from 'react';
import {
  Building,
  ArrowRight,
  Clock,
  ShieldAlert,
  Wrench,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import {
  STAFF_CORE_COMPETENCIES,
  STAFF_OFFICES_BLUEPRINT
} from '../data/higherEdData';

export const UniversityStaffTab: React.FC = () => {
  const [selectedOfficeId, setSelectedOfficeId] = useState<string>(
    STAFF_OFFICES_BLUEPRINT[0].id
  );

  const activeOffice =
    STAFF_OFFICES_BLUEPRINT.find((o) => o.id === selectedOfficeId) ||
    STAFF_OFFICES_BLUEPRINT[0];

  return (
    <div className="space-y-8">
      {/* 5 Core Competencies of University Administrative Staff */}
      <section className="rounded-2xl border border-cyan-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-cyan-950/35 p-6">
        <div className="mb-5">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 bg-cyan-500/15 border border-cyan-500/30 px-3 py-1 rounded-full mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            校務數位轉型與智慧治理（Smart Campus Governance）
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white">
            大學行政職員（編制職員、約聘人員、計畫專任助理）必備五大生成式 AI 職能
          </h2>
          <p className="text-sm text-slate-300 mt-1">
            面對少子化招生競爭、高教深耕大型計畫管考、EMI 雙語校園與繁複法規核銷，大學職員的核心職能已從「手工文書處理」升級為「合規去識別化 AI 工作流管理」。
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3.5">
          {STAFF_CORE_COMPETENCIES.map((comp) => (
            <div
              key={comp.num}
              className="rounded-xl bg-slate-950/80 border border-slate-800 p-4 flex flex-col justify-between"
            >
              <div>
                <div className="text-xs font-mono font-bold text-cyan-400 mb-1.5">
                  COMPETENCY {comp.num}
                </div>
                <h3 className="text-sm font-bold text-white mb-2 leading-snug">
                  {comp.title}
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">{comp.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Interactive 8 Campus Offices Blueprint Explorer */}
      <section className="rounded-2xl border border-slate-800 bg-slate-900/90 p-6 shadow-xl space-y-6">
        <div className="border-b border-slate-800 pb-4">
          <h3 className="text-xl font-bold text-white flex items-center gap-2">
            <Building className="w-5 h-5 text-cyan-400" />
            大學八大行政處室／系辦職務「AI 改造工作流與工具配置」互動藍圖
          </h3>
          <p className="text-xs sm:text-sm text-slate-400 mt-1">
            點選不同校內行政處室，檢視其專屬業務痛點、導入生成式 AI 前後作業流程對比、指定工具組合與 PDPA／行政院指引合規紅線：
          </p>
        </div>

        {/* Office Selector Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {STAFF_OFFICES_BLUEPRINT.map((office) => {
            const isSelected = office.id === activeOffice.id;
            return (
              <button
                key={office.id}
                onClick={() => setSelectedOfficeId(office.id)}
                className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-cyan-600/20 border-cyan-400 shadow-lg shadow-cyan-950/50 ring-1 ring-cyan-400/50'
                    : 'bg-slate-950/70 border-slate-800 hover:border-slate-600 hover:bg-slate-800/60'
                }`}
              >
                <div className="text-sm font-bold text-white leading-snug">
                  {office.officeName}
                </div>
                <div className="text-[11px] text-slate-400 mt-1 truncate">
                  {office.rolesIncluded}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Office Detail Panel */}
        <div className="space-y-5 pt-2">
          <div className="rounded-xl bg-slate-950/80 border border-slate-800 p-5">
            <div className="text-xs font-semibold text-cyan-300 mb-1">
              涵蓋職務：{activeOffice.rolesIncluded}
            </div>
            <h4 className="text-xl font-bold text-white mb-2">{activeOffice.officeName}</h4>
            <p className="text-sm text-slate-300 leading-relaxed">
              <span className="font-semibold text-amber-300">處室核心業務痛點：</span>
              {activeOffice.painPointSummary}
            </p>
          </div>

          {/* Before vs After Workflow Comparison */}
          <div className="space-y-3.5">
            <h5 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              傳統人工流程 vs. 生成式 AI 協作工作流（AI Workflow）實務改造對照
            </h5>
            {activeOffice.beforeAfterWorkflow.map((wf, idx) => (
              <div
                key={idx}
                className="rounded-xl bg-slate-950/75 border border-slate-800 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-sm font-bold text-cyan-200">
                    任務場景：{wf.taskName}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    <Clock className="w-3.5 h-3.5" />
                    {wf.timeSavedBadge}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-11 gap-3 items-center">
                  <div className="lg:col-span-5 rounded-lg bg-slate-900/90 border border-slate-800 p-3.5">
                    <div className="text-[11px] font-bold text-rose-300 uppercase mb-1">
                      改造前（傳統人工耗時作業）
                    </div>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      {wf.beforeManual}
                    </p>
                  </div>

                  <div className="lg:col-span-1 flex justify-center">
                    <ArrowRight className="w-5 h-5 text-cyan-400 rotate-90 lg:rotate-0" />
                  </div>

                  <div className="lg:col-span-5 rounded-lg bg-emerald-950/25 border border-emerald-500/30 p-3.5">
                    <div className="text-[11px] font-bold text-emerald-300 uppercase mb-1">
                      改造後（合規 AI 協作工作流）
                    </div>
                    <p className="text-xs sm:text-sm text-emerald-100 leading-relaxed">
                      {wf.afterAiWorkflow}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Recommended Tool Stack & Red Line Split */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl bg-slate-950/80 border border-indigo-500/30 p-5">
              <h5 className="text-sm font-bold text-indigo-300 flex items-center gap-2 mb-3">
                <Wrench className="w-4 h-4" />
                該處室職員必備與建議配置 AI 工具組合
              </h5>
              <div className="space-y-3">
                {activeOffice.recommendedTools.map((rt, idx) => (
                  <div
                    key={idx}
                    className="border-b border-slate-800 pb-2.5 last:border-0 last:pb-0"
                  >
                    <div className="font-mono text-xs sm:text-sm font-bold text-white mb-0.5">
                      {rt.name}
                    </div>
                    <div className="text-xs text-slate-300 leading-relaxed">{rt.scenario}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl bg-rose-950/35 border border-rose-500/40 p-5 flex flex-col justify-between">
              <div>
                <h5 className="text-sm font-bold text-rose-300 flex items-center gap-2 mb-2.5">
                  <ShieldAlert className="w-5 h-5 text-rose-400" />
                  處室資安、個資保護法（PDPA）與行政院指引紅線
                </h5>
                <p className="text-xs sm:text-sm text-rose-100/95 leading-relaxed">
                  {activeOffice.complianceRedLine}
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-rose-500/20 text-xs text-rose-200/80">
                建議作法：凡涉及敏感校務明細與人事個資，一律先完成「欄位去識別化／匿名化」，或改用圖資處建置之「校內地端零外洩私有 LLM 平台」處理。
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
