# Verification Log — The Invoice That Almost Got Paid

## Testing approach

I manually tested the SmartDocs Invoice Checker through its web interface.

Testing covered required-field validation, total mismatch detection, duplicate detection, and AI-based invoice extraction.

Four earlier validation scenarios used manually entered invoice data. Six actual invoice PDF documents were processed through the Gemini AI API: one existing sample invoice and five additional sample invoices created for testing.

For each PDF test, I reviewed the extracted vendor name, invoice number, invoice dates, line items, quantities, unit prices, and invoice total against the original invoice document.

These tests are preliminary. They do not establish production-level extraction accuracy.

## Test 1: Valid Invoice with Matching Totals

- **Input:** Manually entered invoice data.
- **Vendor:** Test Vendor
- **Invoice number:** TEST-001
- **Invoice total:** ₹20,000
- **Calculated line-item total:** ₹20,000
- **Expected result:** The invoice should pass validation while still requiring human approval.
- **Actual result:** Validation checks passed. Human approval was still required.
- **How I checked:** Compared the entered invoice total with the calculated line-item total.
- **Status:** Passed

## Test 2: Invoice with Total Mismatch

- **Input:** Manually entered invoice data.
- **Invoice total:** ₹25,000
- **Calculated line-item total:** ₹20,000
- **Expected result:** The application should flag the mismatch.
- **Actual result:** A total mismatch warning was displayed.
- **How I checked:** Compared the entered total against the calculated line-item total.
- **Status:** Passed
- **Evidence:** 04_Total_Mismatch.png

## Test 3: Duplicate Invoice

- **Input:** The same vendor and invoice number submitted twice during the same application session.
- **Expected result:** The application should identify a possible duplicate.
- **Actual result:** A possible duplicate warning was displayed.
- **How I checked:** Submitted the same vendor and invoice number again and checked the validation message.
- **Limitation:** Duplicate detection currently works only within the current application session.
- **Status:** Passed
- **Evidence:** 05_Duplicate_Invoice.png

## Test 4: Missing Invoice Number

- **Input:** Manually entered invoice data with the invoice number left blank.
- **Expected result:** The application should flag the missing required field.
- **Actual result:** A required-field warning was displayed.
- **How I checked:** Left the invoice number empty and attempted validation.
- **Status:** Passed
- **Evidence:** 06_Missing_Invoice_Number.png

## Test 5: AI Extraction from Existing Sample PDF

- **Input:** wordpress-pdf-invoice-plugin-sample.pdf
- **Test type:** Actual Gemini AI extraction and invoice validation.
- **Extracted vendor:** DEMO - Sliced Invoices
- **Extracted invoice number:** INV-3337
- **Extracted invoice date:** 25-01-2016
- **Extracted due date:** 31-01-2016
- **Extracted line-item total:** ₹85.00
- **Extracted invoice total:** ₹93.50
- **Expected result:** The application should flag the mismatch and require human review.
- **Actual result:** The application displayed a warning because the entered total did not match the calculated line-item total.
- **What the tool got wrong or could not verify:** The extracted invoice total did not match the calculated line-item total. The reason for the ₹8.50 difference was not confirmed.
- **How I checked:** Compared the extracted fields and calculated line-item total against the sample invoice and reviewed the application's validation warning.
- **Status:** Passed for mismatch detection; extraction accuracy requires further testing.
- **Evidence:** 07_AI_Extraction_TotalMismatch.png

## Test 6: Northstar Office Supplies — Invoice with Tax

- **Input:** 01_clean_invoice.pdf
- **Test type:** Actual Gemini AI extraction.
- **Extracted vendor:** Northstar Office Supplies
- **Extracted invoice number:** NS-1042
- **Extracted invoice date:** 20-11-2026
- **Extracted due date:** 20-12-2026
- **Extracted line items:**
  - Printer paper boxes: 4 × ₹1,250 = ₹5,000
  - Pens assorted packs: 2 × ₹350 = ₹700
- **Calculated line-item total:** ₹5,700.00
- **Tax:** ₹648.00
- **Invoice total:** ₹6,348.00
- **Expected result:** Extracted fields should match the source invoice. The application should require human review if its validation detects a discrepancy.
- **Actual result:** Gemini extracted the invoice fields and values correctly. The application displayed a total mismatch warning.
- **What the tool got wrong or could not verify:** The validation logic compares the invoice total directly with the line-item total without separately accounting for tax. The ₹648 difference corresponds to the tax shown on the invoice.
- **How I checked:** Compared the extracted details against the original PDF and checked the arithmetic: ₹5,700 + ₹648 = ₹6,348.
- **Status:** Extraction matched; tax-related validation limitation identified.
- **Evidence:** 08_Tax_Included_TotalMismatch.png

## Test 7: Blue River Maintenance — Multiple Items with Tax

- **Input:** 02_multiple_items_tax.pdf
- **Test type:** Actual Gemini AI extraction.
- **Extracted vendor:** Blue River Maintenance
- **Extracted invoice number:** BRM-778
- **Extracted invoice date:** 15-10-2026
- **Extracted due date:** 14-11-2026
- **Extracted line items:**
  - Cleaning service: 3 × ₹2,200 = ₹6,600
  - Replacement filters: 5 × ₹480 = ₹2,400
  - Waste collection: 2 × ₹900 = ₹1,800
