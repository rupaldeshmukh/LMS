import type { LearningGuide as Guide } from '../../types';

const panel = 'space-y-3 rounded-xl border border-slate-700 p-4 text-sm leading-7 print:border-black print:text-black';

export function LearningGuideIntro({ guide }: { guide: Guide }) {
  return (
    <div className="space-y-5 text-slate-200 print:text-black">
      <section className={panel}>
        <h3 className="font-bold">Before you begin</h3>
        <ul className="list-disc pl-5 space-y-1">
          {guide.prerequisites.map(item => <li key={item}>{item}</li>)}
        </ul>
        <h3 className="font-bold">By the end, you can</h3>
        <ul className="list-disc pl-5 space-y-1">
          {guide.objectives.map(item => <li key={item}>{item}</li>)}
        </ul>
      </section>
      <section className={panel}>
        <h3 className="font-bold">New words, in plain language</h3>
        <dl className="space-y-3">
          {guide.vocabulary.map(item => (
            <div key={item.term}>
              <dt className="font-semibold text-indigo-300 print:text-black">{item.term}</dt>
              <dd>{item.meaning}</dd>
            </div>
          ))}
        </dl>
      </section>
      {guide.sections.map(section => (
        <section key={section.title} className="space-y-3 text-sm leading-7">
          <h3 className="text-base font-bold">{section.title}</h3>
          {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
        </section>
      ))}
      <section className={panel}>
        <h3 className="font-bold">{guide.runMode === 'studio' ? 'Try the example' : 'Local project lab'}</h3>
        <p>{guide.runMode === 'studio'
          ? 'Load the example into C# Studio, predict the output, then run it. Real execution needs the .NET backend; the offline preview is a limited simulation. You can also run the example in a local console project.'
          : 'Run this example in the local project described below. It needs files, packages, or a web server that the C# Studio console does not provide.'}</p>
        <ol className="list-decimal pl-5 space-y-2">
          {guide.setupInstructions.map(item => <li key={item} className="whitespace-pre-wrap break-words">{item}</li>)}
        </ol>
      </section>
    </div>
  );
}

export function LearningGuidePractice({ guide }: { guide: Guide }) {
  return (
    <div className="space-y-5 text-slate-200 print:text-black">
      <section className={panel}>
        <h3 className="font-bold">Expected result</h3>
        <pre className="whitespace-pre-wrap font-mono text-xs rounded-lg bg-slate-950 p-3 print:bg-white print:border print:border-black">{guide.expectedOutput}</pre>
      </section>
      <section className={panel}>
        <h3 className="font-bold">Your turn</h3>
        <p>{guide.practice.task}</p>
        <details>
          <summary className="cursor-pointer font-semibold text-indigo-300 print:text-black">Show a hint</summary>
          <p className="mt-2">{guide.practice.hint}</p>
        </details>
        <details>
          <summary className="cursor-pointer font-semibold text-emerald-300 print:text-black">Show the worked answer</summary>
          <p className="mt-2 whitespace-pre-wrap">{guide.practice.solution}</p>
        </details>
      </section>
      <section className={panel}>
        <h3 className="font-bold">Common mistakes and how to recover</h3>
        <ul className="list-disc pl-5 space-y-2">
          {guide.commonMistakes.map(item => <li key={item}>{item}</li>)}
        </ul>
      </section>
      <section className="text-xs leading-6 space-y-2 text-slate-400 print:text-black">
        <h3 className="font-bold">Further reading</h3>
        <p>Original LearnLab explanations and exercises, informed by these topics. PDF page numbers count from the first page of the supplied file.</p>
        <ul className="list-disc pl-5 space-y-2">
          {guide.sources.map(source => (
            <li key={`${source.title}-${source.chapter}`}>
              {source.title} — {source.chapter}{source.pdfPages && ` (PDF pages ${source.pdfPages})`}
              {source.url && <> · <a className="underline text-indigo-300 print:text-black" href={source.url} target="_blank" rel="noreferrer">Official documentation</a></>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
