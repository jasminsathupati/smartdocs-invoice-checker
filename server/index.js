
import express from "express";
import multer from "multer";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
const PORT = 3001;

app.use(cors({ origin: "http://localhost:5173" }));

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowedTypes = [
      "application/pdf",
      "image/jpeg",
      "image/png",
    ];

    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error("Only PDF, JPG, and PNG files are supported."));
    }
  },
});

app.post("/api/extract-invoice", upload.single("invoice"), async (req, res) => {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        error: "GEMINI_API_KEY is missing from the .env file.",
      });
    }

    if (!req.file) {
      return res.status(400).json({
        error: "Please upload an invoice file.",
      });
    }

    const base64Data = req.file.buffer.toString("base64");

    const prompt = `
You are an invoice data extraction assistant.

Extract the following fields from the uploaded invoice:
- vendorName
- invoiceNumber
- invoiceDate
- dueDate
- lineItems: description, quantity, unitPrice
- totalAmount

Return ONLY valid JSON.
If a field is missing or unclear, return null.
Do not guess missing values.
Use numeric values for quantity, unitPrice, and totalAmount.
Dates should use YYYY-MM-DD format.

Required JSON structure:
{
  "vendorName": null,
  "invoiceNumber": null,
  "invoiceDate": null,
  "dueDate": null,
  "lineItems": [
    {
      "description": null,
      "quantity": null,
      "unitPrice": null
    }
  ],
  "totalAmount": null
}
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY,
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                { text: prompt },
                {
                  inline_data: {
                    mime_type: req.file.mimetype,
                    data: base64Data,
                  },
                },
              ],
            },
          ],
          generationConfig: {
            responseMimeType: "application/json",
          },
        }),
      }
    );

    const result = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", result);
      return res.status(502).json({
        error: "Gemini could not process the invoice. Please try again.",
      });
    }

    const extractedText =
      result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (!extractedText) {
      return res.status(502).json({
        error: "No invoice data was returned by Gemini.",
      });
    }

    const invoiceData = JSON.parse(extractedText);

    res.json(invoiceData);
  } catch (error) {
    console.error("Extraction error:", error);
    res.status(500).json({
      error: error.message || "Invoice extraction failed.",
    });
  }
});

app.listen(PORT, () => {
  console.log(`Invoice backend running at http://localhost:${PORT}`);
});
