import React from 'react';

interface TerminalWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
}

const TerminalWindow = ({ title, children, className = '', bodyClassName = '' }: TerminalWindowProps) => (
  <div className={`card-surface overflow-hidden ${className}`}>
    <div className="terminal-chrome">
      <span className="terminal-dot bg-destructive/70" />
      <span className="terminal-dot bg-accent/70" />
      <span className="terminal-dot bg-primary/70" />
      <span className="ml-2 text-xs font-mono text-muted-foreground truncate">{title}</span>
    </div>
    <div className={bodyClassName}>{children}</div>
  </div>
);

export default TerminalWindow;
