# Meme Generator Implementation Plan

## Project Setup

- Initialize React app with Vite
- Install dependencies: `react`, `react-dom`, `html2canvas` (for download functionality)
- Set up basic project structure

## Core Components

### 1. App Component (`src/App.jsx`)

- Main container with layout
- State management for:
  - Selected image (URL or file)
  - Top text and bottom text
  - Font sizes for top/bottom text
  - Text positions

### 2. ImageSelector Component (`src/components/ImageSelector.jsx`)

- File upload input for custom images
- Gallery of predefined meme templates (popular meme formats)
- Image preview/selection UI

### 3. MemeCanvas Component (`src/components/MemeCanvas.jsx`)

- Canvas element to render image with text overlay
- Renders image as background
- Renders top and bottom text with:
  - White fill color
  - Black stroke/border (using canvas strokeText)
  - Resizable font sizes
- Handles text positioning

### 4. TextControls Component (`src/components/TextControls.jsx`)

- Input fields for top and bottom text
- Drag handles/sliders for font size adjustment
- Real-time preview updates

### 5. DownloadButton Component (`src/components/DownloadButton.jsx`)

- Button to trigger download
- Uses html2canvas to capture canvas as image
- Downloads as PNG file

## Key Features Implementation

### Text Rendering

- Use HTML5 Canvas API
- `fillText()` with white color
- `strokeText()` with black color for border effect
- Calculate text positioning (centered horizontally, top/bottom vertically)

### Text Resizing

- Range sliders or drag handles for font size
- Update canvas text rendering in real-time
- Maintain aspect ratio and positioning

### Image Handling

- Support both uploaded files (FileReader API) and template URLs
- Handle image loading and error states
- Maintain image aspect ratio on canvas

### Download Functionality

- Use html2canvas to convert canvas to image
- Trigger browser download with proper filename
- Handle download errors gracefully

## File Structure

```
src/
  components/
    ImageSelector.jsx
    MemeCanvas.jsx
    TextControls.jsx
    DownloadButton.jsx
  App.jsx
  main.jsx
  index.css
```

## Styling

- Modern, clean UI with CSS
- Responsive design
- Clear visual feedback for interactive elements