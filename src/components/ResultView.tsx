import React, { useState, useRef } from 'react';
import { Download, RefreshCcw } from 'lucide-react';
import './ResultView.css';

interface ResultViewProps {
  originalImage: string;
  resultImage: string;
  onReset: () => void;
}

export const ResultView: React.FC<ResultViewProps> = ({ originalImage, resultImage, onReset }) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = resultImage;
    link.download = 'removed-background.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSliderPosition(Number(e.target.value));
  };

  return (
    <div className="result-container glass-panel animate-fade-in">
      <div className="result-header mb-8 text-center">
        <h2>Background Removed Successfully!</h2>
        <p className="text-muted">Use the slider to compare before and after.</p>
      </div>

      <div className="comparison-container" ref={containerRef}>
        {/* Background Image (Checkerboard for transparency) */}
        <div className="checkerboard-bg"></div>

        {/* Result Image (Transparent) */}
        <img src={resultImage} alt="Result" className="comparison-image" />

        {/* Original Image (Clipped) */}
        <div 
          className="original-image-wrapper"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <img src={originalImage} alt="Original" className="comparison-image" />
        </div>

        {/* Slider Handle Visual */}
        <div 
          className="slider-line"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="slider-button">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6"></polyline>
            </svg>
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6"></polyline>
            </svg>
          </div>
        </div>

        {/* Invisible Input Range */}
        <input 
          type="range" 
          min="0" 
          max="100" 
          value={sliderPosition} 
          onChange={handleSliderChange}
          className="comparison-slider"
        />
      </div>

      <div className="action-buttons mt-8">
        <button className="btn btn-secondary" onClick={onReset}>
          <RefreshCcw size={18} />
          Try Another
        </button>
        <button className="btn btn-primary" onClick={handleDownload}>
          <Download size={18} />
          Download HD
        </button>
      </div>
    </div>
  );
};
