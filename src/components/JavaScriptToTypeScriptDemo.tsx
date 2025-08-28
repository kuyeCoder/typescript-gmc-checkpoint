import React, { Component } from 'react';
import CodeBlock from './CodeBlock';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Separator } from './ui/separator';

// =============================================================================
// STEP 1: FUNCTIONAL COMPONENT CONVERSION
// =============================================================================

/**
 * ORIGINAL JAVASCRIPT VERSION:
 * - No type definitions for props
 * - Runtime errors if wrong prop types are passed
 * - No IntelliSense support
 */

/**
 * TYPESCRIPT VERSION:
 * Step 1: Define an interface for component props
 * This ensures type safety and provides better developer experience
 */
interface GreetingProps {
  name: string; // Define that 'name' must be a string
  age?: number; // Optional prop (note the '?' - this makes it optional)
  isVip?: boolean; // Another optional prop to show more TypeScript features
}

/**
 * CONVERTED TYPESCRIPT FUNCTIONAL COMPONENT:
 * - Uses React.FC (Function Component) type
 * - Props are typed using our GreetingProps interface
 * - Destructuring with type safety
 * - Default values can be provided for optional props
 */
const Greeting: React.FC<GreetingProps> = ({ 
  name, 
  age = 25, // Default value for optional prop
  isVip = false 
}) => {
  return (
    <div className="p-4 bg-gradient-subtle rounded-lg border border-border">
      <h3 className="text-lg font-semibold text-foreground">Hello, {name}!</h3>
      {age && <p className="text-muted-foreground">Age: {age}</p>}
      {isVip && <span className="text-primary text-sm font-medium">⭐ VIP Member</span>}
    </div>
  );
};

// =============================================================================
// STEP 2: CLASS COMPONENT CONVERSION  
// =============================================================================

/**
 * TYPESCRIPT CLASS COMPONENT CONVERSION:
 * Step 1: Define interfaces for Props and State
 * Step 2: Use generic types with Component<Props, State>
 * Step 3: Type all methods and properties
 */

// Define the props interface (empty in this case, but good practice)
interface CounterProps {
  initialCount?: number; // Optional initial count
  maxCount?: number; // Optional maximum count limit
}

// Define the state interface - this is crucial for type safety
interface CounterState {
  count: number; // The count must be a number
  isMaxReached?: boolean; // Optional flag to track if max is reached
}

/**
 * CONVERTED TYPESCRIPT CLASS COMPONENT:
 * - Extends Component with generic types <Props, State>
 * - State is properly typed using our CounterState interface
 * - Methods have explicit return types
 * - Constructor properly initializes state with types
 */
class Counter extends Component<CounterProps, CounterState> {
  // Constructor with proper typing (optional but recommended)
  constructor(props: CounterProps) {
    super(props);
    
    // Initialize state with proper typing
    this.state = {
      count: props.initialCount || 0,
      isMaxReached: false
    };
  }

  // Method with explicit return type annotation
  increment = (): void => {
    const { maxCount = 100 } = this.props;
    
    this.setState(prevState => {
      const newCount = prevState.count + 1;
      return {
        count: newCount,
        isMaxReached: newCount >= maxCount
      };
    });
  };

  // Method to reset counter (additional functionality to show more TS features)
  reset = (): void => {
    this.setState({
      count: this.props.initialCount || 0,
      isMaxReached: false
    });
  };

  // Render method with explicit return type
  render(): React.ReactNode {
    const { count, isMaxReached } = this.state;
    
    return (
      <div className="p-4 bg-gradient-card rounded-lg border border-border">
        <div className="space-y-4">
          <div>
            <p className="text-lg font-semibold text-foreground">Count: {count}</p>
            {isMaxReached && (
              <p className="text-destructive text-sm">Maximum count reached!</p>
            )}
          </div>
          
          <div className="flex gap-2">
            <Button 
              onClick={this.increment}
              disabled={isMaxReached}
              variant={isMaxReached ? "secondary" : "default"}
            >
              Increment
            </Button>
            <Button 
              onClick={this.reset}
              variant="outline"
            >
              Reset
            </Button>
          </div>
        </div>
      </div>
    );
  }
}

// =============================================================================
// MAIN DEMO COMPONENT
// =============================================================================

