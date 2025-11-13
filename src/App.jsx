import { useState, useRef } from 'react';
import ImageSelector from './components/ImageSelector';
import MemeCanvas from './components/MemeCanvas';
import TextControls from './components/TextControls';
import DownloadButton from './components/DownloadButton';
import './App.css';

function App() {
  const [imageUrl, setImageUrl] = useState(null);
  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [topFontSize, setTopFontSize] = useState(60);
  const [bottomFontSize, setBottomFontSize] = useState(60);
  const [topTextColor, setTopTextColor] = useState('#ffffff');
  const [bottomTextColor, setBottomTextColor] = useState('#ffffff');
  const canvasRef = useRef(null);

  return (
    <div className="app">
      <header className="app-header">
        <h1>Meme Generator</h1>
        <p>Create hilarious memes in seconds!</p>
      </header>

      <main className="app-main">
        <div className="left-panel">
          <ImageSelector onImageSelect={setImageUrl} />
          <TextControls
            topText={topText}
            bottomText={bottomText}
            topFontSize={topFontSize}
            bottomFontSize={bottomFontSize}
            topTextColor={topTextColor}
            bottomTextColor={bottomTextColor}
            onTopTextChange={setTopText}
            onBottomTextChange={setBottomText}
            onTopFontSizeChange={setTopFontSize}
            onBottomFontSizeChange={setBottomFontSize}
            onTopTextColorChange={setTopTextColor}
            onBottomTextColorChange={setBottomTextColor}
          />
        </div>

        <div className="right-panel">
          <MemeCanvas
            ref={canvasRef}
            imageUrl={imageUrl}
            topText={topText}
            bottomText={bottomText}
            topFontSize={topFontSize}
            bottomFontSize={bottomFontSize}
            topTextColor={topTextColor}
            bottomTextColor={bottomTextColor}
          />
          <div className="download-container">
            <DownloadButton canvasRef={canvasRef} disabled={!imageUrl} />
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
