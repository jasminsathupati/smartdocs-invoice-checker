
# Verification Log

## SmartDocs – The Invoice That Almost Got Paid

### Test 1: Valid Invoice
- **Input:** ABC Office Supplies, Invoice INV-1001, Total ₹20,000.
- **Expected Result:** Invoice passes validation checks.
- **Actual Result:** Checks passed. Human approval is still required.
- **Status:** Passed.

### Test 2: Invoice Total Mismatch
- **Input:** Invoice total changed to ₹25,000 while calculated line items total remained ₹20,000.
- **Expected Result:** System flags the mismatch for human review.
- **Actual Result:** Total mismatch warning displayed.
- **Status:** Passed.

### Test 3: Duplicate Invoice
- **Input:** Same vendor and invoice number verified twice.
- **Expected Result:** System flags a possible duplicate.
- **Actual Result:** "Possible duplicate invoice! Do not approve automatically."
- **Status:** Passed.

### Test 4: Missing Invoice Number
- **Input:** Invoice number field left empty.
- **Expected Result:** System flags missing required information.
- **Actual Result:** "Needs human review: Some required fields are missing."
- **Status:** Passed.

## Notes
- Tests were performed manually using the web application.
- Duplicate detection currently works within the current application session.
- - Invoice extraction uses the Gemini AI API to extract invoice details from uploaded PDF and image files. Extraction accuracy still requires human verification.
- The application supports human review and does not make automatic payment decisions.
### Test 5: Real AI Invoice Extraction with Total Mismatch

- **Input:** wordpress-pdf-invoice-plugin-sample.pdf
- **Test type:** Actual Gemini AI extraction and invoice validation
- **Extracted invoice number:** INV-3337
- **Extracted line-item total:** ₹85.00
- **Extracted invoice total:** ₹93.50
- **Expected result:** The application should flag the mismatch and require human review.
- **Actual result:** Needs human review: Entered total ₹93.5 does not match calculated line items total ₹85.00.
- **Status:** Passed
- **Evidence:** 07_AI_Extraction_TotalMismatch.png
