function CustomerSection({ invoiceData, setInvoiceData }) {

  function handleChange(e) {

    const { name, value } = e.target;

    setInvoiceData((prev) => ({
      ...prev,
      customer: {
        ...prev.customer,
        [name]: value,
      },
    }));

  }

  return (
    <div className="section-box">

      <h2>공급받는자 정보</h2>

      <input
        name="businessName"
        placeholder="거래처명"
        value={invoiceData.customer.businessName}
        onChange={handleChange}
      />

      <input
        name="managerName"
        placeholder="담당자"
        value={invoiceData.customer.managerName}
        onChange={handleChange}
      />

    </div>
  );
}

export default CustomerSection;