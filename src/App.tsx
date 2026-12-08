import React, { useState } from 'react';
import {
  BarChart3,
  Briefcase,
  GraduationCap,
  Building,
  Compass,
  Sparkles,
  Printer,
  FileText,
  ChevronRight,
  ExternalLink
} from 'lucide-react';
import { KPI_STATS } from './data/marketData';
import { MarketOverviewTab } from './components/MarketOverviewTab';
import { JobCategoriesTab } from './components/JobCategoriesTab';
import { UniversityFacultyTab } from './components/UniversityFacultyTab';
import { UniversityStaffTab } from './components/UniversityStaffTab';
import { ComparisonAndDiagnosticTab } from './components/ComparisonAndDiagnosticTab';

type TabKey = 'overview' | 'jobs' | 'faculty' | 'staff' | 'comparison';

export function App() {
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [expandedKpi, setExpandedKpi] = useState<string | null>(null);

  const navTabs: { key: TabKey; label: string; subLabel: string; icon: React.ReactNode }[] = [
    {
      key: 'overview',
      label: '徵才內文 X 光與市場總覽',
      subLabel: '104/1111/Cake/Yourator 公開數據',
      icon: <BarChart3 className="w-4 h-4" />
    },
    {
      key: 'jobs',
      label: '八大職務類別 AI 條件拆解',
      subLabel: '隱藏條款 × 六維雷達 × 工具鏈',
      icon: <Briefcase className="w-4 h-4" />
    },
    {
      key: 'faculty',
      label: '大學「教師」職能與工具分析',
      subLabel: '教學重構 × 零幻覺研究 × 產學計畫',
      icon: <GraduationCap className="w-4 h-4" />
    },
    {
      key: 'staff',
      label: '大學「行政職員」八大處室藍圖',
      subLabel: '校務 IR × 法規庫 × 資安個資紅線',
      icon: <Building className="w-4 h-4" />
    },
    {
      key: 'comparison',
      label: '三方對照 ＆ 互動職能診斷儀',
      subLabel: 'L1-L4 成熟度 × 30-60-90 天路線圖',
      icon: <Compass className="w-4 h-4" />
    }
  ];

  const accentBorderMap: Record<string, string> = {
    indigo: 'border-indigo-500/35 hover:border-indigo-400',
    violet: 'border-violet-500/35 hover:border-violet-400',
    emerald: 'border-emerald-500/35 hover:border-emerald-400',
    cyan: 'border-cyan-500/35 hover:border-cyan-400',
    amber: 'border-amber-500/35 hover:border-amber-400',
    rose: 'border-rose-500/35 hover:border-rose-400'
  };

  const accentTextMap: Record<string, string> = {
    indigo: 'text-indigo-300',
    violet: 'text-violet-300',
    emerald: 'text-emerald-300',
    cyan: 'text-cyan-300',
    amber: 'text-amber-300',
    rose: 'text-rose-300'
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col">
      {/* Top Hero Header */}
      <header className="relative overflow-hidden border-b border-slate-800 bg-gradient-to-b from-indigo-950/45 via-slate-950 to-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-6">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
            <div className="space-y-2.5 max-w-4xl">
              <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-indigo-500/15 border border-indigo-500/30 px-3.5 py-1 text-xs font-semibold text-indigo-300">
                <Sparkles className="w-3.5 h-3.5" />
                台灣人力資源 ＆ 生成式 AI 應用實證研究儀表板｜2026 最新徵才條件深度剖析
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                台灣求職市場各類職務暨大專校院教職員
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-cyan-300 to-emerald-300 mt-1">
                  「生成式 AI 應用能力與工具需求」深度分析平台
                </span>
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                整合 <span className="text-white font-semibold">104 人力銀行、1111 人力銀行、Cake、Yourator、教育部全國大專教師人才網與各大學公開徵才公告</span>，突破「只看職缺標題」的盲點，深入拆解藏在一般職缺內文**【工作內容、擅長工具、必備技能、加分條件】**中的真實 AI 門檻與高教轉型藍圖。
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 no-print shrink-0">
              <a
                href="https://ydu-curriculum-ai-alignment.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/40 px-3.5 py-2 text-xs font-bold text-cyan-200 transition-colors"
                title="開啟三院十系暨通識中心課程 AI 職能對齊 104 職缺獨立儀表板"
              >
                系所課程對齊 104 獨立儀表板
                <ExternalLink className="w-3.5 h-3.5 text-cyan-300" />
              </a>
              <button
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 px-3.5 py-2 text-xs font-semibold text-slate-200 transition-colors cursor-pointer"
                title="列印或匯出 PDF 報告"
              >
                <Printer className="w-4 h-4 text-cyan-400" />
                列印 ／ 匯出 PDF
              </button>
            </div>
          </div>

          {/* 6 KPI Summary Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3 mt-6">
            {KPI_STATS.map((kpi) => {
              const isExpanded = expandedKpi === kpi.id;
              return (
                <button
                  key={kpi.id}
                  onClick={() => setExpandedKpi(isExpanded ? null : kpi.id)}
                  className={`text-left rounded-xl bg-slate-900/85 border p-3.5 transition-all cursor-pointer ${
                    accentBorderMap[kpi.accent]
                  }`}
                >
                  <div className="text-[11px] font-medium text-slate-400 flex items-center justify-between">
                    <span>{kpi.label}</span>
                    <ChevronRight
                      className={`w-3.5 h-3.5 text-slate-500 transition-transform ${
                        isExpanded ? 'rotate-90' : ''
                      }`}
                    />
                  </div>
                  <div className={`text-xl sm:text-2xl font-extrabold font-mono mt-1 ${accentTextMap[kpi.accent]}`}>
                    {kpi.value}
                  </div>
                  <div className="text-xs font-semibold text-white mt-0.5">{kpi.subValue}</div>
                  <div className="text-[11px] text-slate-400 mt-1">{kpi.trend}</div>
                  {isExpanded && (
                    <div className="mt-2.5 pt-2.5 border-t border-slate-800 text-xs text-slate-300 leading-relaxed">
                      {kpi.description}
                      <div className="text-[10px] text-slate-500 mt-1">來源：{kpi.source}</div>
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Sticky Interactive Navigation Tabs */}
      <nav className="sticky top-0 z-30 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
            {navTabs.map((tab) => {
              const isActive = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key)}
                  className={`flex items-center gap-2.5 rounded-xl px-3.5 py-2.5 text-left transition-all cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 ring-1 ring-indigo-400'
                      : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  <div
                    className={`p-1.5 rounded-lg shrink-0 ${
                      isActive ? 'bg-white/15 text-white' : 'bg-slate-800 text-indigo-400'
                    }`}
                  >
                    {tab.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold truncate">{tab.label}</div>
                    <div
                      className={`text-[10px] truncate hidden sm:block ${
                        isActive ? 'text-indigo-100' : 'text-slate-400'
                      }`}
                    >
                      {tab.subLabel}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'overview' && <MarketOverviewTab />}
        {activeTab === 'jobs' && <JobCategoriesTab />}
        {activeTab === 'faculty' && <UniversityFacultyTab />}
        {activeTab === 'staff' && <UniversityStaffTab />}
        {activeTab === 'comparison' && <ComparisonAndDiagnosticTab />}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-slate-950 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-400 shrink-0" />
            <span>
              研究資料基準：104 人力銀行《AI 人才趨勢報告》、1111 人力銀行、Cake、Yourator、教育部 TAICA 與全國大專校院公開徵才條件彙整（2026）
            </span>
          </div>
          <div className="text-slate-500">
            Taiwan Workforce & Higher Education Generative AI Competency Analytics
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
