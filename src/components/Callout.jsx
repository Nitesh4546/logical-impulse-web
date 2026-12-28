import React from 'react';
import { Info, AlertTriangle, Lightbulb, Sparkles } from 'lucide-react';

const ICONS = {
  info: Info,
  tip: Lightbulb,
  warning: AlertTriangle,
  important: Sparkles,
};

export function Callout({ type = 'info', title, children }) {
  const Icon = ICONS[type] || Info;
  return (
    <div className={`callout callout-${type}`}>
      <div className="callout-header">
        <Icon size={16} />
        <span>{title || type.toUpperCase()}</span>
      </div>
      <div className="callout-body">{children}</div>
    </div>
  );
}
