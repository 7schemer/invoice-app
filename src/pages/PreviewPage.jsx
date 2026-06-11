
import { formatMoney } from "../utils/money";

function PreviewPage({ invoiceData }) {

  const emptyRows = 12 - invoiceData.items.length;

  return (

    <div className="paper-wrap">

      <table className="statement-table">

        <tbody>

          {/* 제목 */}
          <tr>

            <td
              colSpan="7"
              className="title-row"
            >
              거래명세서
            </td>

          </tr>

          {/* 상단 */}
          <tr>

            {/* 좌측 */}
            <td
              colSpan="3"
              rowSpan="5"
              className="left-top-area"
            >

              <div className="date-area">
                2026년01월14일
              </div>

              <div className="receiver-area">

                {invoiceData.customer.businessName}
                {" "}
                귀하

              </div>

              <div className="message-area">
                아래와 같습니다.
              </div>

            </td>

            {/* 우측 */}
            <td
              colSpan="4"
              className="supplier-main-title"
            >
              공 급 자
            </td>

          </tr>

          {/* 등록번호 */}
          <tr>

            <td className="small-title">
              등록번호
            </td>

            <td
              colSpan="3"
              className="content-cell"
            >
              {invoiceData.supplier.businessNumber}
            </td>

          </tr>

          {/* 상호 성명 */}
          <tr>

            <td className="small-title">
              상 호
            </td>

            <td className="content-cell">
              {invoiceData.supplier.businessName}
            </td>

            <td className="small-title">
              성명
            </td>

            <td className="content-cell">

              {invoiceData.supplier.ceoName}

              <span className="stamp-wrapper">

                (인)

                {invoiceData.supplier.sealImage && (

                  <img
                    src={invoiceData.supplier.sealImage}
                    alt="직인"
                    className="seal-image"
                  />

                )}

              </span>

            </td>

          </tr>

          {/* 주소 */}
          <tr>

            <td className="small-title">
              소재지
            </td>

            <td
              colSpan="3"
              className="content-cell"
            >
              {invoiceData.supplier.address}
            </td>

          </tr>

          {/* 업태 종목 */}
          <tr>

            <td className="small-title">
              업 태
            </td>

            <td className="content-cell">
              {invoiceData.supplier.businessType}
            </td>

            <td className="small-title">
              종목
            </td>

            <td className="content-cell">
              {invoiceData.supplier.businessItem}
            </td>

          </tr>

          {/* 합계 */}
          <tr>

            <td className="sum-label">
              합계금액
            </td>

            <td
              colSpan="6"
              className="sum-cell"
            >

              오십칠만원정
              (
              {formatMoney(
                invoiceData.totals.grandTotal
              )}
              원)

            </td>

          </tr>

          {/* 헤더 */}
          <tr className="item-header-row">

            <td className="center">
              견적일자
            </td>

            <td className="center">
              품명
            </td>

            <td className="center">
              규격
            </td>

            <td className="center">
              수량
            </td>

            <td className="center">
              단가
            </td>

            <td className="center">
              금액(원)
            </td>

            <td className="center">
              비고
            </td>

          </tr>

          {/* 품목 */}
          {invoiceData.items.map((item) => (

            <tr
              key={item.id}
              className="item-row"
            >

              <td className="center">
                {item.date}
              </td>

              <td className="center">
                {item.itemName}
              </td>

              <td className="center">
                {item.spec}
              </td>

              <td className="center">
                {item.qty}
              </td>

              <td className="right">
                {formatMoney(item.unitPrice)}
              </td>

              <td className="right">
                {formatMoney(item.amount)}
              </td>

              <td>
                {item.remark}
              </td>

            </tr>

          ))}

          {/* 빈 줄 */}
          {Array.from({
            length: emptyRows
          }).map((_, index) => (

            <tr
              key={index}
              className="empty-line"
            >

              <td>&nbsp;</td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>
              <td></td>

            </tr>

          ))}

          {/* 하단 */}
          <tr>

            <td
              colSpan="7"
              className="bottom-area"
            >

              <div className="note-text">
                비 고: 부가세별도
              </div>

              <div className="bank-area">

                입금처:
                {" "}

                {invoiceData.supplier.bankName}
                {" "}

                {invoiceData.supplier.bankAccount}

              </div>

            </td>

          </tr>

        </tbody>

      </table>

    </div>

  );
}

export default PreviewPage;