- **Calculated line-item total:** ₹10,800.00
- **Tax:** ₹1,170.00
- **Invoice total:** ₹11,970.00
- **Expected result:** The extracted fields should match the invoice.
- **Actual result:** The extracted vendor, invoice number, dates, line items, and total matched the invoice. A total mismatch warning was displayed.
- **What the tool got wrong or could not verify:** The validation logic did not account for tax separately.
- **How I checked:** Compared the extracted values with the original invoice and checked the arithmetic: ₹10,800 + ₹1,170 = ₹11,970.
- **Status:** Extraction matched; tax-related validation limitation identified.

## Test 8: Metroline Facilities Co. — Messy Invoice Layout

- **Input:** 03_messy_layout.pdf
- **Test type:** Actual Gemini AI extraction from a less standardized invoice layout.
- **Extracted vendor:** METROLINE FACILITIES CO.
- **Extracted invoice number:** MF-29A
- **Extracted invoice date:** 15-11-2026
- **Extracted due date:** 15-12-2026
- **Extracted line items:**
  - Emergency plumbing repair: 1 × ₹7,850 = ₹7,850
  - Materials and fittings: 1 × ₹2,140 = ₹2,140
- **Calculated line-item total:** ₹9,990.00
- **Tax:** ₹999.00
- **Invoice total:** ₹10,989.00
- **Expected result:** The application should extract the fields and flag discrepancies requiring human review.
- **Actual result:** The extracted fields and values matched the invoice. A total mismatch warning was displayed.
- **What the tool got wrong or could not verify:** The validation logic did not account for tax separately.
- **How I checked:** Compared extracted values with the original invoice and checked the arithmetic: ₹9,990 + ₹999 = ₹10,989.
- **Status:** Extraction matched; tax-related validation limitation identified.

## Test 9: Cedar Grove Stationery — Intentional Total Mismatch

- **Input:** 04_total_mismatch.pdf
- **Test type:** Actual Gemini AI extraction and discrepancy validation.
- **Extracted vendor:** Cedar Grove Stationery
- **Extracted invoice number:** CG-551
- **Extracted invoice date:** 02-09-2026
- **Extracted due date:** 02-10-2026
- **Extracted line items:**
  - Notebooks: 10 × ₹150 = ₹1,500
  - Markers: 4 × ₹90 = ₹360
- **Calculated line-item total:** ₹1,860.00
- **Invoice total:** ₹1,990.00
- **Expected result:** The application should identify the ₹130 discrepancy.
- **Actual result:** The extracted values matched the invoice. The application displayed a total mismatch warning.
- **What the tool got wrong or could not verify:** The invoice total was intentionally set ₹130 above the calculated line-item total. The application flagged the discrepancy but could not determine its cause.
- **How I checked:** Compared extracted values with the original invoice and calculated ₹1,500 + ₹360 = ₹1,860.
- **Status:** Extraction matched; mismatch detection passed.

## Test 10: West End IT Services — Cluttered Invoice Layout

- **Input:** 05_cluttered_invoice.pdf
- **Test type:** Actual Gemini AI extraction from a cluttered invoice layout.
- **Extracted vendor:** WEST END IT SERVICES
- **Extracted invoice number:** WE-IT-006
- **Extracted invoice date:** 25-08-2026
- **Extracted due date:** 24-09-2026
- **Extracted line items:**
  - Laptop setup support: 2 × ₹3,200 = ₹6,400
  - Network cable supply: 8 × ₹175 = ₹1,400
  - Onsite visit: 1 × ₹950 = ₹950
- **Calculated line-item total:** ₹8,750.00
- **Tax:** ₹1,350.00
- **Invoice total:** ₹10,100.00
- **Expected result:** The extracted fields should match the invoice.
- **Actual result:** The extracted fields and values matched the invoice. A total mismatch warning was displayed.
- **What the tool got wrong or could not verify:** The validation logic did not account for tax separately.
- **How I checked:** Compared extracted values with the original invoice and checked the arithmetic: ₹8,750 + ₹1,350 = ₹10,100.
- **Status:** Extraction matched; tax-related validation limitation identified.

## Summary and limitations

- Ten test scenarios are documented: four manually entered validation scenarios and six actual invoice PDF extraction tests.
- Five additional sample invoice PDFs were created and tested, along with one existing sample PDF.
- The tests covered clean invoices, multiple line items, tax amounts, a less standardized layout, a cluttered layout, and an intentionally mismatched invoice total.
- Gemini extracted the visible fields and values correctly in the six PDF tests reviewed.
- The application correctly displayed mismatch warnings in the documented scenarios.
- A tax-related validation limitation was identified: the application compares the invoice total directly against the line-item total without separately accounting for tax.
- The intentionally mismatched invoice demonstrated that the application can flag a discrepancy but cannot determine its cause.
- The tests are manual and limited. They do not establish production-level accuracy across all invoice formats.
- Additional low-quality scans, different invoice layouts, and more edge cases should be tested.
- Duplicate detection currently works only within the current application session.
- Human review is required before approval.
- The application does not initiate automatic payments.