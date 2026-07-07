import React from "react";
import { Button } from "react-bootstrap";
import { useNavigate } from "react-router";
import { useLocation } from "react-router-dom";
import { currencyFormat } from "../../../utils/number";



const OrderReceipt = ({ cartList = [], totalPrice = 0 }) => {
  const location = useLocation();
  const navigate = useNavigate();

  const hasOutOfStockItem = cartList.some((item) => {
    const currentStock = item.productId.stock?.[item.size] || 0;
    return currentStock <= 0;
  });

  return (
    <div className="receipt-container">
      <h3 className="receipt-title">주문내역</h3>

      <ul className="receipt-list">
        {cartList.map((item) => {
          const currentStock = item.productId.stock?.[item.size] || 0;
          const isOutOfStock = currentStock <= 0;

          return (
            <li key={item._id}>
              <div className="display-flex space-between">
                <div>
                  {item.productId.name}({item.size})
                 
                  {isOutOfStock ? (
                    <span> - 재고 없음</span>
                  ) : (
                    <span> x {item.qty}</span>
                  )}
                </div>

                <div>
                  {isOutOfStock
                    ? "-"
                    : `₩ ${currencyFormat(item.productId.price * item.qty)}`}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="display-flex space-between receipt-title">
        <div>
          <strong>Total:</strong>
        </div>
        <div>
          <strong>₩ {currencyFormat(totalPrice)}</strong>
        </div>
      </div>

      {location.pathname.includes("/cart") && cartList.length > 0 && (
        <Button
          variant="dark"
          className="payment-button"
          disabled={hasOutOfStockItem}
          onClick={() => navigate("/payment")}
        >
          결제 계속하기
        </Button>
      )}

      {hasOutOfStockItem && (
        <div>재고가 없는 상품이 있어 결제할 수 없습니다.</div>
      )}

      <div>
        가능한 결제 수단 귀하가 결제 단계에 도달할 때까지 가격 및 배송료는
        확인되지 않습니다.
        <div>
          30일의 반품 가능 기간, 반품 수수료 및 미수취시 발생하는 추가 배송 요금
          읽어보기 반품 및 환불
        </div>
      </div>
    </div>
  );
};

// const OrderReceipt = ({ cartList = [], totalPrice = 0 }) => {
//   const location = useLocation();
//   const navigate = useNavigate();
  
  

//   return (
//     <div className="receipt-container">
//       <h3 className="receipt-title">주문내역</h3>
//       <ul className="receipt-list">
//       {cartList.map((item) => (
//        <li key={item._id}>
//             <div className="display-flex space-between">
//               <div>
//                 {item.productId.name} x {item.qty}
//               </div>

//               <div>
//                 ₩ {currencyFormat(item.productId.price * item.qty)}
//               </div>
//             </div>
//           </li>
//           ))}
//       </ul>
//       <div className="display-flex space-between receipt-title">
//         <div>
//           <strong>Total:</strong>
//         </div>
//         <div>
//           <strong>₩ {currencyFormat(totalPrice)}</strong>
//         </div>
//       </div>
//       {location.pathname.includes("/cart") && cartList.length > 0 && (
//         <Button
//           variant="dark"
//           className="payment-button"
//           onClick={() => navigate("/payment")}
//         >
//           결제 계속하기
//         </Button>
//       )}

//       <div>
//         가능한 결제 수단 귀하가 결제 단계에 도달할 때까지 가격 및 배송료는
//         확인되지 않습니다.
//         <div>
//           30일의 반품 가능 기간, 반품 수수료 및 미수취시 발생하는 추가 배송 요금
//           읽어보기 반품 및 환불
//         </div>
//       </div>
//     </div>
//   );
// };

export default OrderReceipt;
