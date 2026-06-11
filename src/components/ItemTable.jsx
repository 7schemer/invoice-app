function ItemTable({ invoiceData, setInvoiceData }) {

  function handleItemChange(id, field, value) {

    const updatedItems = invoiceData.items.map((item) => {

      if (item.id !== id) {
        return item;
      }

      const updatedItem = {
        ...item,
        [field]: value,
      };


    const qty = Number(updatedItem.qty || 0);

    const unitPrice = Number(
      updatedItem.unitPrice || 0
    );

    updatedItem.amount =
      qty * unitPrice;



      return updatedItem;

    });

    setInvoiceData((prev) => ({
      ...prev,
      items: updatedItems,
    }));

  }

  function addItem() {

    setInvoiceData((prev) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: Date.now(),
          date: "",
          itemName: "",
          spec: "",
          qty: 1,
          unitPrice: 0,

          remark: "",
        },
      ],
    }));

  }

  function removeItem(id) {

    setInvoiceData((prev) => ({
      ...prev,
      items: prev.items.filter((item) => item.id !== id),
    }));

  }

  return (
    <div className="section-box">

      <h2>품목 정보</h2>

      <table className="edit-table">

        <thead>
          <tr>
            <th>견적일자</th>
            <th>품목명</th>
            <th>규격</th>
            <th>수량</th>
            <th>단가</th>
            <th>금액</th>
            <th>비고</th>
          </tr>
        </thead>

        <tbody>

          {invoiceData.items.map((item) => (

            
<tr key={item.id}>

  {/* 일자 */}
  <td>

    <input
      type="date"
      value={item.date}
      onChange={(e) =>
        handleItemChange(
          item.id,
          "date",
          e.target.value
        )
      }
    />

  </td>

  {/* 품목명 */}
  <td>

    <input
      value={item.itemName}
      onChange={(e) =>
        handleItemChange(
          item.id,
          "itemName",
          e.target.value
        )
      }
    />

  </td>

  {/* 규격 */}
  <td>

    <input
      value={item.spec}
      onChange={(e) =>
        handleItemChange(
          item.id,
          "spec",
          e.target.value
        )
      }
    />

  </td>

  {/* 수량 */}
  <td>

    <input
      type="number"
      value={item.qty}
      onChange={(e) =>
        handleItemChange(
          item.id,
          "qty",
          e.target.value
        )
      }
    />

  </td>

  {/* 단가 */}
  <td>

    <input
      type="number"
      value={item.unitPrice}
      onChange={(e) =>
        handleItemChange(
          item.id,
          "unitPrice",
          e.target.value
        )
      }
    />

  </td>

  {/* 금액 */}
  <td>

    {item.amount?.toLocaleString()}

  </td>

  {/* 비고 */}
  <td>

    <input
      value={item.remark}
      onChange={(e) =>
        handleItemChange(
          item.id,
          "remark",
          e.target.value
        )
      }
    />

  </td>

  {/* 삭제 */}
  <td>

    <button
      onClick={() => removeItem(item.id)}
    >
      삭제
    </button>

  </td>

</tr>



          ))}

        </tbody>

      </table>

      <button onClick={addItem}>
        품목 추가
      </button>

    </div>
  );
}

export default ItemTable;