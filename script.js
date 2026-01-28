/* =========================================================
   Educational Meme Generator - Vanilla JavaScript (UX-enhanced)
   ========================================================= */

/* -----------------------------
   DOM ELEMENT REFERENCES
   ----------------------------- */
const templateSelect = document.getElementById("template-select");
const topTextInput = document.getElementById("top-text");
const bottomTextInput = document.getElementById("bottom-text");
const addTextLayerBtn = document.getElementById("add-text-layer");
const downloadBtn = document.getElementById("download-meme");
const canvas = document.getElementById("meme-canvas");
const ctx = canvas.getContext("2d");

/* -----------------------------
   TEMPLATE DATA
   ----------------------------- */
const templates = [
  { name: "Distracted Programmer", url: "images/distracted-programmer.jpg" },
  { name: "Debugging Duck", url: "images/debugging-duck.jpg" },
  { name: "Stack Overflow Wizard", url: "images/stack-overflow-wizard.jpg" },
];

/* -----------------------------
   STATE
   ----------------------------- */
let selectedTemplate = null;
let templateImage = new Image();
const extraTextLayers = [];

/* -----------------------------
   UX HELPERS
   ----------------------------- */

/**
 * Enable/disable controls based on whether a template is selected.
 * (UX: prevents confusing actions before a template is loaded)
 */
function updateControlAvailability() {
  const hasTemplate = Boolean(selectedTemplate);
  addTextLayerBtn.disabled = !hasTemplate;
  downloadBtn.disabled = !hasTemplate;
}

/**
 * Clamp user text length to prevent layout overflow.
 * (UX: keeps text readable and avoids clipping)
 */
function clampText(inputEl, maxLength = 80) {
  if (inputEl.value.length > maxLength) {
    inputEl.value = inputEl.value.slice(0, maxLength);
  }
}

/* -----------------------------
   INITIALIZATION
   ----------------------------- */
function loadTemplateOptions() {
  templates.forEach((template, index) => {
    const option = document.createElement("option");
    option.value = index;
    option.textContent = template.name;
    templateSelect.appendChild(option);
  });
}

/* -----------------------------
   TEMPLATE HANDLING
   ----------------------------- */
function handleTemplateChange() {
  const templateIndex = templateSelect.value;

  if (templateIndex === "") {
    selectedTemplate = null;
    clearCanvas();
    updateControlAvailability(); // UX: disable controls when no template
    return;
  }

  selectedTemplate = templates[templateIndex];
  templateImage = new Image();

  templateImage.onload = () => {
    drawMeme();
    updateControlAvailability(); // UX: enable controls once image is ready
  };

  templateImage.src = selectedTemplate.url;
}

/* -----------------------------
   CANVAS DRAWING
   ----------------------------- */
function clearCanvas() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function drawMeme() {
  if (!templateImage.src) return;

  clearCanvas();
  ctx.drawImage(templateImage, 0, 0, canvas.width, canvas.height);

  drawText(topTextInput.value, canvas.width / 2, 60);
  drawText(bottomTextInput.value, canvas.width / 2, canvas.height - 30);

  extraTextLayers.forEach((layer) => {
    drawText(layer.text, layer.x, layer.y, layer.size);
  });
}

function drawText(text, x, y, size = 48) {
  if (!text) return;

  ctx.font = `${size}px Impact, Arial Black, sans-serif`;
  ctx.textAlign = "center";
  ctx.fillStyle = "white";
  ctx.strokeStyle = "black";
  ctx.lineWidth = 4;

  ctx.strokeText(text.toUpperCase(), x, y);
  ctx.fillText(text.toUpperCase(), x, y);
}

/* -----------------------------
   TEXT LAYER MANAGEMENT
   ----------------------------- */
function addTextLayer() {
  const layer = {
    text: "NEW TEXT",
    x: canvas.width / 2,
    y: 120 + extraTextLayers.length * 50,
    size: 40,
  };

  extraTextLayers.push(layer);
  drawMeme();
}

/* -----------------------------
   DOWNLOAD
   ----------------------------- */
function downloadMeme() {
  const link = document.createElement("a");
  link.download = "meme.png";
  link.href = canvas.toDataURL("image/png");
  link.click();
}

/* -----------------------------
   EVENT LISTENERS
   ----------------------------- */
templateSelect.addEventListener("change", handleTemplateChange);

// UX: Update on every keystroke for instant feedback
topTextInput.addEventListener("input", () => {
  clampText(topTextInput); // UX: basic validation
  drawMeme();
});

bottomTextInput.addEventListener("input", () => {
  clampText(bottomTextInput); // UX: basic validation
  drawMeme();
});

addTextLayerBtn.addEventListener("click", addTextLayer);
downloadBtn.addEventListener("click", downloadMeme);

/* -----------------------------
   START
   ----------------------------- */
loadTemplateOptions();
updateControlAvailability();