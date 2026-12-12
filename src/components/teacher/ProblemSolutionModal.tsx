import React, { useState } from 'react';
import {
  BookOpen,
  Check,
  Code2,
  Copy,
  FileText,
  Lightbulb,
  ListChecks,
  X,
} from 'lucide-react';
import { Problem } from '../../types';

interface ProblemSolutionModalProps {
  problem: Problem | null;
  onClose: () => void;
}

export const ProblemSolutionModal: React.FC<ProblemSolutionModalProps> = ({
  problem,
  onClose,
}) => {
  const [copiedLang, setCopiedLang] = useState<'python' | 'cpp' | null>(null);

  if (!problem) return null;

  const handleCopy = (lang: 'python' | 'cpp', code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedLang(lang);
    setTimeout(() => setCopiedLang(null), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-[#141418] border border-[#27272a] rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-5 bg-[#18181c] border-b border-[#27272a] flex items-start justify-between gap-4">
          <div className="space-y-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-950/70 text-emerald-300 border border-emerald-700">
                {problem.difficulty}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-200 border border-zinc-700">
                Rating {problem.rating}
              </span>
              {problem.topicTitle && (
                <span className="text-[11px] px-2 py-0.5 rounded bg-blue-950/60 text-blue-300 border border-blue-800/60">
                  {problem.topicTitle}
                </span>
              )}
            </div>
            <h2 className="text-lg font-bold text-zinc-100">{problem.title}</h2>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 transition shrink-0"
            aria-label="Đóng"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1 text-xs">
          {/* Statement */}
          <section className="space-y-2">
            <h3 className="font-bold text-zinc-200 flex items-center gap-2 text-sm">
              <FileText className="w-4 h-4 text-zinc-400" />
              Đề bài
            </h3>
            <div className="p-4 bg-[#18181c] border border-[#27272a] rounded-xl space-y-2 text-zinc-300 leading-relaxed whitespace-pre-line">
              <p>{problem.statement}</p>
              {problem.inputFormat && (
                <p>
                  <strong className="text-zinc-100">Đầu vào:</strong> {problem.inputFormat}
                </p>
              )}
              {problem.outputFormat && (
                <p>
                  <strong className="text-zinc-100">Đầu ra:</strong> {problem.outputFormat}
                </p>
              )}
              {problem.constraints && (
                <p>
                  <strong className="text-zinc-100">Ràng buộc:</strong> {problem.constraints}
                </p>
              )}
            </div>
          </section>

          {/* Editorial */}
          <section className="space-y-2">
            <h3 className="font-bold text-emerald-300 flex items-center gap-2 text-sm">
              <BookOpen className="w-4 h-4 text-emerald-400" />
              Hướng dẫn giải (Editorial)
            </h3>
            <div className="p-4 bg-emerald-950/20 border border-emerald-800/40 rounded-xl text-zinc-200 leading-relaxed whitespace-pre-line">
              {problem.editorial ||
                'Chưa có hướng dẫn giải chi tiết cho bài tập này.'}
            </div>
          </section>

          {/* Hints */}
          {problem.hints && problem.hints.length > 0 && (
            <section className="space-y-2">
              <h3 className="font-bold text-amber-300 flex items-center gap-2 text-sm">
                <Lightbulb className="w-4 h-4 text-amber-400" />
                Gợi ý ({problem.hints.length})
              </h3>
              <ul className="p-4 bg-amber-950/15 border border-amber-800/40 rounded-xl space-y-1.5 text-zinc-300 list-disc list-inside">
                {problem.hints.map((hint, idx) => (
                  <li key={idx}>{hint}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Python Solution */}
          {problem.solutionPython && (
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-zinc-200 flex items-center gap-2 text-sm">
                  <Code2 className="w-4 h-4 text-emerald-400" />
                  Lời giải mẫu Python 3
                </h3>
                <button
                  onClick={() => handleCopy('python', problem.solutionPython || '')}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 text-[11px] font-semibold flex items-center gap-1.5 transition"
                >
                  {copiedLang === 'python' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedLang === 'python' ? 'Đã chép' : 'Sao chép'}
                </button>
              </div>
              <pre className="bg-[#0c0c0e] border border-[#27272a] rounded-xl p-4 overflow-x-auto font-mono text-emerald-300 leading-relaxed">
                <code>{problem.solutionPython}</code>
              </pre>
            </section>
          )}

          {/* C++ Solution */}
          {problem.solutionCpp && (
            <section className="space-y-2">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-zinc-200 flex items-center gap-2 text-sm">
                  <Code2 className="w-4 h-4 text-blue-400" />
                  Lời giải mẫu C++ 20
                </h3>
                <button
                  onClick={() => handleCopy('cpp', problem.solutionCpp || '')}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-zinc-200 text-[11px] font-semibold flex items-center gap-1.5 transition"
                >
                  {copiedLang === 'cpp' ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  {copiedLang === 'cpp' ? 'Đã chép' : 'Sao chép'}
                </button>
              </div>
              <pre className="bg-[#0c0c0e] border border-[#27272a] rounded-xl p-4 overflow-x-auto font-mono text-blue-200 leading-relaxed">
                <code>{problem.solutionCpp}</code>
              </pre>
            </section>
          )}

          {!problem.solutionPython && !problem.solutionCpp && (
            <div className="p-4 bg-zinc-900/60 border border-zinc-800 rounded-xl text-zinc-400 text-center">
              Chưa có code mẫu cho bài tập này.
            </div>
          )}

          {/* Test Cases (including hidden) */}
          {problem.testCases && problem.testCases.length > 0 && (
            <section className="space-y-2">
              <h3 className="font-bold text-zinc-200 flex items-center gap-2 text-sm">
                <ListChecks className="w-4 h-4 text-purple-400" />
                Bộ Test Case chấm bài ({problem.testCases.length})
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {problem.testCases.map((tc, idx) => (
                  <div
                    key={tc.id}
                    className="p-3 bg-[#18181c] border border-[#27272a] rounded-xl space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-zinc-200">
                        Test #{idx + 1}
                      </span>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded ${
                          tc.isHidden
                            ? 'bg-purple-950 text-purple-300 border border-purple-800'
                            : 'bg-zinc-800 text-zinc-300 border border-zinc-700'
                        }`}
                      >
                        {tc.isHidden ? 'Test ẩn' : 'Test mẫu'} • {tc.scoreWeight}%
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 font-mono text-[11px]">
                      <div>
                        <span className="text-zinc-500 block mb-0.5">Input</span>
                        <pre className="bg-[#0c0c0e] border border-zinc-800 rounded p-2 overflow-x-auto text-zinc-200 max-h-24">
                          {tc.input}
                        </pre>
                      </div>
                      <div>
                        <span className="text-zinc-500 block mb-0.5">Output</span>
                        <pre className="bg-[#0c0c0e] border border-zinc-800 rounded p-2 overflow-x-auto text-emerald-300 max-h-24">
                          {tc.expectedOutput}
                        </pre>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
};
