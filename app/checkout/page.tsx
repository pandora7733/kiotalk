"use client"

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCartStore } from "../store/useCartStore";

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getTotalPrice, clearCart } = useCartStore();

  const handlePayment = async () => {
    // 1. 주문 번호 생성 (100~999 사이 랜덤)
    const orderNumber = Math.floor(Math.random() * 900) + 100;

    try {
      // 2. 서버 API(/api/order/route.ts)로 데이터 전송
      const response = await fetch("/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          order_number: orderNumber,
          total_price: getTotalPrice(),
          cart: cart.map(item => ({
            menu_id: item.menu_id,
            quantity: item.quantity,
            price: item.price
          }))
        }),
      });

      const result = await response.json();

      if (result.success) {
        // 3. DB 저장 성공 시, 장바구니 비우고 성공 페이지로 이동
        // 쿼리 파라미터로 주문번호를 넘겨서 성공 페이지에서 보여주게 합니다.
        router.push(`/success?orderNum=${orderNumber}`);
      } else {
        alert("주문 저장에 실패했습니다: " + result.message);
      }
    } catch (error) {
      console.error("결제 요청 중 에러 발생:", error);
      alert("서버와 통신할 수 없습니다. 네트워크 상태를 확인해주세요.");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="h-screen flex flex-col items-center justify-center gap-8 bg-gray-50">
        <p className="text-4xl font-black text-gray-300">담긴 메뉴가 없습니다.</p>
        <button 
          onClick={() => router.back()}
          className="px-10 py-5 bg-orange-600 text-white rounded-2xl text-2xl font-black active:scale-95 transition-all"
        >
          메뉴판으로 돌아가기
        </button>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen bg-gray-50 flex flex-col p-12 overflow-hidden font-sans">
      {/* 상단 타이틀 */}
      <header className="flex-none mb-10 flex justify-between items-end px-4">
        <div>
          <h1 className="text-6xl font-black text-gray-950 tracking-tighter">주문 확인</h1>
          <p className="text-2xl text-gray-500 font-bold mt-2">주문하신 내용을 최종 확인해 주세요.</p>
        </div>
        <button 
          onClick={() => router.back()}
          className="text-3xl font-black text-gray-400 hover:text-gray-600 underline underline-offset-8 transition-colors"
        >
          뒤로 가기
        </button>
      </header>

      <div className="flex-1 flex gap-10 overflow-hidden">
        {/* 왼쪽: 최종 아이템 리스트 (비율 조정: flex-[1.1]) */}
        <div className="flex-[1.1] bg-white rounded-[4rem] shadow-xl border border-gray-100 overflow-y-auto p-12 no-scrollbar">
          <div className="space-y-8">
            {cart.map((item) => (
              <div key={item.menu_id} className="flex items-center gap-8 pb-8 border-b-2 border-gray-50 last:border-0">
                <div className="w-40 h-40 relative rounded-[2.5rem] overflow-hidden bg-gray-50 flex-none border border-gray-100">
                  <Image src={`/menu/${item.image}`} alt={item.menu_name} fill className="object-cover" />
                </div>
                <div className="flex-1">
                  <h2 className="text-4xl font-black text-gray-900 mb-2">{item.menu_name}</h2>
                  <p className="text-2xl text-gray-400 font-bold tracking-tight">수량: {item.quantity}개</p>
                </div>
                <div className="text-right flex-none">
                  <p className="text-4xl font-black text-gray-950 whitespace-nowrap">
                    {(Number(item.price) * item.quantity).toLocaleString()}원
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 오른쪽: 결제 요약 (비율 조정: flex-1 로 하여 왼쪽과 거의 1:1에 가깝게) */}
        <div className="flex-1 flex flex-col gap-8 min-w-[580px]"> 
          {/* 결제 요약 카드 */}
          <div className="bg-gray-900 rounded-[4rem] p-12 text-white shadow-2xl flex-1 flex flex-col justify-between overflow-hidden">
            <div>
              <p className="text-2xl font-bold text-gray-500 mb-8 uppercase tracking-[0.3em]">Order Summary</p>
              <div className="space-y-6">
                <div className="flex justify-between items-center text-3xl">
                  <span className="text-gray-400 font-medium">주문 금액</span>
                  <span className="font-bold whitespace-nowrap">{getTotalPrice().toLocaleString()}원</span>
                </div>
                <div className="flex justify-between items-center text-3xl">
                  <span className="text-gray-400 font-medium">할인 금액</span>
                  <span className="font-bold text-red-500 whitespace-nowrap">- 0원</span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 pt-10">
              <div className="flex justify-between items-center mb-12">
                <span className="text-3xl font-bold text-gray-400 flex-none mr-4">최종 결제 금액</span>
                {/* whitespace-nowrap으로 한 줄 유지, text-7xl로 강조 */}
                <span className="text-7xl font-black text-orange-500 tracking-tighter whitespace-nowrap">
                  {getTotalPrice().toLocaleString()}<span className="text-4xl ml-1">원</span>
                </span>
              </div>
              
              <button 
                onClick={
                  //   () => {
                  //   alert("결제가 완료되었습니다!");
                  //   clearCart();
                  //   router.push("/success");
                  // }
                  handlePayment
                }
                className="w-full h-36 bg-orange-600 hover:bg-orange-700 text-white rounded-[3rem] font-black text-5xl shadow-2xl shadow-orange-900/20 transition-all active:scale-[0.97]"
              >
                결제하기
              </button>
            </div>
          </div>

          {/* 처음으로 돌아가기 버튼 */}
          <button 
            onClick={() => {
              if(confirm("정말로 주문을 취소하시겠습니까?")) {
                clearCart();
                router.push("/");
              }
            }}
            className="h-28 bg-white border-4 border-gray-200 text-gray-400 rounded-[3rem] font-black text-3xl hover:bg-gray-50 transition-all active:scale-[0.98]"
          >
            처음으로 돌아가기
          </button>
        </div>
      </div>
    </div>
  );
}