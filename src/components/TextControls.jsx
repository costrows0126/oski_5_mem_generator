import './TextControls.css';

function TextControls({
  topText,
  bottomText,
  topFontSize,
  bottomFontSize,
  topTextColor,
  bottomTextColor,
  onTopTextChange,
  onBottomTextChange,
  onTopFontSizeChange,
  onBottomFontSizeChange,
  onTopTextColorChange,
  onBottomTextColorChange,
}) {
  const handleTopFontSizeDrag = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const minSize = 20;
    const maxSize = 200;
    const newSize = minSize + (percentage / 100) * (maxSize - minSize);
    onTopFontSizeChange(Math.round(newSize));
  };

  const handleBottomFontSizeDrag = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    const minSize = 20;
    const maxSize = 200;
    const newSize = minSize + (percentage / 100) * (maxSize - minSize);
    onBottomFontSizeChange(Math.round(newSize));
  };

  const handleMouseDown = (handler) => {
    const handleMouseMove = (e) => {
      handler(e);
    };

    const handleMouseUp = () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  };

  const getTopHandlePosition = () => {
    const minSize = 20;
    const maxSize = 200;
    const percentage = ((topFontSize - minSize) / (maxSize - minSize)) * 100;
    return Math.max(0, Math.min(100, percentage));
  };

  const getBottomHandlePosition = () => {
    const minSize = 20;
    const maxSize = 200;
    const percentage = ((bottomFontSize - minSize) / (maxSize - minSize)) * 100;
    return Math.max(0, Math.min(100, percentage));
  };

  return (
    <div className="text-controls">
      <div className="control-group">
        <label htmlFor="top-text">Top Text</label>
        <input
          id="top-text"
          type="text"
          value={topText}
          onChange={(e) => onTopTextChange(e.target.value)}
          placeholder="Enter top text..."
          className="text-input"
        />
        <div className="font-size-control">
          <label>Font Size: {topFontSize}px</label>
          <div
            className="slider-track"
            onMouseDown={(e) => {
              e.preventDefault();
              handleMouseDown(handleTopFontSizeDrag);
              handleTopFontSizeDrag(e);
            }}
          >
            <div
              className="slider-handle"
              style={{ left: `${getTopHandlePosition()}%` }}
            />
          </div>
        </div>
        <div className="color-control">
          <label htmlFor="top-color">Text Color</label>
          <div className="color-picker-wrapper">
            <input
              id="top-color"
              type="color"
              value={topTextColor}
              onChange={(e) => onTopTextColorChange(e.target.value)}
              className="color-picker"
            />
            <span className="color-value">{topTextColor}</span>
          </div>
        </div>
      </div>

      <div className="control-group">
        <label htmlFor="bottom-text">Bottom Text</label>
        <input
          id="bottom-text"
          type="text"
          value={bottomText}
          onChange={(e) => onBottomTextChange(e.target.value)}
          placeholder="Enter bottom text..."
          className="text-input"
        />
        <div className="font-size-control">
          <label>Font Size: {bottomFontSize}px</label>
          <div
            className="slider-track"
            onMouseDown={(e) => {
              e.preventDefault();
              handleMouseDown(handleBottomFontSizeDrag);
              handleBottomFontSizeDrag(e);
            }}
          >
            <div
              className="slider-handle"
              style={{ left: `${getBottomHandlePosition()}%` }}
            />
          </div>
        </div>
        <div className="color-control">
          <label htmlFor="bottom-color">Text Color</label>
          <div className="color-picker-wrapper">
            <input
              id="bottom-color"
              type="color"
              value={bottomTextColor}
              onChange={(e) => onBottomTextColorChange(e.target.value)}
              className="color-picker"
            />
            <span className="color-value">{bottomTextColor}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TextControls;

