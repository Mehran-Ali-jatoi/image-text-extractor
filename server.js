const express = require('express');
const multer = require('multer');
const Tesseract = require('tesseract.js');

const app = express();
const PORT = 3000;

app.set('view engine', 'ejs');

const upload = multer({ dest: "uploads/" });

app.get('/', (req, res) => {
  res.render('index');
});

app.post("/upload-image", upload.single("image"), async (req, res) => {

  const imagePath = req.file.path;

  const result = await Tesseract.recognize(imagePath, "eng");

  res.send(result.data.text);

});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});