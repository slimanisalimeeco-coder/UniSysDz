import React from 'react';
import { OfficeTemplateDef } from './officeTemplates';

export const TemplateThumbnail: React.FC<{ variant: OfficeTemplateDef['variant']; compact?: boolean }> = ({
  variant,
  compact = false,
}) => {
  const frameSize = compact ? 'w-[76px] h-[98px]' : 'w-full h-[182px]';
  const landscapeFrame = compact ? 'w-[98px] h-[72px]' : 'w-full h-[130px]';

  switch (variant) {
    case 'welcome':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden text-left`}>
          <div className={compact ? 'pt-6 px-2' : 'pt-11 px-4'}>
            <div className={compact ? 'text-[7px] text-[#2b579a] font-medium' : 'text-[14px] text-[#2b579a] font-normal'}>
              Take a tour
            </div>
          </div>
          <div className={`relative bg-[#1d4f91] ${compact ? 'h-5' : 'h-8'} flex items-center justify-end pr-2`}>
            <div className={`${compact ? 'w-4 h-4 text-[7px] -top-2' : 'w-7 h-7 text-[11px] -top-3.5'} rounded-full bg-white border border-slate-300 text-[#2b579a] flex items-center justify-center shadow-xs font-bold relative`}>
              →
            </div>
          </div>
        </div>
      );

    case 'single-spaced':
      return <div className={`${frameSize} bg-white border border-slate-200 shadow-xs`} />;

    case 'snapshot-calendar':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs flex flex-col overflow-hidden p-1`}>
          <div className="bg-[#3f6212] text-white px-1.5 py-1 flex items-end justify-between">
            <span className={compact ? 'text-[6.5px] font-bold leading-none' : 'text-[11px] font-bold leading-none'}>January</span>
            <span className={compact ? 'text-[4px]' : 'text-[6.5px]'}>2026</span>
          </div>
          <div className="flex items-start justify-between gap-1 py-1 px-0.5">
            <div className="space-y-0.5 flex-1">
              <div className="h-1 w-2/3 bg-slate-700 rounded-xs" />
              <div className="h-0.5 w-full bg-slate-300" />
              <div className="h-0.5 w-4/5 bg-slate-300" />
            </div>
            <div className={`${compact ? 'w-6 h-4' : 'w-12 h-8'} bg-gradient-to-br from-emerald-700 to-lime-500 rounded-[1px] border border-slate-300 shrink-0`} />
          </div>
          <div className="grid grid-cols-7 gap-px flex-1 bg-slate-200 border border-slate-200">
            {Array.from({ length: 28 }).map((_, idx) => (
              <div key={idx} className="bg-white" />
            ))}
          </div>
        </div>
      );

    case 'first-toc':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden text-left`}>
          <div className={compact ? 'pt-3 px-2' : 'pt-7 px-4'}>
            <div className={compact ? 'text-[5.5px] text-[#2b579a] leading-tight' : 'text-[10.5px] text-[#2b579a] leading-tight'}>
              Insert your first
            </div>
            <div className={compact ? 'text-[7px] text-[#2b579a] font-medium leading-tight' : 'text-[13px] text-[#2b579a] font-normal leading-tight'}>
              Table of contents
            </div>
          </div>
          <div className={`relative bg-[#1d4f91] ${compact ? 'h-5' : 'h-8'} flex items-center justify-end pr-2`}>
            <div className={`${compact ? 'w-4 h-4 -top-2 text-[5px]' : 'w-7 h-7 -top-3.5 text-[7px]'} rounded-full bg-slate-200 border border-slate-300 text-[#1d4f91] flex items-center justify-center relative font-bold`}>
              ≡
            </div>
          </div>
        </div>
      );

    case 'modern-resume':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs p-2 overflow-hidden text-left`}>
          <div className="border border-[#9a3412]/50 h-full p-2 flex flex-col justify-between">
            <div className="flex items-center gap-2 border-b border-[#9a3412]/40 pb-1.5">
              <div className="w-6 h-6 rounded-full border border-[#9a3412]/60 bg-amber-50 shrink-0" />
              <div className="space-y-0.5">
                <div className="text-[7.5px] font-semibold tracking-wide text-[#9a3412]">ZURAIDE ELORRIAGA</div>
                <div className="h-1 w-20 bg-slate-300" />
              </div>
            </div>
            {['EXPERIENCE', 'EDUCATION', 'SKILLS'].map((sec) => (
              <div key={sec} className="space-y-1">
                <div className="text-[5.5px] font-bold text-[#9a3412] tracking-wider">{sec}</div>
                <div className="h-1 w-full bg-slate-200" />
                <div className="h-1 w-4/5 bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'modern-cover-letter':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs p-2 overflow-hidden text-left`}>
          <div className="border border-[#9a3412]/50 h-full p-2.5 flex flex-col gap-2">
            <div className="text-[8px] font-semibold text-[#9a3412] border-b border-[#9a3412]/40 pb-1">ZURAIDE ELORRIAGA</div>
            <div className="grid grid-cols-[1fr_2fr] gap-2 flex-1">
              <div className="border-r border-[#9a3412]/40 pr-1.5 space-y-1">
                <div className="h-1 w-full bg-amber-700/60" />
                <div className="h-1 w-4/5 bg-slate-300" />
                <div className="h-1 w-3/5 bg-slate-300" />
              </div>
              <div className="space-y-1">
                <div className="h-1.5 w-14 bg-[#9a3412]/70" />
                <div className="h-1 w-full bg-slate-200" />
                <div className="h-1 w-full bg-slate-200" />
                <div className="h-1 w-5/6 bg-slate-200" />
                <div className="h-1 w-full bg-slate-200 mt-1" />
                <div className="h-1 w-3/4 bg-slate-200" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'blue-spheres-letter':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs relative overflow-hidden p-3 text-left flex flex-col justify-between`}>
          <div className="absolute -top-4 -left-4 w-20 h-20 rounded-full bg-sky-500/20 border-4 border-sky-600/35" />
          <div className="absolute -bottom-5 -right-5 w-16 h-16 rounded-full bg-sky-500/25" />
          <div className="relative flex items-center gap-2 pt-1">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-200 to-blue-400 border-2 border-white shadow-xs" />
            <div>
              <div className="text-[7px] font-bold text-[#1d4f91]">[First Name]</div>
              <div className="text-[7px] font-bold text-[#1d4f91]">[Surname]</div>
            </div>
          </div>
          <div className="relative grid grid-cols-[1fr_2fr] gap-2 flex-1 pt-3">
            <div className="space-y-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-sky-600" />
              <div className="w-2.5 h-2.5 rounded-full bg-sky-500" />
              <div className="w-2.5 h-2.5 rounded-full bg-sky-400" />
            </div>
            <div className="space-y-1">
              <div className="h-1.5 w-16 bg-slate-700" />
              <div className="h-1 w-full bg-slate-200" />
              <div className="h-1 w-full bg-slate-200" />
              <div className="h-1 w-4/5 bg-slate-200" />
              <div className="h-1 w-full bg-slate-200 mt-1" />
              <div className="h-1 w-2/3 bg-slate-200" />
            </div>
          </div>
        </div>
      );

    case 'restaurant-brochure':
      return (
        <div className={`${landscapeFrame} bg-[#18181b] border border-slate-300 shadow-xs grid grid-cols-3 overflow-hidden text-white p-1.5 gap-1`}>
          <div className="bg-zinc-900 p-1.5 flex flex-col justify-between">
            <div className="text-[5.5px] font-bold tracking-wide text-amber-300">HEADLINE TITLE</div>
            <div className="space-y-0.5">
              <div className="h-0.5 w-full bg-zinc-500" />
              <div className="h-0.5 w-4/5 bg-zinc-500" />
            </div>
          </div>
          <div className="flex flex-col gap-1">
            <div className="flex-1 rounded-full bg-[#991b1b] flex items-center justify-center p-1 text-[4.5px] text-center leading-tight">
              "QUOTE HIGHLIGHT"
            </div>
            <div className="h-7 bg-zinc-800 border border-zinc-700" />
          </div>
          <div className="bg-gradient-to-b from-amber-700/60 to-zinc-900 p-1.5 flex items-center justify-center">
            <div className="border border-amber-400/60 px-1.5 py-1 text-[5px] tracking-widest font-semibold">
              RESTAURANT
            </div>
          </div>
        </div>
      );

    case 'education-brochure':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs grid grid-cols-3 gap-1 p-1.5 overflow-hidden text-left`}>
          <div className="space-y-1.5 pt-1">
            <div className="text-[5px] font-bold text-slate-800">Title or Heading</div>
            <div className="h-1 w-full bg-slate-200" />
            <div className="h-1 w-4/5 bg-slate-200" />
            <div className="h-8 bg-amber-100 border border-amber-300 mt-2" />
          </div>
          <div className="space-y-1">
            <div className="bg-[#78350f] text-white p-1 text-[4.5px] font-semibold">Add a Heading</div>
            <div className="h-20 bg-gradient-to-br from-sky-200 via-rose-200 to-amber-200 border border-slate-200" />
          </div>
          <div className="flex flex-col justify-between">
            <div className="h-16 bg-gradient-to-b from-amber-300 to-sky-300" />
            <div className="bg-[#334155] text-white p-1.5 text-[4.5px] text-center">Organization Logo</div>
          </div>
        </div>
      );

    case 'vivid-event-brochure':
      return (
        <div className={`${landscapeFrame} bg-[#101842] border border-slate-300 shadow-xs relative overflow-hidden p-2.5 text-white flex items-center justify-between`}>
          <div className="absolute -top-3 left-10 w-10 h-10 rounded-full bg-[#e11d48]/80" />
          <div className="absolute -bottom-4 left-12 w-12 h-12 rounded-full bg-[#f59e0b]/85" />
          <div className="absolute -bottom-3 right-3 w-12 h-12 rounded-full bg-[#db2777]/80" />
          <div className="relative space-y-1 w-1/2">
            <div className="text-[6px] font-bold text-sky-300 leading-tight">HOW DO YOU GET STARTED?</div>
            <div className="h-0.5 w-14 bg-slate-400" />
            <div className="h-0.5 w-10 bg-slate-400" />
          </div>
          <div className="relative text-right">
            <div className="text-[8px] font-bold leading-tight">EVENT<br />SERIES<br />NAME</div>
          </div>
        </div>
      );

    case 'bubbles-calendar':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs relative overflow-hidden p-2 flex flex-col`}>
          <div className="flex items-center justify-between pb-1.5 border-b border-sky-200">
            <div className="w-8 h-5 rounded-b-full bg-gradient-to-r from-[#0c4a6e] to-[#0284c7]" />
            <span className="text-[6px] font-semibold text-[#0369a1]">WEEK OF [DATE]</span>
          </div>
          <div className="grid grid-cols-2 gap-1.5 pt-2 flex-1">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="border-t-2 border-[#0369a1] bg-slate-50 p-1 space-y-0.5">
                <div className="h-0.5 w-full bg-slate-300" />
                <div className="h-0.5 w-full bg-slate-200" />
                <div className="h-0.5 w-full bg-slate-200" />
              </div>
            ))}
          </div>
        </div>
      );

    case 'banner-calendar':
      return (
        <div className={`${landscapeFrame} bg-white border border-slate-200 shadow-xs p-1.5 flex flex-col`}>
          <div className="bg-[#3f6212] text-white px-2 py-1 flex items-end justify-between">
            <span className="text-[9.5px] font-bold">January</span>
            <span className="text-[5.5px]">2026</span>
          </div>
          <div className="grid grid-cols-7 gap-px flex-1 bg-slate-200 border border-slate-200 mt-1">
            {Array.from({ length: 35 }).map((_, i) => (
              <div key={i} className="bg-white" />
            ))}
          </div>
        </div>
      );

    case 'metro-report':
      return (
        <div className={`${frameSize} bg-[#0f766e] border border-slate-200 shadow-xs relative overflow-hidden p-2 flex flex-col justify-between text-left`}>
          <div className="bg-white w-2/3 h-[74%] p-2 flex flex-col justify-between shadow-xs">
            <div className="text-[6.5px] font-bold text-[#0f766e] leading-tight">[REPORT TITLE]<br />[YEAR]</div>
            <div className="space-y-0.5">
              <div className="h-0.5 w-10 bg-slate-400" />
              <div className="h-0.5 w-14 bg-slate-300" />
            </div>
          </div>
          <div className="text-right text-[5.5px] text-white/90 font-semibold">Logo Name</div>
        </div>
      );

    case 'student-report':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs p-2.5 flex flex-col items-center justify-between`}>
          <div className="w-16 h-20 bg-gradient-to-b from-slate-200 via-sky-400 to-cyan-600 rounded-xs border border-slate-200" />
          <div className="text-center space-y-0.5">
            <div className="text-[7px] font-semibold text-[#0284c7]">Report Title</div>
            <div className="text-[4.5px] text-slate-400 tracking-wider">REPORT SUBTITLE</div>
            <div className="h-0.5 w-14 bg-slate-300 mx-auto mt-1" />
          </div>
        </div>
      );

    case 'apa-paper':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs p-3 flex flex-col items-center justify-between text-center`}>
          <div className="w-full text-left text-[4.5px] text-slate-400">RUNNING HEAD: TITLE</div>
          <div className="space-y-1">
            <div className="text-[5.5px] font-semibold text-slate-800">Paper Title: Up to 12 Words</div>
            <div className="text-[4.5px] text-slate-500">Author First M. Last<br />Institutional Affiliation</div>
          </div>
          <div className="text-[4.5px] text-slate-400">Author Note</div>
        </div>
      );

    case 'award-cert':
      return (
        <div className={`${landscapeFrame} bg-white border-[6px] border-[#fda4af] shadow-xs p-2 flex flex-col items-center justify-center text-center gap-1`}>
          <div className="px-2 py-0.5 rounded-full bg-rose-100 text-[5px] text-rose-800 font-semibold">World's Best</div>
          <div className="text-[11px] font-extrabold bg-gradient-to-r from-amber-500 via-rose-500 to-sky-600 bg-clip-text text-transparent">
            Award Winner
          </div>
          <div className="text-[7px] font-semibold text-slate-800">Riku Nanako</div>
          <div className="w-4/5 flex justify-between border-t border-slate-300 pt-0.5 text-[4.5px] text-slate-400 mt-1">
            <span>Signature</span>
            <span>June 6, 2026</span>
          </div>
        </div>
      );

    case 'employee-month':
      return (
        <div className={`${landscapeFrame} bg-gradient-to-br from-[#ea580c] via-[#f97316] to-[#0d9488] border border-slate-200 shadow-xs p-2 flex items-center justify-center`}>
          <div className="bg-white w-full h-full p-2 flex flex-col items-center justify-center text-center gap-1">
            <div className="text-[5px] tracking-widest text-[#0d9488] font-bold">EMPLOYEE OF THE MONTH</div>
            <div className="text-[8px] font-bold text-[#ea580c]">Alexander Martensson</div>
            <div className="h-0.5 w-16 bg-slate-200" />
          </div>
        </div>
      );

    case 'service-invoice':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs flex flex-col justify-between overflow-hidden`}>
          <div className="bg-gradient-to-r from-emerald-300 via-teal-400 to-cyan-500 p-2 text-left">
            <div className="text-[7.5px] font-bold text-slate-900">INVOICE</div>
            <div className="text-[4.5px] text-slate-800">YOUR COMPANY</div>
          </div>
          <div className="p-2 space-y-1 flex-1">
            <div className="h-1.5 w-full bg-[#0d9488]/30" />
            <div className="h-1 w-full bg-slate-200" />
            <div className="h-1 w-full bg-slate-200" />
            <div className="h-1 w-full bg-slate-200" />
          </div>
          <div className="h-5 bg-gradient-to-r from-sky-400 to-emerald-300" />
        </div>
      );

    case 'thank-you-letter':
      return (
        <div className={`${frameSize} bg-white border border-slate-200 shadow-xs p-2.5 flex flex-col justify-between text-left`}>
          <div className="flex justify-between items-center border-b border-slate-200 pb-1">
            <div className="w-4 h-4 rounded-sm border-2 border-sky-300" />
            <div className="h-1 w-12 bg-slate-400" />
          </div>
          <div className="space-y-1.5 flex-1 pt-2">
            <div className="text-[6.5px] font-bold text-slate-800">Hiring Manager Name</div>
            <div className="h-1 w-full bg-slate-200" />
            <div className="h-1 w-full bg-slate-200" />
            <div className="h-1 w-5/6 bg-slate-200" />
            <div className="h-1 w-full bg-slate-200 mt-1" />
            <div className="h-1 w-3/4 bg-slate-200" />
          </div>
        </div>
      );

    case 'party-flyer':
      return (
        <div className={`${frameSize} bg-gradient-to-b from-indigo-100 via-purple-200 to-sky-200 border border-slate-200 shadow-xs p-3 flex flex-col items-center justify-center text-center gap-1`}>
          <div className="text-[8.5px] font-extrabold text-[#1e1b4b] leading-tight">PARTY<br />INVITATION</div>
          <div className="text-[4.5px] text-slate-700 font-medium">SATURDAY, 21 AUGUST</div>
          <div className="text-[4.5px] text-slate-600">You're Invited to Celebrate!</div>
        </div>
      );
  }
};
