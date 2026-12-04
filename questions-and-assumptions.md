
# Questions and Assumptions

## Questions for the Council

1. Which invoice formats should the application support (PDF, scanned PDF, JPG, PNG)?
2. What is the expected maximum invoice file size?
3. Should invoices be checked against existing purchase orders?
4. What tolerance is acceptable for rounding differences in invoice totals?
5. What information is required before an invoice can be approved?
6. Should duplicate detection check only invoice number and vendor, or also invoice date and amount?
7. Who should be responsible for final invoice approval?

## Assumptions

1. The application supports PDF, JPG, JPEG, and PNG invoice uploads.
2. Invoice information includes vendor name, invoice number, invoice date, due date, line items, and total amount.
3. The line-item total should match the invoice total.
4. Missing required fields should trigger human review.
5. Possible duplicate invoices should not be approved automatically.
6. The application is a prototype and does not process actual payments.
7. Human approval is required before an invoice can be paid.
8. Sample invoice data is used for testing.
9. The application currently uses the Gemini AI API to extract invoice details from uploaded PDF and image files. Real-world use requires further testing to assess extraction accuracy across different invoice formats.
## Outstanding Questions

- Purchase order integration requirements are not yet confirmed.
- Approval workflow and user roles are not yet confirmed.
- Data retention and security requirements are not yet confirmed.
