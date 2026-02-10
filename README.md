# Adobe Stock CSV Generator

This lightweight app creates an Adobe Stock-ready CSV row from a single image upload and user-provided metadata. It also includes an optional external API integration to prefill metadata fields.

## Features
- Upload an image to capture the filename for the CSV.
- Enter title, keywords, and category.
- Optional API integration for fetching metadata.
- Download a ready-to-upload CSV file.

## Usage
1. Start the local server:
   ```bash
   npm start
   ```
2. Open `http://localhost:3000` in a browser.
3. Upload an image and fill in the metadata fields.
4. (Optional) Enable the external API toggle, confirm the API key, add an API URL that returns JSON (`title`, `keywords`, `category`), and fetch metadata.
5. Generate and download the CSV file.

The API key field is prefilled with the provided token and can be replaced if needed.

## External API Response Example
```json
{
  "title": "Sunset over the ocean",
  "keywords": ["sunset", "ocean", "travel"],
  "category": "Travel"
}
```
