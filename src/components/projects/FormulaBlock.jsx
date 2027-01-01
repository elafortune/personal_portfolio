import { useEffect, useRef } from 'react';
import katex from 'katex';

function renderInlineMath(text) {
  const html = text.replace(/\$([^$]+)\$/g, (_, latex) =>
    katex.renderToString(latex, { displayMode: false, throwOnError: false })
  );
  return html;
}

function FormulaBlock({ name, latex, description }) {
  const formulaRef = useRef(null);

  useEffect(() => {
    if (formulaRef.current && latex) {
      katex.render(latex, formulaRef.current, {
        displayMode: true,
        throwOnError: false,
        trust: false
      });
    }
  }, [latex]);

  const paragraphs = description ? description.split('\n\n') : [];

  return (
    <div className="border border-line overflow-hidden">
      <div className="px-5 py-3 bg-mist">
        <span className="font-semibold">
          {name}
        </span>
      </div>
      <div className="px-5 py-6">
        <div
          ref={formulaRef}
          className="overflow-x-auto"
        />
        {paragraphs.length > 0 && (
          <div className="text-muted text-base leading-relaxed mt-5 max-w-3xl space-y-3">
            {paragraphs.map((para, i) => (
              <p
                key={i}
                dangerouslySetInnerHTML={{ __html: renderInlineMath(para) }}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default FormulaBlock;
