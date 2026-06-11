import { useMemo, useState } from "react";

import FormPage from "./pages/FormPage";
import PreviewPage from "./pages/PreviewPage";

import "./styles/paper.css";

function App() {

  const [page, setPage] = useState("form");

  const [invoiceData, setInvoiceData] = useState({

    supplier: {
      businessName: "벌교키위영농조합법인",
      ceoName: "서영대",
      businessNumber: "",
      address: "",
      businessType: "",
      businessItem: "",
      phone: "",
      fax: "",
      bankName: "",
      bankAccount: "",
      sealImage: "",
    },

    customer: {
      businessName: "",
      ceoName: "",
      businessNumber: "",
      address: "",
      phone: "",
      managerName: "",
    },

    items: [
      {
        id: 1,
        date: "2026-06-10",
        itemName: "",
        spec: "",
        qty: 1,
        unitPrice: 0,
        amount: 0,
        remark: "",
      },
    ],

    totals: {
      grandTotal: 0,
    },

    meta: {
      invoiceNumber: "20260610-001",
      createdAt: "2026-06-10",
      updatedAt: "2026-06-10",
      memo: "",
      status: "draft",
    },

  });

  const calculatedInvoice = useMemo(() => {

    const grandTotal =
      invoiceData.items.reduce(
        (sum, item) =>
          sum + Number(item.amount || 0),
        0
      );

    return {
      ...invoiceData,
      totals: {
        grandTotal,
      },
    };

  }, [invoiceData]);

  return (
    <div>

      <div className="top-tabs">

        <button onClick={() => setPage("form")}>
          입력
        </button>

        <button onClick={() => setPage("preview")}>
          미리보기
        </button>

      </div>

      {page === "form" && (
        <FormPage
          invoiceData={invoiceData}
          setInvoiceData={setInvoiceData}
        />
      )}

      {page === "preview" && (
        <PreviewPage
          invoiceData={calculatedInvoice}
        />
      )}

    </div>
  );
}

export default App;
