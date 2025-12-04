import express from "express";
import multer from "multer";
import docxToPdf from "docx-pdf";
import path from "path";
import cors from "cors";
import fs from "fs";
import db from "./config/db.js"
import meRoute from "./routes/meRoutes.js"
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
import userRoutes from "./routes/userRoutes.js";
import { protect } from "./middlewares/authMiddleware.js";
import adminRoutes from "./routes/adminRoutes.js"
import conversionRoutes from "./routes/conversionRoutes.js"
import { logConversionService } from "./services/conversionService.js";
import dotenv from "dotenv";

dotenv.config();
const app = express();
const port = 5000;

app.use(express.json())
app.use(cors({ origin: "http://localhost:5173" }));
db();

app.use("/api/admin", adminRoutes);
app.use("/api/users", meRoute);
app.use("/api/users", userRoutes);
app.use("/api/admin/conversions", conversionRoutes);


if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
if (!fs.existsSync("files")) fs.mkdirSync("files");

const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, "uploads");
    },
    filename: function (req, file, cb) {
        cb(null, file.originalname);
    }
});

const upload = multer({ storage: storage });

import ConvertApi from "convertapi";


const convertApi = new ConvertApi(process.env.CONVERT_API_KEY);

app.post('/convertfile', protect, upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    const { fromFormat, toFormat } = req.body;
    const inputPath = req.file.path;

    let outputFileName = `${path.parse(req.file.originalname).name}.${toFormat}`;
    let outputPath = path.join(__dirname, "files", outputFileName);

    // DOCX → PDF (local)
    if (fromFormat === "docx" && toFormat === "pdf") {

      await new Promise((resolve, reject) => {
        docxToPdf(inputPath, outputPath, (err) => (err ? reject(err) : resolve()));
      });

    }

    // PDF → DOCX (ConvertAPI)
   else if (fromFormat === "pdf" && toFormat === "docx") {

  console.log("📌 Starting PDF → DOCX Conversion...");

  const result = await convertApi.convert("docx", { File: inputPath });

  console.log("📌 ConvertAPI Response:", result);

  if (!result || !result.response || !result.response.Files || result.response.Files.length === 0) {
    console.log("❌ ConvertAPI returned NO files");
    return res.status(500).json({ message: "ConvertAPI returned no files" });
  }

  console.log("📌 Saving ConvertAPI File...");

  // Save file — ConvertAPI returns the path directly as a string
  const savedFilePath = await result.saveFiles(path.join(__dirname, "files"));

  console.log("📌 Saved File:", savedFilePath);

  // savedFilePath is an ARRAY of file paths → take the first one
  outputPath = savedFilePath[0];

  console.log("✅ Final outputPath:", outputPath);
}
    else {
      return res.status(400).json({ message: "Unsupported conversion type" });
    }

    // Log conversion
    await logConversionService({
      userId: req.user._id,
      fromFormat,
      toFormat,
      fileName: req.file.originalname,
      outputFile: outputPath
    });

    // Send converted file
    return res.download(outputPath);

  } catch (error) {
    console.error("Conversion Error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
});





app.listen(port, () => {
    console.log(`App is listening on port ${port}`);
});
