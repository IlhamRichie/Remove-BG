import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { Dropzone } from './components/Dropzone';
import { ProcessingView } from './components/ProcessingView';
import { ResultView } from './components/ResultView';
import { removeBackground } from './utils/bgRemoval';

type AppState = 'IDLE' | 'PROCESSING' | 'RESULT';

function App() {
  const [appState, setAppState] = useState<AppState>('IDLE');
  const [progress, setProgress] = useState(0);
  const [originalImage, setOriginalImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);

  const handleImageSelect = async (file: File) => {
    try {
      setAppState('PROCESSING');
      setProgress(0);
      
      // Create URL for original image
      const origUrl = URL.createObjectURL(file);
      setOriginalImage(origUrl);

      // Process image
      const resultBlob = await removeBackground(file, (p) => setProgress(p));
      
      // Create URL for result image
      const resUrl = URL.createObjectURL(resultBlob);
      setResultImage(resUrl);
      
      setAppState('RESULT');
    } catch (error) {
      console.error("Failed to remove background:", error);
      alert(`Failed to process image: ${error instanceof Error ? error.message : 'Unknown error'}\nPlease try another one.`);
      setAppState('IDLE');
    }
  };

  const handleReset = () => {
    if (originalImage) URL.revokeObjectURL(originalImage);
    if (resultImage) URL.revokeObjectURL(resultImage);
    setOriginalImage(null);
    setResultImage(null);
    setAppState('IDLE');
    setProgress(0);
  };

  return (
    <div className="app-wrapper">
      <header className="container">
        <div className="logo text-gradient">
          <Sparkles />
          MagicBG
        </div>
        <nav>
          <a href="#" className="text-muted" style={{ textDecoration: 'none', marginRight: '20px' }}>Features</a>
          <a href="#" className="text-muted" style={{ textDecoration: 'none' }}>Privacy</a>
        </nav>
      </header>

      <main className="container">
        {appState === 'IDLE' && (
          <div className="hero-section text-center mb-8 animate-fade-in" style={{ maxWidth: '800px' }}>
            <h1 className="mb-4">
              Remove Backgrounds <br/>
              <span className="text-gradient">in Seconds.</span>
            </h1>
            <p className="text-muted mb-8" style={{ fontSize: '1.125rem' }}>
              100% Client-side. Free. Unlimited. Private. <br/>
              Our advanced AI runs entirely in your browser, meaning your images never leave your device.
            </p>
            <Dropzone onImageSelect={handleImageSelect} />
          </div>
        )}

        {appState === 'PROCESSING' && (
          <ProcessingView progress={progress} />
        )}

        {appState === 'RESULT' && originalImage && resultImage && (
          <ResultView 
            originalImage={originalImage} 
            resultImage={resultImage} 
            onReset={handleReset} 
          />
        )}
      </main>

      <footer className="container text-center text-muted" style={{ padding: '24px 0', fontSize: '0.875rem' }}>
        <p>© {new Date().getFullYear()} MagicBG. Built with React & @imgly/background-removal.</p>
      </footer>
    </div>
  );
}

export default App;
