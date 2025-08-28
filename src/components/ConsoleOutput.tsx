import React from 'react';
import { Terminal } from 'lucide-react';

interface ConsoleOutputProps {
  output: string[];
  className?: string;
}

const ConsoleOutput: React.FC<ConsoleOutputProps> = ({ output, className = '' }) => {
  return (
    <div className={`bg-gradient-card rounded-lg border border-border shadow-elevated ${className}`}>
      <div className="flex items-center gap-2 px-4 py-3 border-b border-border">
        <Terminal className="w-4 h-4 text-primary" />
        <h3 className="text-sm font-medium text-foreground">Console Output</h3>
      </div>
      <div className="p-4 min-h-[100px]">
        {output.length === 0 ? (
          <p className="text-muted-foreground text-sm italic">
            Click "Run Code" to see the output...
          </p>
        ) : (
          <div className="space-y-1">
            {output.map((line, index) => (
              <div key={index} className="text-sm font-mono text-primary">
                <span className="text-muted-foreground mr-2">›</span>
                {line}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ConsoleOutput;