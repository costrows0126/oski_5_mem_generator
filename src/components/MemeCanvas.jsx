import { useEffect, forwardRef } from 'react';
import './MemeCanvas.css';

const MemeCanvas = forwardRef(function MemeCanvas({ imageUrl, topText, bottomText, topFontSize, bottomFontSize, topTextColor, bottomTextColor }, canvasRef) {

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageUrl) return;

    const ctx = canvas.getContext('2d');
    const img = new Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      // Set canvas size to match image
      canvas.width = img.width;
      canvas.height = img.height;

      // Draw image
      ctx.drawImage(img, 0, 0);

      // Configure text style
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.strokeStyle = 'black';
      ctx.lineWidth = Math.max(canvas.width / 100, 4); // Thicker black border

      // Draw top text
      if (topText) {
        const fontSize = topFontSize || Math.max(canvas.width / 15, 30);
        ctx.font = `bold ${fontSize}px Impact, Arial Black, sans-serif`;
        ctx.fillStyle = topTextColor || '#ffffff';
        const x = canvas.width / 2;
        const y = 20;
        
        // Draw stroke first (black border), then fill (colored text)
        ctx.strokeText(topText, x, y);
        ctx.fillText(topText, x, y);
      }

      // Draw bottom text
      if (bottomText) {
        const fontSize = bottomFontSize || Math.max(canvas.width / 15, 30);
        ctx.font = `bold ${fontSize}px Impact, Arial Black, sans-serif`;
        ctx.fillStyle = bottomTextColor || '#ffffff';
        const x = canvas.width / 2;
        
        // Measure text to position at bottom
        const metrics = ctx.measureText(bottomText);
        const y = canvas.height - metrics.actualBoundingBoxDescent - fontSize - 20;
        
        // Draw stroke first (black border), then fill (colored text)
        ctx.strokeText(bottomText, x, y);
        ctx.fillText(bottomText, x, y);
      }
    };

    img.onerror = () => {
      console.error('Error loading image');
    };

    img.src = imageUrl;
  }, [imageUrl, topText, bottomText, topFontSize, bottomFontSize, topTextColor, bottomTextColor]);

  if (!imageUrl) {
    return (
      <div className="canvas-placeholder">
        <p>Select or upload an image to get started</p>
      </div>
    );
  }

  return (
    <div className="canvas-container">
      <canvas ref={canvasRef} className="meme-canvas" />
    </div>
  );
});

export default MemeCanvas;

