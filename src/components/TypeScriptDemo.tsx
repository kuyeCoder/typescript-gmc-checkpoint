import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Play, RefreshCw } from 'lucide-react';
import CodeBlock from './CodeBlock';
import ConsoleOutput from './ConsoleOutput';

const TypeScriptDemo: React.FC = () => {
  const [output, setOutput] = useState<string[]>([]);
  const [isRunning, setIsRunning] = useState(false);

  // TypeScript code with comprehensive comments
  const typeScriptCode = `// Define the Vehicle interface with required properties and method
interface Vehicle {
  make: string;     // Brand of the vehicle (e.g., "Toyota", "Ford")
  model: string;    // Model name (e.g., "Camry", "Mustang")
  year: number;     // Manufacturing year
  start(): void;    // Method to start the vehicle engine
}

// Implement the Car class that follows the Vehicle contract
class Car implements Vehicle {
  // Properties required by the Vehicle interface
  make: string;
  model: string;
  year: number;

  // Constructor to initialize the car properties
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Override the start method with car-specific implementation
  start(): void {
    console.log('Car engine started');
  }
}

// Create a new instance of the Car class
const myCar = new Car('Toyota', 'Camry', 2023);

// Call the start method to demonstrate functionality
myCar.start();`;

  // Compiled JavaScript output
  const javaScriptCode = `// Compiled JavaScript output (ES2015+)
"use strict";

// The interface disappears in JavaScript - it's only for TypeScript checking

// Car class implementation remains largely the same
class Car {
    // Constructor to initialize the car properties
    constructor(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    
    // Start method implementation
    start() {
        console.log('Car engine started');
    }
}

// Create a new instance of the Car class
const myCar = new Car('Toyota', 'Camry', 2023);

// Call the start method
myCar.start();`;

  const runCode = async () => {
    setIsRunning(true);
    setOutput([]);
    
    // Simulate code execution
    setTimeout(() => {
      try {
        // Simulate the actual execution
        const Vehicle = undefined; // Interface doesn't exist at runtime
        
        class Car {
          public make: string;
          public model: string;
          public year: number;
          
          constructor(make: string, model: string, year: number) {
            this.make = make;
            this.model = model;
            this.year = year;
          }
          
          start(): string {
            return 'Car engine started';
          }
        }
        
        const myCar = new Car('Toyota', 'Camry', 2023);
        const result = myCar.start();
        
        setOutput([
          'Code executed successfully!',
          `Created car: ${myCar.make} ${myCar.model} (${myCar.year})`,
          result
        ]);
      } catch (error) {
        setOutput([`Error: ${error}`]);
      } finally {
        setIsRunning(false);
      }
    }, 800);
  };

  const resetOutput = () => {
    setOutput([]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          TypeScript Vehicle Interface Demo
        </h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          A clean demonstration of TypeScript interfaces, class implementation, and the compiled JavaScript output.
        </p>
        
        {/* Action buttons */}
        <div className="flex gap-3 justify-center">
          <Button 
            onClick={runCode} 
            disabled={isRunning}
            className="bg-primary hover:bg-primary/90 text-primary-foreground shadow-glow"
          >
            {isRunning ? (
              <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <Play className="w-4 h-4 mr-2" />
            )}
            {isRunning ? 'Running...' : 'Run Code'}
          </Button>
          <Button 
            onClick={resetOutput} 
            variant="secondary"
            disabled={output.length === 0}
          >
            Clear Output
          </Button>
        </div>
      </div>

      {/* Code blocks side by side */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CodeBlock
          title="TypeScript Source Code"
          language="typescript"
          code={typeScriptCode}
        />
        
        <CodeBlock
          title="Compiled JavaScript Output"
          language="javascript"
          code={javaScriptCode}
        />
      </div>

      {/* Console output */}
      <ConsoleOutput output={output} />

      {/* Educational notes */}
      <div className="bg-gradient-card rounded-lg border border-border p-6 shadow-elevated">
        <h3 className="text-lg font-semibold text-foreground mb-4">Key Learning Points</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
          <div>
            <h4 className="font-medium text-foreground mb-2">TypeScript Features:</h4>
            <ul className="space-y-1 list-disc list-inside">
              <li>Interface defines a contract for classes</li>
              <li>Type safety at compile time</li>
              <li>Method signatures with return types</li>
              <li>Property type annotations</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-foreground mb-2">JavaScript Output:</h4>
            <ul className="space-y-1 list-disc list-inside">
              <li>Interfaces are removed (type erasure)</li>
              <li>Clean ES6+ class syntax</li>
              <li>Runtime behavior preserved</li>
              <li>No type information at runtime</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TypeScriptDemo;