const JavaScriptToTypeScriptDemo: React.FC = () => {
  // JavaScript code examples
  const jsGreetingCode = `import React from 'react';

const Greeting = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;`;

  const jsCounterCode = `import React, { Component } from 'react';

class Counter extends Component {
  state = {
    count: 0
  };

  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;`;

  // TypeScript code examples
  const tsGreetingCode = `import React from 'react';

// Step 1: Define interface for props
interface GreetingProps {
  name: string;        // Required prop
  age?: number;        // Optional prop
  isVip?: boolean;     // Optional prop
}

// Step 2: Type the functional component
const Greeting: React.FC<GreetingProps> = ({ 
  name, 
  age = 25,           // Default value
  isVip = false 
}) => {
  return (
    <div>
      <h3>Hello, {name}!</h3>
      {age && <p>Age: {age}</p>}
      {isVip && <span>⭐ VIP Member</span>}
    </div>
  );
};

export default Greeting;`;

  const tsCounterCode = `import React, { Component } from 'react';

// Step 1: Define Props interface
interface CounterProps {
  initialCount?: number;
  maxCount?: number;
}

// Step 2: Define State interface
interface CounterState {
  count: number;
  isMaxReached?: boolean;
}

// Step 3: Type the class component
class Counter extends Component<CounterProps, CounterState> {
  constructor(props: CounterProps) {
    super(props);
    
    this.state = {
      count: props.initialCount || 0,
      isMaxReached: false
    };
  }

  increment = (): void => {
    const { maxCount = 100 } = this.props;
    
    this.setState(prevState => {
      const newCount = prevState.count + 1;
      return {
        count: newCount,
        isMaxReached: newCount >= maxCount
      };
    });
  };

  render(): React.ReactNode {
    const { count, isMaxReached } = this.state;
    
    return (
      <div>
        <p>Count: {count}</p>
        <button 
          onClick={this.increment}
          disabled={isMaxReached}
        >
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;`;

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-primary bg-clip-text text-transparent">
          JavaScript to TypeScript Conversion
        </h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Step-by-step guide to converting React components from JavaScript to TypeScript
          with type safety, better IntelliSense, and enhanced developer experience.
        </p>
      </div>

      {/* Conversion Steps Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-primary">🎯 Conversion Steps Overview</CardTitle>
          <CardDescription>
            Key steps to convert React components to TypeScript
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">📋 Functional Components:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>1. Define Props interface</li>
                <li>2. Type the component with React.FC</li>
                <li>3. Add optional props with default values</li>
                <li>4. Ensure return type safety</li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-foreground">🏛️ Class Components:</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>1. Define Props & State interfaces</li>
                <li>2. Use Component&lt;Props, State&gt;</li>
                <li>3. Type constructor and methods</li>
                <li>4. Add explicit return types</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Functional Component Conversion */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">
          🔧 Functional Component Conversion
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <CodeBlock
              title="❌ Original JavaScript"
              language="javascript"
              code={jsGreetingCode}
            />
            <div className="bg-destructive/10 p-4 rounded-lg border border-destructive/20">
              <h4 className="font-semibold text-destructive mb-2">Issues with JavaScript:</h4>
              <ul className="text-sm space-y-1 text-destructive/90">
                <li>• No type checking for props</li>
                <li>• Runtime errors possible</li>
                <li>• No IntelliSense support</li>
                <li>• Harder to refactor safely</li>
              </ul>
            </div>
          </div>
          
          <div className="space-y-4">
            <CodeBlock
              title="✅ Converted TypeScript"
              language="typescript"
              code={tsGreetingCode}
            />
            <div className="bg-primary/10 p-4 rounded-lg border border-primary/20">
              <h4 className="font-semibold text-primary mb-2">Benefits of TypeScript:</h4>
              <ul className="text-sm space-y-1 text-primary/90">
                <li>• Compile-time type checking</li>
                <li>• Excellent IntelliSense</li>
                <li>• Self-documenting code</li>
                <li>• Safe refactoring</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Live Example */}
        <Card>
          <CardHeader>
            <CardTitle>🚀 Live TypeScript Functional Component</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <Greeting name="John Doe" age={28} isVip={true} />
              <Greeting name="Jane Smith" />
            </div>
          </CardContent>
        </Card>
      </div>

      <Separator />

      {/* Class Component Conversion */}
      <div className="space-y-6">
        <h2 className="text-2xl font-bold text-foreground">
          🏛️ Class Component Conversion
        </h2>
        
        <div className="grid lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            <CodeBlock
              title="❌ Original JavaScript"
              language="javascript"
              code={jsCounterCode}
            />
          </div>
          
          <div className="space-y-4">
            <CodeBlock
              title="✅ Converted TypeScript"
              language="typescript"
              code={tsCounterCode}
            />
          </div>
        </div>

        {/* Live Example */}
        <Card>
          <CardHeader>
            <CardTitle>🚀 Live TypeScript Class Component</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="font-medium mb-2">Default Counter:</h4>
                <Counter />
              </div>
              <div>
                <h4 className="font-medium mb-2">Counter with Max Limit (5):</h4>
                <Counter initialCount={3} maxCount={5} />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Takeaways */}
      <Card className="bg-gradient-subtle">
        <CardHeader>
          <CardTitle className="text-primary">🎓 Key Takeaways</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-6 text-sm">
            <div>
              <h4 className="font-semibold mb-2 text-foreground">Type Safety</h4>
              <p className="text-muted-foreground">
                Catch errors at compile time rather than runtime, making your code more reliable.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-foreground">Developer Experience</h4>
              <p className="text-muted-foreground">
                Better IntelliSense, autocomplete, and refactoring capabilities in your IDE.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-foreground">Self-Documentation</h4>
              <p className="text-muted-foreground">
                Interfaces serve as living documentation for your component APIs.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default JavaScriptToTypeScriptDemo;