import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Cpu,
  HardDrive,
  User,
  X,
  XCircle,
} from 'lucide-react';
import { Submission } from '../../types';

interface SubmissionCodeModalProps {
  submission: Submission | null;
  onClose: () => void;
}

export const SubmissionCodeModal: React.FC<SubmissionCodeModalProps> = ({
  submission,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!submission) return null;

  const isAC = submission.verdict === 'ACCEPTED';

  const handleCopy = () => {
    navigator.clipboard.writeText(submission.sourceCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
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
        <div className="p-5 bg-[#18181c] border-b border-[#27272a] flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`text-[11px] font-bold font-mono px-2 py-0.5 rounded border ${
                  isAC
                    ? 'bg-emerald-950/70 text-emerald-300 border-emerald-700'
                    : 'bg-rose-950/70 text-rose-300 border-rose-700'
                }`}
              >
                {submission.verdict} • {submission.score}/100 điểm
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-zinc-800 text-zinc-200 border border-zinc-700 uppercase">
                {submission.language === 'cpp' ? 'C++ 20' : 'Python 3'}
              </span>
            </div>
            <h2 className="text-lg font-bold text-zinc-100 truncate">
              {submission.problemTitle || submission.problemId}
            </h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
              <span className="flex items-center gap-1.5 text-zinc-200 font-medium">
                <User className="w-3.5 h-3.5 text-emerald-400" />
                {submission.userName}
              </span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {new Date(submission.submittedAt).toLocaleString('vi-VN')}
              </span>
              <span className="flex items-center gap-1 font-mono">
                <Cpu className="w-3.5 h-3.5 text-blue-400" />
                {submission.executionTime}s
              </span>
              <span className="flex items-center gap-1 font-mono">
                <HardDrive className="w-3.5 h-3.5 text-purple-400" />
                {submission.memoryUsage} MB
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleCopy}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 transition border ${
                copied
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200 border-zinc-700'
              }`}
            >
              {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Đã sao chép' : 'Sao chép mã nguồn'}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-zinc-800 text-zinc-400 hover:text-zinc-100 hover:bg-zinc-700 transition"
              aria-label="Đóng"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Code Body */}
        <div className="p-5 overflow-y-auto space-y-5 flex-1">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-zinc-300 mb-2">
              <Code2 className="w-4 h-4 text-emerald-400" />
              Mã nguồn học sinh đã nộp
            </div>
            <pre className="bg-[#0c0c0e] border border-[#27272a] rounded-xl p-4 overflow-x-auto text-xs font-mono leading-relaxed text-zinc-200">
              <code>{submission.sourceCode}</code>
            </pre>
          </div>

          {submission.testResults && submission.testResults.length > 0 && (
            <div>
              <h3 className="text-xs font-bold text-zinc-300 mb-2">
                Kết quả từng test case ({submission.testResults.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {submission.testResults.map((tr) => (
                  <div
                    key={tr.testNumber}
                    className={`p-2.5 rounded-lg border text-xs flex items-center justify-between ${
                      tr.passed
                        ? 'bg-emerald-950/20 border-emerald-900/50 text-emerald-300'
                        : 'bg-rose-950/20 border-rose-900/50 text-rose-300'
                    }`}
                  >
                    <span className="flex items-center gap-1.5 font-semibold">
                      {tr.passed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 text-rose-400" />
                      )}
                      Test #{tr.testNumber}
                      {tr.isHidden && (
                        <span className="text-[10px] text-zinc-400 font-normal">(Ẩn)</span>
                      )}
                    </span>
                    <span className="font-mono text-[11px]">
                      {tr.executionTime}s • {tr.memoryUsage}MB
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
