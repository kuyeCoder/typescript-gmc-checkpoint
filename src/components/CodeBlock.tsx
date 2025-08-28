import React from 'react';

interface CodeBlockProps {
  title: string;
  language: 'typescript' | 'javascript';
  code: string;
  className?: string;
}

const CodeBlock: React.FC<CodeBlockProps> = ({ title, language, code, className = '' }) => {
  const highlightSyntax = (code: string, lang: 'typescript' | 'javascript') => {
    // Simple syntax highlighting for the demo
    return code
      .replace(/(interface|class|implements|extends|constructor|private|public|void|string|number|new|return|console|log)/g, 
        '<span class="text-syntax-keyword font-semibold">$1</span>')
      .replace(/('.*?'|".*?")/g, '<span class="text-syntax-string">$1</span>')
      .replace(/(\/\/.*$)/gm, '<span class="text-syntax-comment italic">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="text-syntax-number">$1</span>')
      .replace(/(Vehicle|Car)/g, '<span class="text-syntax-class font-semibold">$1</span>')
      .replace(/(start|make|model|year)/g, '<span class="text-syntax-function">$1</span>');
  };

  return (
    <div className={`bg-gradient-card rounded-lg border border-border shadow-elevated ${className}`}>
      <div className="flex items-center justify-between px-4 py-3 border-b border-border">
        <h3 className="text-sm font-medium text-foreground">{title}</h3>
        <span className="text-xs text-muted-foreground uppercase tracking-wide">
          {language}
        </span>
      </div>
      <div className="p-4">
        <pre className="text-sm font-mono leading-relaxed text-foreground overflow-x-auto">
          <code 
            dangerouslySetInnerHTML={{ 
              __html: highlightSyntax(code, language) 
            }} 
          />
        </pre>
      </div>
    </div>
  );
};

export default CodeBlock;