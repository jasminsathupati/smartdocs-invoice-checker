# The Invoice That Almost Got Paid: Jasmine Sathupati

## The problem, in my words

A city council accounts team receives many supplier invoices as PDFs and scanned documents. Manually entering invoice details into a payment system can lead to mistakes, including duplicate payments.

I built a small web application that uses AI to extract invoice information into structured fields. It helps a clerk review the extracted information and identify invoices that require further attention before approval.

The application is designed to support human review, not to make automatic payment decisions.

## Questions I asked (and the answers), and questions I'd still ask

### Questions I would ask the council

- Which invoice formats and file types do suppliers commonly submit?
- Which fields are mandatory before an invoice can be reviewed?
- How should duplicate invoices be identified?
- Should invoice totals be checked against line items, taxes, and purchase orders?
- What level of mismatch should trigger a warning?
- Who is responsible for approving an invoice?
- Should invoice records be stored, and for how long?
- What security and privacy requirements apply to supplier invoices?

### Questions still to ask

These questions would need clarification from the council before deploying the tool in a real payment workflow.

## Assumptions I made

- The application accepts PDF, JPG, JPEG, and PNG invoice files.
- The application extracts vendor name, invoice number, invoice dates, line items, and total amount.
- Extracted information may contain errors and must be reviewed by a human.
- Missing required information and total mismatches should trigger warnings.
- Duplicate detection is based on vendor and invoice number within the current application session.
- The prototype does not connect to a real payment system or initiate payments.
- Further testing is needed to assess extraction accuracy across different invoice formats.

## What I built and how to run it

### What I built

SmartDocs Invoice Checker is a web application with:

- Invoice file upload.
- Gemini AI-based invoice data extraction.
- Editable extracted invoice details.
- Line-item total calculation and validation.
- Missing-field validation.
- Duplicate invoice detection within the current session.
- Human-review warnings for validation issues.

### Tech stack

- Frontend: React, JavaScript, Vite, CSS
- Backend: Node.js, Express
- File upload: Multer
- AI extraction: Google Gemini API

### Prerequisites

- Node.js and npm
- A Google Gemini API key

### Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/jasminsathupati/smartdocs-invoice-checker.git
   cd smartdocs-invoice-checker
   ```

2. Install frontend dependencies:

   ```bash
   npm install
   ```

3. Install backend dependencies:

   ```bash
   npm install express multer dotenv cors
   ```

4. Create a `.env` file in the project root and add:

   ```env
   GEMINI_API_KEY=your_gemini_api_key
   ```

   Replace the placeholder with your own API key. Do not commit the `.env` file to GitHub.

5. Start the backend in a terminal:

   ```bash
   node server/index.js
   ```

   The backend runs at:

   `http://localhost:3001`

6. Start the frontend in a separate terminal:

   ```bash
   npm run dev
   ```

7. Open the local URL shown by Vite, usually:

   `http://localhost:5173`

## How I checked it works

I manually tested the SmartDocs Invoice Checker through its web interface and documented the results in `verification-log.md`.

The testing included:

- A valid invoice with matching totals.
- An invoice with a total mismatch.
- Duplicate invoice detection.
- Missing invoice number validation.
- AI extraction from an existing sample PDF.
- AI extraction from five additional sample invoices, including clean, multi-item, tax-inclusive, messy, and cluttered invoice layouts.

I compared the extracted vendor names, invoice numbers, dates, line items, quantities, unit prices, and invoice totals against the original invoice documents.

The six PDF extraction tests reviewed showed that Gemini extracted the visible invoice fields and values correctly. However, the application displayed total mismatch warnings for invoices where tax was included in the invoice total.

I identified a validation limitation: the application compares the invoice total directly against the calculated line-item total without separately accounting for tax. An intentionally mismatched invoice also demonstrated that the application can flag a discrepancy but cannot determine its cause.

These tests were performed manually and are preliminary. They do not establish production-level extraction accuracy across all invoice formats. Further testing with low-quality scans, different layouts, and additional edge cases is needed.

The detailed test cases, results, and limitations are documented in `verification-log.md`.

## How I used AI tools

- **ChatGPT:** Assisted with understanding the challenge, generating and refining code, debugging, and preparing documentation.
- **Google Gemini API:** Used in the application to extract structured invoice information from uploaded PDF and image files.
- I manually tested the application and reviewed the extracted results and validation messages.

AI-generated output is not assumed to be accurate. Human review is required before any approval decision.

Additional details are provided in `AI-USE-DISCLOSURE.md`.

## What I'd do next with more time

- Test more invoices, including low-quality scans, handwritten fields, and different layouts.
- Improve extraction accuracy and handling of uncertain fields.
- Add persistent database storage.
- Improve duplicate detection across previously processed invoices.
- Add purchase-order matching and tax validation.
- Add authentication and role-based access control.
- Improve audit logging and secure handling of supplier information.
- Deploy the application using free hosting if possible.
## Demo

Demo video: [Watch the Smart Invoice Checker Demo](https://drive.google.com/file/d/1TxWJs28kguPQQiOJUi7Z7AP423fskvhQ/view?usp=sharing)

GitHub repository: https://github.com/jasminsathupati/smartdocs-invoice-checker