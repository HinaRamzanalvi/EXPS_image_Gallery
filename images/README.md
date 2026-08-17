# Image Assets

This directory is reserved for local image assets if needed. 

Currently, the project uses high-quality, reliable URLs from **Unsplash** to ensure a visually complete and professional experience without requiring large local file downloads.

### Image Metadata Used:
Each image in the gallery includes:
- **Title**: Descriptive name of the image.
- **Category**: Used for filtering logic.
- **Caption**: Detailed description shown in the Lightbox.
- **Alt Text**: For accessibility and screen readers.
- **Thumbnail**: Optimized smaller version for the navigation bar.

### Adding Local Images:
To use local images:
1. Place your images in this folder.
2. Update the `galleryItems` array in `js/script.js` to point to the local paths (e.g., `url: "images/my-image.jpg"`).
