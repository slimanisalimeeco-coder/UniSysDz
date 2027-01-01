import React, { useState } from 'react';
import { HelpCircle, X } from 'lucide-react';
import { Language } from '../../../types/os';
import { LayoutState } from './designPresets';

interface ParagraphModalProps {
  lang: Language;
  layout: LayoutState;
  rtl: boolean;
  onApply: (nextLayout: LayoutState, nextRtl: boolean, saveAsDefault?: boolean) => void;
  onClose: () => void;
}

export const ParagraphModal: React.FC<ParagraphModalProps> = ({
  lang,
  layout,
  rtl,
  onApply,
  onClose,
}) => {
  const isAr = lang === 'ar';
  const [tab, setTab] = useState<'indents' | 'breaks'>('indents');
  const [draft, setDraft] = useState<LayoutState>({ ...layout });
  const [draftRtl, setDraftRtl] = useState<boolean>(rtl);
  const [showHelpTip, setShowHelpTip] = useState(false);
  const [showTabsPopup, setShowTabsPopup] = useState(false);
  const [defaultTabStopCm, setDefaultTabStopCm] = useState('1.27');
  const [savedDefaultFlash, setSavedDefaultFlash] = useState(false);

  const previewLineHeight =
    draft.lineSpacingMode === 'single'
      ? 1.05
      : draft.lineSpacingMode === '1.5'
      ? 1.45
      : draft.lineSpacingMode === 'double'
      ? 1.9
      : Math.max(0.85, Math.min(2.4, draft.lineSpacingAt || 1.16));

  const sampleTextAlign =
    draft.alignment === 'justify' ? 'justify' : draft.alignment;

  const firstLineIndentPx =
    draft.specialIndent === 'firstline'
      ? Math.round((draft.specialByCm || 0) * 14)
      : draft.specialIndent === 'hanging'
      ? -Math.round((draft.specialByCm || 0) * 14)
      : 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/35 backdrop-blur-[1px] p-3 select-none"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-[430px] bg-[#f0f0f0] dark:bg-slate-900 border border-slate-400 dark:border-slate-700 shadow-2xl text-[11.5px] text-slate-900 dark:text-slate-100 rounded-sm overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center justify-between px-3 py-2 bg-white dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800">
          <span className="text-[12px] text-slate-700 dark:text-slate-200">
            {isAr ? 'فقرة' : 'Paragraph'}
          </span>
          <div className="flex items-center gap-1">
            <button
              type="button"
              title="Help"
              onClick={() => setShowHelpTip((v) => !v)}
              className="w-6 h-6 flex items-center justify-center rounded hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              <HelpCircle className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              title="Close"
              onClick={onClose}
              className="w-6 h-6 flex items-center justify-center rounded hover:bg-red-500 hover:text-white text-slate-600 dark:text-slate-300 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {showHelpTip && (
          <div className="px-3 py-1.5 bg-sky-50 dark:bg-sky-950/60 border-b border-sky-200 dark:border-sky-800 text-[10.5px] text-sky-900 dark:text-sky-200">
            {isAr
              ? 'اضبط المحاذاة والمسافات البادئة وتباعد الأسطر وفواصل الصفحات ثم اضغط OK للتطبيق.'
              : 'Configure paragraph alignment, indents, spacing, and pagination rules. Click OK to apply to your document.'}
          </div>
        )}

        {/* Tabs */}
        <div className="px-3 pt-2.5 flex items-end gap-0.5 border-b border-slate-300 dark:border-slate-700 bg-[#f0f0f0] dark:bg-slate-900">
          <button
            type="button"
            onClick={() => setTab('indents')}
            className={`px-3 py-1 text-[11px] border border-b-0 rounded-t-xs cursor-pointer ${
              tab === 'indents'
                ? 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 font-medium -mb-px pb-1.5 text-slate-900 dark:text-white'
                : 'bg-[#e6e6e6] dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            Indents and Spacing
          </button>
          <button
            type="button"
            onClick={() => setTab('breaks')}
            className={`px-3 py-1 text-[11px] border border-b-0 rounded-t-xs cursor-pointer ${
              tab === 'breaks'
                ? 'bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600 font-medium -mb-px pb-1.5 text-slate-900 dark:text-white'
                : 'bg-[#e6e6e6] dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            Line and Page Breaks
          </button>
        </div>

        {/* Body */}
        <div className="bg-white dark:bg-slate-800/70 p-3.5 space-y-3">
          {tab === 'indents' ? (
            <>
              {/* General */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                  <span>General</span>
                  <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                </div>

                <div className="grid grid-cols-[90px_135px_1fr] items-center gap-y-1.5 gap-x-2 pl-2">
                  <label className="text-[11px]">Alignment:</label>
                  <select
                    value={draft.alignment}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        alignment: e.target.value as LayoutState['alignment'],
                      }))
                    }
                    className="h-6 px-1.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px]"
                  >
                    <option value="left">Left</option>
                    <option value="center">Centered</option>
                    <option value="right">Right</option>
                    <option value="justify">Justified</option>
                  </select>
                  <div />

                  <label className="text-[11px]">Outline level:</label>
                  <select
                    value={draft.outlineLevel}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        outlineLevel: e.target.value as LayoutState['outlineLevel'],
                      }))
                    }
                    className="h-6 px-1.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px]"
                  >
                    <option value="body">Body Text</option>
                    <option value="1">Level 1</option>
                    <option value="2">Level 2</option>
                    <option value="3">Level 3</option>
                  </select>
                  <label className={`flex items-center gap-1.5 text-[11px] ${draft.outlineLevel === 'body' ? 'opacity-45' : 'cursor-pointer'}`}>
                    <input
                      type="checkbox"
                      disabled={draft.outlineLevel === 'body'}
                      checked={draft.collapsedByDefault}
                      onChange={(e) => setDraft((d) => ({ ...d, collapsedByDefault: e.target.checked }))}
                      className="accent-[#2b579a]"
                    />
                    <span>Collapsed by default</span>
                  </label>

                  <span className="text-[11px]">Direction:</span>
                  <div className="col-span-2 flex items-center gap-5">
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="para-dir"
                        checked={draftRtl}
                        onChange={() => setDraftRtl(true)}
                        className="accent-[#2b579a]"
                      />
                      <span>Right-to-left</span>
                    </label>
                    <label className="flex items-center gap-1.5 cursor-pointer">
                      <input
                        type="radio"
                        name="para-dir"
                        checked={!draftRtl}
                        onChange={() => setDraftRtl(false)}
                        className="accent-[#2b579a]"
                      />
                      <span>Left-to-right</span>
                    </label>
                  </div>
                </div>
              </div>

              {/* Indentation */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                  <span>Indentation</span>
                  <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                </div>

                <div className="grid grid-cols-[1fr_1fr] gap-3 pl-2">
                  <div className="space-y-1.5">
                    <label className="flex items-center justify-between gap-2">
                      <span>Before text:</span>
                      <div className="flex items-center border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900">
                        <input
                          type="number"
                          step={0.2}
                          min={0}
                          max={6}
                          value={draft.indentLeftCm}
                          onChange={(e) =>
                            setDraft((d) => ({
                              ...d,
                              indentLeftCm: Math.max(0, Math.min(6, Number(e.target.value) || 0)),
                            }))
                          }
                          className="w-14 h-5 px-1.5 text-[11px] tabular-nums bg-transparent outline-none"
                        />
                        <span className="pr-1.5 text-[10px] text-slate-500">cm</span>
                      </div>
                    </label>
                    <label className="flex items-center justify-between gap-2">
                      <span>After text:</span>
                      <div className="flex items-center border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900">
                        <input
                          type="number"
                          step={0.2}
                          min={0}
                          max={6}
                          value={draft.indentRightCm}
                          onChange={(e) =>
                            setDraft((d) => ({
                              ...d,
                              indentRightCm: Math.max(0, Math.min(6, Number(e.target.value) || 0)),
                            }))
                          }
                          className="w-14 h-5 px-1.5 text-[11px] tabular-nums bg-transparent outline-none"
                        />
                        <span className="pr-1.5 text-[10px] text-slate-500">cm</span>
                      </div>
                    </label>
                  </div>

                  <div className="grid grid-cols-[1fr_72px] gap-x-2 gap-y-1 items-end">
                    <div>
                      <div className="text-[10.5px] mb-0.5">Special:</div>
                      <select
                        value={draft.specialIndent}
                        onChange={(e) =>
                          setDraft((d) => ({
                            ...d,
                            specialIndent: e.target.value as LayoutState['specialIndent'],
                          }))
                        }
                        className="w-full h-5 px-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px]"
                      >
                        <option value="none">(none)</option>
                        <option value="firstline">First line</option>
                        <option value="hanging">Hanging</option>
                      </select>
                    </div>
                    <div>
                      <div className="text-[10.5px] mb-0.5">By:</div>
                      <input
                        type="number"
                        step={0.1}
                        min={0}
                        max={4}
                        disabled={draft.specialIndent === 'none'}
                        value={draft.specialIndent === 'none' ? '' : draft.specialByCm}
                        onChange={(e) =>
                          setDraft((d) => ({
                            ...d,
                            specialByCm: Math.max(0, Math.min(4, Number(e.target.value) || 0)),
                          }))
                        }
                        className="w-full h-5 px-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px] tabular-nums disabled:bg-slate-100 dark:disabled:bg-slate-950"
                      />
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-1.5 pl-2 cursor-pointer text-[11px]">
                  <input
                    type="checkbox"
                    checked={draft.mirrorIndents}
                    onChange={(e) => setDraft((d) => ({ ...d, mirrorIndents: e.target.checked }))}
                    className="accent-[#2b579a]"
                  />
                  <span>Mirror indents</span>
                </label>
              </div>

              {/* Spacing */}
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                  <span>Spacing</span>
                  <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                </div>

                <div className="grid grid-cols-[1fr_1fr] gap-3 pl-2">
                  <div className="space-y-1.5">
                    <label className="flex items-center justify-between gap-2">
                      <span>Before:</span>
                      <div className="flex items-center border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900">
                        <input
                          type="number"
                          step={2}
                          min={0}
                          max={48}
                          value={draft.spaceBeforePt}
                          onChange={(e) =>
                            setDraft((d) => ({
                              ...d,
                              spaceBeforePt: Math.max(0, Math.min(48, Number(e.target.value) || 0)),
                            }))
                          }
                          className="w-14 h-5 px-1.5 text-[11px] tabular-nums bg-transparent outline-none"
                        />
                        <span className="pr-1.5 text-[10px] text-slate-500">pt</span>
                      </div>
                    </label>
                    <label className="flex items-center justify-between gap-2">
                      <span>After:</span>
                      <div className="flex items-center border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900">
                        <input
                          type="number"
                          step={2}
                          min={0}
                          max={48}
                          value={draft.spaceAfterPt}
                          onChange={(e) =>
                            setDraft((d) => ({
                              ...d,
                              spaceAfterPt: Math.max(0, Math.min(48, Number(e.target.value) || 0)),
                            }))
                          }
                          className="w-14 h-5 px-1.5 text-[11px] tabular-nums bg-transparent outline-none"
                        />
                        <span className="pr-1.5 text-[10px] text-slate-500">pt</span>
                      </div>
                    </label>
                  </div>

                  <div className="grid grid-cols-[1fr_72px] gap-x-2 gap-y-1 items-end">
                    <div>
                      <div className="text-[10.5px] mb-0.5">Line spacing:</div>
                      <select
                        value={draft.lineSpacingMode}
                        onChange={(e) => {
                          const mode = e.target.value as LayoutState['lineSpacingMode'];
                          setDraft((d) => ({
                            ...d,
                            lineSpacingMode: mode,
                            lineSpacingAt:
                              mode === 'single' ? 1 : mode === '1.5' ? 1.5 : mode === 'double' ? 2 : d.lineSpacingAt || 1.16,
                          }));
                        }}
                        className="w-full h-5 px-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px]"
                      >
                        <option value="single">Single</option>
                        <option value="1.5">1.5 lines</option>
                        <option value="double">Double</option>
                        <option value="atleast">At least</option>
                        <option value="exactly">Exactly</option>
                        <option value="multiple">Multiple</option>
                      </select>
                    </div>
                    <div>
                      <div className="text-[10.5px] mb-0.5">At:</div>
                      <input
                        type="number"
                        step={0.05}
                        min={0.5}
                        max={3}
                        value={draft.lineSpacingAt}
                        onChange={(e) =>
                          setDraft((d) => ({
                            ...d,
                            lineSpacingAt: Math.max(0.5, Math.min(3, Number(e.target.value) || 1.16)),
                          }))
                        }
                        className="w-full h-5 px-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px] tabular-nums"
                      />
                    </div>
                  </div>
                </div>

                <label className="flex items-center gap-1.5 pl-2 cursor-pointer text-[11px]">
                  <input
                    type="checkbox"
                    checked={draft.dontAddSpaceSameStyle}
                    onChange={(e) => setDraft((d) => ({ ...d, dontAddSpaceSameStyle: e.target.checked }))}
                    className="accent-[#2b579a]"
                  />
                  <span>Don't add space between paragraphs of the same style</span>
                </label>
              </div>
            </>
          ) : (
            <>
              {/* Pagination */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                  <span>Pagination</span>
                  <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                </div>
                <div className="pl-2 space-y-1.5">
                  {[
                    { key: 'widowOrphan' as const, label: 'Widow/Orphan control' },
                    { key: 'keepWithNext' as const, label: 'Keep with next' },
                    { key: 'keepLinesTogether' as const, label: 'Keep lines together' },
                    { key: 'pageBreakBefore' as const, label: 'Page break before' },
                  ].map((item) => (
                    <label key={item.key} className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={draft[item.key]}
                        onChange={(e) => setDraft((d) => ({ ...d, [item.key]: e.target.checked }))}
                        className="accent-[#2b579a]"
                      />
                      <span>{item.label}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Formatting exceptions */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                  <span>Formatting exceptions</span>
                  <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                </div>
                <div className="pl-2 space-y-1.5">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={draft.suppressLineNumbers}
                      onChange={(e) => setDraft((d) => ({ ...d, suppressLineNumbers: e.target.checked }))}
                      className="accent-[#2b579a]"
                    />
                    <span>Suppress line numbers</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={draft.dontHyphenate}
                      onChange={(e) => setDraft((d) => ({ ...d, dontHyphenate: e.target.checked }))}
                      className="accent-[#2b579a]"
                    />
                    <span>Don't hyphenate</span>
                  </label>
                </div>
              </div>

              {/* Textbox options */}
              <div className="space-y-1.5 pt-1">
                <div className="flex items-center gap-2 text-[11px] text-slate-700 dark:text-slate-300">
                  <span>Textbox options</span>
                  <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
                </div>
                <div className="pl-2 space-y-1">
                  <div className="text-[11px]">Tight wrap:</div>
                  <select
                    value={draft.tightWrap}
                    onChange={(e) =>
                      setDraft((d) => ({
                        ...d,
                        tightWrap: e.target.value as LayoutState['tightWrap'],
                      }))
                    }
                    className="w-40 h-6 px-1.5 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-[11px]"
                  >
                    <option value="none">None</option>
                    <option value="all">All lines</option>
                    <option value="topBottom">Top and bottom</option>
                    <option value="left">Left only</option>
                    <option value="right">Right only</option>
                  </select>
                </div>
              </div>
              <div className="h-6" />
            </>
          )}

          {/* Live Preview */}
          <div className="space-y-1 pt-1">
            <div className="flex items-center gap-2 text-[11px] text-slate-700 dark:text-slate-300">
              <span>Preview</span>
              <div className="flex-1 h-px bg-slate-200 dark:bg-slate-700" />
            </div>
            <div
              dir={draftRtl ? 'rtl' : 'ltr'}
              className="border border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-950 px-4 py-2 text-[7.5px] leading-[1.3] overflow-hidden"
            >
              <p className="text-slate-400 dark:text-slate-500">
                Previous Paragraph Previous Paragraph Previous Paragraph Previous Paragraph Previous Paragraph Previous Paragraph
              </p>
              <p
                style={{
                  textAlign: sampleTextAlign,
                  marginTop: `${Math.min(18, Math.round(draft.spaceBeforePt * 0.5))}px`,
                  marginBottom: `${Math.min(18, Math.round(draft.spaceAfterPt * 0.5))}px`,
                  paddingLeft: `${Math.round(draft.indentLeftCm * 10)}px`,
                  paddingRight: `${Math.round(draft.indentRightCm * 10)}px`,
                  textIndent: `${firstLineIndentPx}px`,
                  lineHeight: previewLineHeight,
                }}
                className="text-slate-900 dark:text-slate-100 font-medium my-1.5"
              >
                Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text Sample Text
              </p>
              <p className="text-slate-400 dark:text-slate-500">
                Following Paragraph Following Paragraph Following Paragraph Following Paragraph Following Paragraph Following Paragraph
              </p>
            </div>
          </div>

          {showTabsPopup && (
            <div className="flex items-center justify-between gap-2 px-2.5 py-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-[10.5px]">
              <span>Default tab stops (cm):</span>
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={defaultTabStopCm}
                  onChange={(e) => setDefaultTabStopCm(e.target.value)}
                  className="w-14 h-5 px-1 border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-950"
                />
                <button
                  type="button"
                  onClick={() => setShowTabsPopup(false)}
                  className="px-2 py-0.5 border border-slate-400 bg-white dark:bg-slate-800 cursor-pointer"
                >
                  Set
                </button>
              </div>
            </div>
          )}

          {savedDefaultFlash && (
            <div className="text-[10.5px] text-emerald-700 dark:text-emerald-400">
              Saved as default paragraph layout for new documents.
            </div>
          )}
        </div>

        {/* Footer buttons */}
        <div className="flex items-center justify-between px-3.5 py-2.5 bg-[#f0f0f0] dark:bg-slate-900 border-t border-slate-300 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowTabsPopup((v) => !v)}
              className="px-3.5 py-1 bg-[#e1e1e1] dark:bg-slate-800 hover:bg-[#d7d7d7] border border-slate-400 dark:border-slate-600 text-[11px] cursor-pointer"
            >
              Tabs...
            </button>
            <button
              type="button"
              onClick={() => {
                onApply(draft, draftRtl, true);
                setSavedDefaultFlash(true);
                setTimeout(() => setSavedDefaultFlash(false), 1600);
              }}
              className="px-3.5 py-1 bg-[#e1e1e1] dark:bg-slate-800 hover:bg-[#d7d7d7] border border-slate-400 dark:border-slate-600 text-[11px] cursor-pointer"
            >
              Set As Default
            </button>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onApply(draft, draftRtl, false);
                onClose();
              }}
              className="px-5 py-1 bg-[#e1e1e1] dark:bg-slate-800 hover:bg-[#d7d7d7] border border-[#0078d7] ring-1 ring-[#0078d7]/40 text-[11px] font-medium cursor-pointer"
            >
              OK
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-1 bg-[#e1e1e1] dark:bg-slate-800 hover:bg-[#d7d7d7] border border-slate-400 dark:border-slate-600 text-[11px] cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
