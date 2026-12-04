
import { useState } from "react";

function App() {
  const [file, setFile] = useState(null);
  const [isExtracting, setIsExtracting] = useState(false);
  const [status, setStatus] = useState("");
  const [previousInvoices, setPreviousInvoices] = useState([]);

  const [invoice, setInvoice] = useState({
    vendor: "",
    invoiceNumber: "",
    invoiceDate: "",
    dueDate: "",
    amount: "",
  });

  const [lineItems, setLineItems] = useState([
    {
      description: "",
      quantity: 1,
      unitPrice: 0,
    },
  ]);

  const calculatedTotal = lineItems.reduce(
    (sum, item) =>
      sum + Number(item.quantity || 0) * Number(item.unitPrice || 0),
    0
  );

  function handleFileChange(event) {
    const selectedFile = event.target.files[0];

    if (selectedFile) {
      setFile(selectedFile);
      setStatus("");
      setInvoice({
        vendor: "",
        invoiceNumber: "",
        invoiceDate: "",
        dueDate: "",
        amount: "",
      });
      setLineItems([
        {
          description: "",
          quantity: 1,
          unitPrice: 0,
        },
      ]);
    }
  }

  async function extractInvoice() {
    if (!file) {
      setStatus("Please upload an invoice first.");
      return;
    }

    setIsExtracting(true);
    setStatus("AI is extracting invoice details. Please wait...");

    try {
      const formData = new FormData();
      formData.append("invoice", file);

      const response = await fetch(
        "http://localhost:3001/api/extract-invoice",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Invoice extraction failed.");
      }

      setInvoice({
        vendor: data.vendorName || "",
        invoiceNumber: data.invoiceNumber || "",
        invoiceDate: data.invoiceDate || "",
        dueDate: data.dueDate || "",
        amount:
          data.totalAmount !== null &&
          data.totalAmount !== undefined
            ? String(data.totalAmount)
            : "",
      });

      const extractedItems = Array.isArray(data.lineItems)
        ? data.lineItems.map((item) => ({
            description: item.description || "",
            quantity: item.quantity ?? 0,
            unitPrice: item.unitPrice ?? 0,
          }))
        : [];

      setLineItems(
        extractedItems.length > 0
          ? extractedItems
          : [
              {
                description: "",
                quantity: 0,
                unitPrice: 0,
              },
            ]
      );

      setStatus(
        "AI extraction completed. Please review all details against the original invoice."
      );
    } catch (error) {
      setStatus("Extraction error: " + error.message);
    } finally {
      setIsExtracting(false);
    }
  }

  function handleChange(event) {
    setInvoice({
      ...invoice,
      [event.target.name]: event.target.value,
    });
  }

  function updateLineItem(index, field, value) {
    const updatedItems = [...lineItems];

    updatedItems[index] = {
      ...updatedItems[index],
      [field]: value,
    };

    setLineItems(updatedItems);
  }

  function verifyInvoice() {
    if (
      !invoice.vendor.trim() ||
      !invoice.invoiceNumber.trim() ||
      !invoice.invoiceDate ||
      !invoice.dueDate ||
      invoice.amount === ""
    ) {
      setStatus(
        "Needs human review: Some required fields are missing."
      );
      return;
    }

    const duplicate = previousInvoices.some(
      (item) =>
        item.vendor.toLowerCase() === invoice.vendor.toLowerCase() &&
        item.invoiceNumber.toLowerCase() ===
          invoice.invoiceNumber.toLowerCase()
    );

    if (duplicate) {
      setStatus(
        "Possible duplicate invoice! Do not approve automatically."
      );
      return;
    }

    if (Number(invoice.amount) <= 0) {
      setStatus(
        "Needs human review: Invoice amount must be positive."
      );
      return;
    }

    if (
      Math.abs(Number(invoice.amount) - calculatedTotal) > 0.01
    ) {
      setStatus(
        `Needs human review: Entered total ₹${invoice.amount} does not match calculated line items total ₹${calculatedTotal.toFixed(2)}.`
      );
      return;
    }

    setPreviousInvoices([...previousInvoices, invoice]);

    setStatus(
      "Checks passed. Proceed to human approval only. Please verify the original invoice."
    );
  }

  const inputStyle = {
    width: "100%",
    padding: "12px",
    border: "1px solid #d1d5db",
    borderRadius: "8px",
    marginTop: "6px",
    boxSizing: "border-box",
    fontSize: "14px",
  };

  const labelStyle = {
    display: "block",
    fontWeight: "600",
    marginBottom: "16px",
    color: "#374151",
  };

  const buttonStyle = {
    background: "#2563eb",
    color: "white",
    padding: "12px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "15px",
    fontWeight: "bold",
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f3f6fb",
        fontFamily: "Arial, sans-serif",
        color: "#1f2937",
      }}
    >
      <header
        style={{
          background: "#172554",
          color: "white",
          padding: "24px 40px",
        }}
      >
        <h1 style={{ margin: 0 }}>Smart Invoice Checker</h1>

        <p style={{ color: "#cbd5e1", marginBottom: 0 }}>
          AI-assisted invoice verification for accounts payable
        </p>
      </header>

      <main
        style={{
          maxWidth: "1000px",
          margin: "30px auto",
          padding: "20px",
        }}
      >
        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "14px",
            boxShadow: "0 3px 12px #00000008",
            marginBottom: "25px",
          }}
        >
          <h2>Upload Invoice</h2>

          <p style={{ color: "#6b7280" }}>
            Upload a supplier invoice in PDF, JPG, or PNG format.
          </p>

          <input
            type="file"
            accept=".pdf,.jpg,.jpeg,.png"
            onChange={handleFileChange}
          />

          {file && (
            <p style={{ color: "#2563eb" }}>
              Selected file: {file.name}
            </p>
          )}

          <button
            onClick={extractInvoice}
            disabled={isExtracting}
            style={{
              ...buttonStyle,
              opacity: isExtracting ? 0.6 : 1,
              cursor: isExtracting ? "wait" : "pointer",
            }}
          >
            {isExtracting
              ? "Extracting..."
              : "Extract Invoice Details"}
          </button>
        </div>

        <div
          style={{
            background: "white",
            padding: "25px",
            borderRadius: "14px",
            boxShadow: "0 3px 12px #00000008",
          }}
        >
          <h2>Extracted Invoice Details</h2>

          <p style={{ color: "#6b7280" }}>
            Review and edit the extracted information before verification.
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fit, minmax(220px, 1fr))",
              gap: "20px",
            }}
          >
            <label style={labelStyle}>
              Vendor Name
              <input
                style={inputStyle}
                name="vendor"
                value={invoice.vendor}
                onChange={handleChange}
                placeholder="Enter vendor name"
              />
            </label>

            <label style={labelStyle}>
              Invoice Number
              <input
                style={inputStyle}
                name="invoiceNumber"
                value={invoice.invoiceNumber}
                onChange={handleChange}
                placeholder="Enter invoice number"
              />
            </label>

            <label style={labelStyle}>
              Invoice Date
              <input
                style={inputStyle}
                type="date"
                name="invoiceDate"
                value={invoice.invoiceDate}
                onChange={handleChange}
              />
            </label>

            <label style={labelStyle}>
              Due Date
              <input
                style={inputStyle}
                type="date"
                name="dueDate"
                value={invoice.dueDate}
                onChange={handleChange}
              />
            </label>

            <div style={{ gridColumn: "1 / -1" }}>
              <h3>Invoice Line Items</h3>

              {lineItems.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "2fr 1fr 1fr",
                    gap: "12px",
                    marginBottom: "15px",
                  }}
                >
                  <label style={labelStyle}>
                    Item Description
                    <input
                      style={inputStyle}
                      value={item.description}
                      onChange={(e) =>
                        updateLineItem(
                          index,
                          "description",
                          e.target.value
                        )
                      }
                      placeholder="Item description"
                    />
                  </label>

                  <label style={labelStyle}>
                    Quantity
                    <input
                      style={inputStyle}
                      type="number"
                      min="0"
                      value={item.quantity}
                      onChange={(e) =>
                        updateLineItem(
                          index,
                          "quantity",
                          e.target.value
                        )
                      }
                    />
                  </label>

                  <label style={labelStyle}>
                    Unit Price (₹)
                    <input
                      style={inputStyle}
                      type="number"
                      min="0"
                      value={item.unitPrice}
                      onChange={(e) =>
                        updateLineItem(
                          index,
                          "unitPrice",
                          e.target.value
                        )
                      }
                    />
                  </label>
                </div>
              ))}

              <p style={{ fontWeight: "bold" }}>
                Calculated Line Items Total: ₹
                {calculatedTotal.toFixed(2)}
              </p>
            </div>

            <label style={labelStyle}>
              Total Amount (INR)
              <input
                style={inputStyle}
                type="number"
                name="amount"
                value={invoice.amount}
                onChange={handleChange}
                placeholder="Enter total amount"
              />
            </label>
          </div>

          <button
            onClick={verifyInvoice}
            style={{
              ...buttonStyle,
              background: "#059669",
            }}
          >
            Verify Invoice
          </button>

          {status && (
            <div
              style={{
                marginTop: "20px",
                padding: "15px",
                borderRadius: "8px",
                background:
                  status.toLowerCase().includes("duplicate") ||
                  status.toLowerCase().includes("review") ||
                  status.toLowerCase().includes("missing") ||
                  status.toLowerCase().includes("error")
                    ? "#fef3c7"
                    : "#d1fae5",
                color: "#374151",
                fontWeight: "bold",
              }}
            >
              {status}
            </div>
          )}
        </div>

        <p
          style={{
            textAlign: "center",
            color: "#6b7280",
            marginTop: "25px",
            fontSize: "13px",
          }}
        >
          Smart Invoice Checker | Human approval is always required
        </p>
      </main>
    </div>
  );
}

export default App;
