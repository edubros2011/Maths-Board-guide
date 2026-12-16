import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import { normalizeLatexDelimiters } from "../utils/parseChapterMarkdown";

interface MathMarkdownProps {
  content: string;
  className?: string;
}

export function MathMarkdown({ content, className = "" }: MathMarkdownProps) {
  const normalized = normalizeLatexDelimiters(content);

  return (
    <div
      className={`math-prose text-slate-700 dark:text-slate-200 leading-relaxed ${className}`}
    >
      <ReactMarkdown
        remarkPlugins={[remarkMath]}
        rehypePlugins={[rehypeKatex]}
        components={{
          h1: ({ children }) => (
            <h2 className="text-xl font-semibold text-slate-900 dark:text-slate-50 mt-5 mb-2.5 tracking-tight">
              {children}
            </h2>
          ),
          h2: ({ children }) => (
            <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-50 mt-5 mb-2 tracking-tight">
              {children}
            </h3>
          ),
          h3: ({ children }) => (
            <h4 className="text-base font-semibold text-slate-900 dark:text-slate-100 mt-4 mb-1.5">
              {children}
            </h4>
          ),
          h4: ({ children }) => (
            <h5 className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-3 mb-1">
              {children}
            </h5>
          ),
          p: ({ children }) => (
            <p className="mb-3 last:mb-0 text-[15px] leading-7">{children}</p>
          ),
          ul: ({ children }) => (
            <ul className="mb-3 space-y-1.5 list-disc pl-5 text-[15px] leading-7 marker:text-slate-400 dark:marker:text-slate-500">
              {children}
            </ul>
          ),
          ol: ({ children }) => (
            <ol className="mb-3 space-y-1.5 list-decimal pl-5 text-[15px] leading-7 marker:text-slate-500 dark:marker:text-slate-400 marker:font-medium">
              {children}
            </ol>
          ),
          li: ({ children }) => <li className="pl-1">{children}</li>,
          strong: ({ children }) => (
            <strong className="font-semibold text-slate-900 dark:text-white">
              {children}
            </strong>
          ),
          blockquote: ({ children }) => (
            <blockquote className="my-3 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50/90 dark:bg-slate-800/70 px-4 py-3 text-slate-700 dark:text-slate-200">
              {children}
            </blockquote>
          ),
          table: ({ children }) => (
            <div className="my-4 overflow-x-auto rounded-lg border border-slate-200 dark:border-slate-700">
              <table className="w-full border-collapse text-left text-sm tabular-nums">
                {children}
              </table>
            </div>
          ),
          thead: ({ children }) => (
            <thead className="bg-slate-50 dark:bg-slate-800/90 border-b border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-semibold">
              {children}
            </thead>
          ),
          th: ({ children }) => (
            <th className="px-3.5 py-2.5 text-xs font-semibold">{children}</th>
          ),
          td: ({ children }) => (
            <td className="px-3.5 py-2.5 border-t border-slate-100 dark:border-slate-800 align-top">
              {children}
            </td>
          ),
          code: ({ children }) => (
            <code className="font-mono text-[13px] bg-slate-100 dark:bg-slate-800 text-slate-800 dark:text-slate-100 px-1.5 py-0.5 rounded">
              {children}
            </code>
          ),
        }}
      >
        {normalized}
      </ReactMarkdown>
    </div>
  );
}
