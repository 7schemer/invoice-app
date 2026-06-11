function SupplierSection({ invoiceData, setInvoiceData }) {

  function handleChange(e) {

    const { name, value } = e.target;

    setInvoiceData((prev) => ({
      ...prev,
      supplier: {
        ...prev.supplier,
        [name]: value,
      },
    }));

  }

  return (
    <div className="section-box">

      <h2>공급자 정보</h2>

      <input
        name="businessName"
        placeholder="상호명"
        value={invoiceData.supplier.businessName}
        onChange={handleChange}
      />

      <input
        name="ceoName"
        placeholder="대표자"
        value={invoiceData.supplier.ceoName}
        onChange={handleChange}
      />




      <label>
        직인 이미지
      </label>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {

          const file = e.target.files[0];

          if (!file) return;

          const reader = new FileReader();

          reader.onload = () => {

            console.log(reader.result);

            setInvoiceData(prev => ({

              ...prev,

              supplier: {

                ...prev.supplier,

                sealImage: reader.result,

              },

            }));

          };

          reader.readAsDataURL(file);

        }}
      />

    </div>


  );
}

export default SupplierSection;