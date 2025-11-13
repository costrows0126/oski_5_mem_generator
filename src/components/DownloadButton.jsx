import './DownloadButton.css';

function DownloadButton({ canvasRef, disabled }) {
  const downloadMeme = async () => {
    if (!canvasRef.current || disabled) return;

    try {
      const canvas = canvasRef.current;
      const dataUrl = canvas.toDataURL('image/png');
      
      // Create download link
      const link = document.createElement('a');
      link.download = `meme-${Date.now()}.png`;
      link.href = dataUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    } catch (error) {
      console.error('Error downloading meme:', error);
      alert('Failed to download meme. Please try again.');
    }
  };

  return (
    <button
      className="download-button"
      onClick={downloadMeme}
      disabled={disabled}
    >
      Download Meme
    </button>
  );
}

export default DownloadButton;

