const imageFileInput = document.getElementById("imageFile");
const titleInput = document.getElementById("titleInput");
const keywordsInput = document.getElementById("keywordsInput");
const categoryInput = document.getElementById("categoryInput");
const generateButton = document.getElementById("generateCsv");
const downloadLink = document.getElementById("downloadLink");
const clearButton = document.getElementById("clearForm");
const apiToggle = document.getElementById("apiToggle");
const apiFields = document.getElementById("apiFields");
const apiKey = document.getElementById("apiKey");
const apiUrl = document.getElementById("apiUrl");
const fetchApiButton = document.getElementById("fetchApi");
const apiStatus = document.getElementById("apiStatus");

const defaultFilename = "untitled.jpg";
const defaultApiKey = "ak_2pP9v41e91e22oC4XF4Gt8HC20f4r";

const sanitizeValue = (value) =>
  `"${String(value ?? "").replace(/"/g, '""')}"`;

const normalizeKeywords = (value) => {
  if (Array.isArray(value)) {
    return value.filter(Boolean).join(", ");
  }

  if (typeof value === "string") {
    return value
      .split(",")
      .map((keyword) => keyword.trim())
      .filter(Boolean)
      .join(", ");
  }

  return "";
};

const updateApiFields = () => {
  apiFields.classList.toggle("active", apiToggle.checked);
  apiStatus.textContent = "";
};

const setStatus = (message, tone = "") => {
  apiStatus.textContent = message;
  apiStatus.dataset.tone = tone;
};

const buildCsv = ({ filename, title, keywords, category }) => {
  const header = ["Filename", "Title", "Keywords", "Category"].join(",");
  const row = [
    sanitizeValue(filename),
    sanitizeValue(title),
    sanitizeValue(keywords),
    sanitizeValue(category),
  ].join(",");
  return `${header}\n${row}`;
};

const handleGenerate = () => {
  const file = imageFileInput.files[0];
  const filename = file ? file.name : defaultFilename;
  const title = titleInput.value.trim();
  const keywords = normalizeKeywords(keywordsInput.value);
  const category = categoryInput.value;

  if (!title || !keywords || !category) {
    alert("Please provide a title, keywords, and category.");
    return;
  }

  const csvContent = buildCsv({ filename, title, keywords, category });
  const blob = new Blob([csvContent], { type: "text/csv" });
  const url = URL.createObjectURL(blob);

  downloadLink.href = url;
  downloadLink.classList.remove("hidden");
  downloadLink.textContent = `Download CSV for ${filename}`;
};

const handleClear = () => {
  imageFileInput.value = "";
  titleInput.value = "";
  keywordsInput.value = "";
  categoryInput.value = "";
  downloadLink.classList.add("hidden");
  downloadLink.removeAttribute("href");
  apiStatus.textContent = "";
};

const fetchMetadata = async () => {
  const url = apiUrl.value.trim();
  const token = apiKey.value.trim();

  if (!url) {
    setStatus("Please enter an API URL.");
    return;
  }

  setStatus("Fetching metadata...");

  try {
    const headers = { Accept: "application/json" };
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
    const response = await fetch(url, { headers });

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const data = await response.json();
    if (data.title) {
      titleInput.value = data.title;
    }
    if (data.keywords) {
      keywordsInput.value = normalizeKeywords(data.keywords);
    }
    if (data.category) {
      categoryInput.value = data.category;
    }

    setStatus("Metadata loaded. Review and adjust if needed.");
  } catch (error) {
    setStatus(`Unable to fetch metadata: ${error.message}`);
  }
};

apiToggle.addEventListener("change", updateApiFields);
fetchApiButton.addEventListener("click", fetchMetadata);
generateButton.addEventListener("click", handleGenerate);
clearButton.addEventListener("click", handleClear);

updateApiFields();
apiKey.value = defaultApiKey;
