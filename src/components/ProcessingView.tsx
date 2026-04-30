import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';
import './ProcessingView.css';

interface ProcessingViewProps {
  progress: number;
}

export const ProcessingView: React.FC<ProcessingViewProps> = ({ progress }) => {
  return (
    <div className="processing-container glass-panel text-center animate-fade-in">
      <div className="processing-icon-wrapper mb-8">
        <Loader2 size={64} className="animate-spin text-accent" />
        <Sparkles size={24} className="sparkles-icon" />
      </div>
      
      <h2 className="mb-2">Removing Background...</h2>
      <p className="text-muted mb-8">
        Our AI is analyzing your image. This happens entirely on your device for maximum privacy.
      </p>

      <div className="progress-bar-container">
        <div 
          className="progress-bar-fill"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <div className="progress-text mt-4">
        {progress}% Complete
      </div>
    </div>
  );
};
