import SupplierSection from "../components/SupplierSection";
import CustomerSection from "../components/CustomerSection";
import ItemTable from "../components/ItemTable";

function FormPage({ invoiceData, setInvoiceData }) {

  return (
    <div className="form-page">

      <SupplierSection
        invoiceData={invoiceData}
        setInvoiceData={setInvoiceData}
      />

      <CustomerSection
        invoiceData={invoiceData}
        setInvoiceData={setInvoiceData}
      />

      <ItemTable
        invoiceData={invoiceData}
        setInvoiceData={setInvoiceData}
      />

    </div>
  );
}

export default FormPage;