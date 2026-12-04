
# The Invoice That Almost Got Paid

**Candidate:** Jasmine Sathupati  
**Challenge:** SmartDocs Associate Developer — Early Careers

## 1. Problem Statement

The council receives supplier invoices in PDF and scanned formats. Staff manually enter invoice details, which can lead to errors and duplicate payments.

This prototype helps staff review invoice information, validate totals, identify possible duplicates, and flag invoices that need human review.

## 2. Questions and Assumptions

Questions and assumptions are documented in [questions-and-assumptions.md](./questions-and-assumptions.md).

Key assumptions:
- Invoice files may be PDF, JPG, JPEG, or PNG.
- Required invoice details include vendor name, invoice number, dates, line items, and total.
- Invoices with missing fields, mismatched totals, or possible duplicates require human review.
- The application does not authorize or process payments.

## 3. What I Built

A React web application with the following features:

- Invoice file upload interface.
- Editable invoice details.
- Line-item total calculation.
- Invoice total mismatch validation.
- Required-field validation.
- Duplicate invoice detection within the current session.
- Human-review warnings.

**Current limitations:** Invoice extraction uses the Gemini AI API, but accuracy may vary across invoice formats and requires human verification. Duplicate detection is limited to the current application session. The application does not make automatic payment decisions.

## 4. Technology Stack

- React
- JavaScript
- Vite
- CSS
- Node.js and npm

## 5. How to Run Locally

### Prerequisites
- Node.js
- npm

### Setup

```bash
npm install
npm run dev
```

Open the local URL displayed in the terminal (typically `http://localhost:5173`).

## 6. How I Checked the Application

Manual tests were performed for:
- Valid invoice
- Invoice total mismatch
- Duplicate invoice
- Missing invoice number

Detailed results are available in [verification-log.md](./verification-log.md).

## 7. Responsible Use of AI

AI tools were used to assist with:
- Understanding the challenge requirements.
- Generating and refining application code.
- Improving UI readability.
- Preparing documentation.
- Designing test scenarios.

I reviewed the application behavior and manually tested the validation features.

## 8. Known Limitations

- Invoice extraction is simulated.
- No actual OCR or AI model is integrated yet.
- Duplicate detection is limited to the current browser session.
- No database or persistent invoice storage.
- No authentication or role-based approval workflow.
- No payment processing.
- Sample invoice data is used.

## 9. Future Improvements

- Integrate OCR or AI-based invoice extraction.
- Add persistent database storage.
- Improve duplicate detection across stored invoices.
- Add purchase order matching.
- Implement authentication and approval workflows.
- Deploy the application online.

## 10. Demo

Live demo: To be added.

GitHub repository: To be added.
