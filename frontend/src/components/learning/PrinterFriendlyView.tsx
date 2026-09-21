import React from 'react';
import { CourseModule } from '../../types';
import {
  Printer,
  FileText,
  CheckCircle,
  Code2,
  ArrowLeft
} from 'lucide-react';

interface PrinterFriendlyViewProps {
  modules: CourseModule[];
  activeModuleId: string;
  onClosePrintMode: () => void;
}

export const PrinterFriendlyView: React.FC<PrinterFriendlyViewProps> = ({
  modules,
  activeModuleId,
  onClosePrintMode
}) => {
  const currentModule = modules.find(m => m.id === activeModuleId) || modules[0];
  const cheatsheet = currentModule?.cheatsheet;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 p-4 sm:p-8 print:p-0 print:bg-white print:text-black">
      {/* Top Banner with Print Button (Hidden in Print) */}
      <div className="max-w-4xl mx-auto mb-6 flex items-center justify-between bg-slate-800 border border-slate-700 p-4 rounded-2xl print:hidden shadow-lg">
        <div className="flex items-center gap-3">
          <button
            onClick={onClosePrintMode}
            className="flex items-center gap-1.5 bg-slate-700 hover:bg-slate-600 px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Learning Lab</span>
          </button>
          <div>
            <h2 className="font-bold text-sm text-white flex items-center gap-2">
              <span>Printer-Friendly Study Sheet:</span>
              <span className="text-indigo-400">{currentModule.title}</span>
            </h2>
            <p className="text-xs text-slate-400">High-contrast, ink-saving black & white reference notes.</p>
          </div>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-5 py-2 rounded-xl text-xs shadow-md shadow-indigo-600/30 transition-all hover:scale-105"
        >
          <Printer className="w-4 h-4" />
          <span>Print / Save as PDF</span>
        </button>
      </div>

      {/* Printable Sheet Container */}
      <div className="max-w-4xl mx-auto bg-white text-black p-8 sm:p-12 rounded-3xl print:rounded-none print:shadow-none shadow-2xl space-y-8 font-sans border border-slate-300 print:border-none">
        {/* Header */}
        <div className="border-b-2 border-black pb-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono font-bold tracking-wider uppercase text-gray-700">
              <span>.NET LearnLab • C# Student Study Notes</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-black mt-1">
              {currentModule.title}
            </h1>
            <p className="text-xs text-gray-600 mt-0.5">
              Target Level: {currentModule.difficulty} • Category: {currentModule.category}
            </p>
          </div>

          <div className="text-right font-mono text-xs text-gray-500">
            <div>Printer Edition</div>
            <div>{new Date().toLocaleDateString()}</div>
          </div>
        </div>

        {/* Core Takeaways / Summary */}
        {cheatsheet && (
          <div className="border-2 border-black p-4 rounded-xl space-y-2">
            <h3 className="text-sm font-bold uppercase tracking-wide flex items-center gap-2">
              <FileText className="w-4 h-4" />
              <span>Core Takeaways & Summary</span>
            </h3>
            <p className="text-xs sm:text-sm text-gray-800 leading-relaxed">
              {cheatsheet.summary || cheatsheet.coreTakeaways}
            </p>
          </div>
        )}

        {/* Key Concepts List (if present) */}
        {cheatsheet?.keyConcepts && cheatsheet.keyConcepts.length > 0 && (
          <div className="space-y-2 border border-black p-4 rounded-xl">
            <h3 className="text-sm font-bold uppercase tracking-wide border-b border-black pb-1">
              Essential Concepts & Commands
            </h3>
            <ul className="list-disc list-inside space-y-1 text-xs text-gray-800">
              {cheatsheet.keyConcepts.map((kc: string, idx: number) => (
                <li key={idx} className="leading-relaxed"><strong>{kc}</strong></li>
              ))}
            </ul>
          </div>
        )}

        {/* Code Snippets List (if present) */}
        {cheatsheet?.codeSnippets && cheatsheet.codeSnippets.length > 0 && (
          <div className="space-y-2 border border-black p-4 rounded-xl">
            <h3 className="text-sm font-bold uppercase tracking-wide border-b border-black pb-1">
              Key Syntax Reference Snippets
            </h3>
            <div className="space-y-2">
              {cheatsheet.codeSnippets.map((snip: string, idx: number) => (
                <pre key={idx} className="p-2.5 bg-gray-100 border border-black font-mono text-xs text-black rounded-lg overflow-x-auto">
                  <code>{snip}</code>
                </pre>
              ))}
            </div>
          </div>
        )}

        {/* Black & White Architectural Diagrams */}
        {currentModule.lessons[0]?.blackAndWhiteDiagramSvg && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wide border-b border-black pb-1">
              Architectural Concept Schematic
            </h3>
            <div
              className="border border-black p-4 rounded-xl flex items-center justify-center bg-gray-50"
              dangerouslySetInnerHTML={{ __html: currentModule.lessons[0].blackAndWhiteDiagramSvg }}
            />
          </div>
        )}

        {/* ASCII Art Schematic (if present) */}
        {cheatsheet?.diagrams?.map((diag, i) => (
          <div key={i} className="space-y-2">
            <h4 className="text-xs font-bold uppercase tracking-wide text-gray-800">
              {diag.title}
            </h4>
            {diag.asciiArt && (
              <pre className="p-3 bg-gray-100 border border-black font-mono text-xs text-black rounded-lg overflow-x-auto">
                <code>{diag.asciiArt}</code>
              </pre>
            )}
          </div>
        ))}

        {/* Syntax Rules & Common Pitfalls Table */}
        {cheatsheet?.syntaxRules && cheatsheet.syntaxRules.length > 0 && (
          <div className="space-y-3">
            <h3 className="text-sm font-bold uppercase tracking-wide border-b border-black pb-1">
              Syntax Rules & Gotchas
            </h3>
            <table className="w-full text-left text-xs border-collapse border border-black">
              <thead>
                <tr className="bg-gray-100 border-b border-black">
                  <th className="p-2.5 font-bold border-r border-black w-1/4">Concept</th>
                  <th className="p-2.5 font-bold border-r border-black w-1/3">C# Syntax Pattern</th>
                  <th className="p-2.5 font-bold border-r border-black w-1/4">Rule</th>
                  <th className="p-2.5 font-bold">Common Pitfall</th>
                </tr>
              </thead>
              <tbody>
                {cheatsheet.syntaxRules.map((rule, idx) => (
                  <tr key={idx} className="border-b border-black">
                    <td className="p-2 font-semibold border-r border-black">{rule.concept}</td>
                    <td className="p-2 font-mono border-r border-black bg-gray-50">{rule.syntax}</td>
                    <td className="p-2 border-r border-black">{rule.rule}</td>
                    <td className="p-2 text-gray-700 italic">{rule.commonPitfall}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Mnemonics & Memory Tricks */}
        {cheatsheet?.mnemonics && cheatsheet.mnemonics.length > 0 && (
          <div className="space-y-2 border-t border-black pt-4">
            <h3 className="text-xs font-bold uppercase tracking-wide text-gray-800">
              Memory Tricks & Quick Mnemonics
            </h3>
            <ul className="list-disc list-inside space-y-1 text-xs text-gray-800">
              {cheatsheet.mnemonics.map((m, idx) => (
                <li key={idx}><strong>{m}</strong></li>
              ))}
            </ul>
          </div>
        )}

        {currentModule.lessons.filter(lesson => lesson.learningGuide).map(lesson => (
          <section key={lesson.id} className="space-y-4 border-t-2 border-black pt-6">
            <h2 className="text-xl font-bold">{lesson.title}</h2>
            <p className="text-sm">{lesson.beginnerAnalogy}</p>
            <h3 className="font-bold text-sm">Learning goals</h3>
            <ul className="list-disc pl-5 text-sm">
              {lesson.learningGuide!.objectives.map(goal => <li key={goal}>{goal}</li>)}
            </ul>
            {lesson.learningGuide!.sections.map(section => (
              <div key={section.title} className="space-y-2 text-sm leading-relaxed">
                <h3 className="font-bold">{section.title}</h3>
                {section.paragraphs.map((text, index) => <p key={index}>{text}</p>)}
              </div>
            ))}
            <h3 className="font-bold text-sm">Practice</h3>
            <p className="text-sm">{lesson.learningGuide!.practice.task}</p>
            <h3 className="font-bold text-sm">Worked answer</h3>
            <p className="whitespace-pre-wrap text-sm">{lesson.learningGuide!.practice.solution}</p>
          </section>
        ))}

        {/* Footer */}
        <div className="border-t border-gray-400 pt-4 text-center text-[10px] text-gray-500 flex items-center justify-between">
          <span>.NET LearnLab • Interactive Learning Portal</span>
          <span>Printer-Optimized High Contrast</span>
          <span>Study notes</span>
        </div>
      </div>
    </div>
  );
};
