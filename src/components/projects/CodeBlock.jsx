import { PrismLight as SyntaxHighlighter } from 'react-syntax-highlighter';
import python from 'react-syntax-highlighter/dist/esm/languages/prism/python';
import cpp from 'react-syntax-highlighter/dist/esm/languages/prism/cpp';
import bash from 'react-syntax-highlighter/dist/esm/languages/prism/bash';
import { oneDark } from 'react-syntax-highlighter/dist/esm/styles/prism';

SyntaxHighlighter.registerLanguage('python', python);
SyntaxHighlighter.registerLanguage('cpp', cpp);
SyntaxHighlighter.registerLanguage('bash', bash);

const customStyle = {
  margin: 0,
  borderRadius: 0,
  background: '#12261F',
  fontSize: '0.875rem',
  lineHeight: '1.6',
  padding: '1.5rem'
};

function CodeBlock({ title, language = 'python', snippet, description }) {
  return (
    <div className="border border-line overflow-hidden">
      <div className="px-5 py-3 bg-mist flex items-center justify-between">
        <span className="font-semibold">{title}</span>
        <span className="text-sm text-muted">
          {language}
        </span>
      </div>
      <div className="overflow-x-auto">
        <SyntaxHighlighter
          language={language}
          style={oneDark}
          customStyle={customStyle}
          codeTagProps={{ style: { background: 'none' } }}
          showLineNumbers
          lineNumberStyle={{ color: '#7E968C', minWidth: '2.5em' }}
        >
          {snippet}
        </SyntaxHighlighter>
      </div>
      {description && (
        <div className="px-5 py-4">
          <p className="text-muted text-base max-w-3xl">{description}</p>
        </div>
      )}
    </div>
  );
}

export default CodeBlock;
