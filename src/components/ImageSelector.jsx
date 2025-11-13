import { useState } from 'react';
import './ImageSelector.css';

const MEME_TEMPLATES = [
  { id: 1, name: 'Drake', url: 'https://i.imgflip.com/30b1gx.jpg' },
  { id: 2, name: 'Distracted Boyfriend', url: 'https://i.imgflip.com/1ur9b0.jpg' },
  { id: 3, name: 'Expanding Brain', url: 'https://i.imgflip.com/1jhl0v.jpg' },
  { id: 4, name: 'Two Buttons', url: 'https://i.imgflip.com/1g8my4.jpg' },
  { id: 5, name: 'Change My Mind', url: 'https://i.imgflip.com/24y43o.jpg' },
  { id: 6, name: 'Woman Yelling at Cat', url: 'https://i.imgflip.com/345v97.jpg' },
  { id: 7, name: 'This Is Fine', url: 'https://i.imgflip.com/26am.jpg' },
  { id: 8, name: 'Batman Slapping Robin', url: 'https://i.imgflip.com/9ehk.jpg' },
];

function ImageSelector({ onImageSelect }) {
  const [uploadError, setUploadError] = useState(null);

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file');
      return;
    }

    setUploadError(null);
    const reader = new FileReader();
    reader.onload = (e) => {
      onImageSelect(e.target.result);
    };
    reader.onerror = () => {
      setUploadError('Error reading file');
    };
    reader.readAsDataURL(file);
  };

  const handleTemplateSelect = (templateUrl) => {
    setUploadError(null);
    onImageSelect(templateUrl);
  };

  return (
    <div className="image-selector">
      <div className="upload-section">
        <label htmlFor="file-upload" className="upload-label">
          Upload Your Image
        </label>
        <input
          id="file-upload"
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="file-input"
        />
        {uploadError && <p className="error-message">{uploadError}</p>}
      </div>

      <div className="templates-section">
        <h3>Or Choose a Template</h3>
        <div className="templates-grid">
          {MEME_TEMPLATES.map((template) => (
            <div
              key={template.id}
              className="template-item"
              onClick={() => handleTemplateSelect(template.url)}
            >
              <img
                src={template.url}
                alt={template.name}
                className="template-thumbnail"
              />
              <p className="template-name">{template.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default ImageSelector;

