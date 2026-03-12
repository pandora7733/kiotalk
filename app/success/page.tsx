"use client"

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useCartStore } from "../store/useCartStore";
import { useSearchParams } from "next/navigation";

export default function SuccessPage() {
  const router = useRouter();
  const clearCart = useCartStore((state) => state.clearCart);
  const [countdown, setCountdown] = useState(10);
  const searchParams = useSearchParams();
  const orderNum = searchParams.get("orderNum") || "000"; // URL에서 orderNum 읽기
  // 1. 페이지 진입 시 장바구니 비우기 (최초 1회)
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  // 2. 카운트다운 타이머 (숫자만 줄이는 역할)
  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // 3. 페이지 이동 로직 (숫자가 0이 되면 실행) - 이 부분이 핵심 해결책!
  useEffect(() => {
    if (countdown === 0) {
      router.push("/");
    }
  }, [countdown, router]);

  return (
    // ... 나머지 JSX 코드는 동일 ...
    <div className="h-screen w-screen bg-white flex flex-col items-center justify-center p-12 overflow-hidden">
      {/* 주문 완료 아이콘/체크 표시 */}
      <div className="mb-8 animate-bounce">
        <div className="w-40 h-40 bg-orange-100 rounded-full flex items-center justify-center">
          <svg className="w-24 h-24 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
      </div>

      <h1 className="text-7xl font-black text-gray-950 tracking-tighter mb-4 text-center">
        주문이 완료되었습니다!
      </h1>
      <p className="text-3xl text-gray-500 font-bold mb-16">
        신용카드를 꼭 챙겨주세요.
      </p>

      {/* 주문 번호 카드 */}
      <div className="w-full max-w-2xl bg-gray-50 rounded-[4rem] p-16 border-4 border-dashed border-gray-200 text-center shadow-inner relative">
        <div className="absolute -left-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full"></div>
        <div className="absolute -right-5 top-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full"></div>
        <p className="text-2xl font-black text-gray-400 uppercase tracking-[0.3em] mb-6">Order Number</p>
        <p className="text-[12rem] leading-none font-black text-orange-600 tracking-tighter">
          {orderNum}
        </p>
      </div>

      <div className="mt-20 flex flex-col items-center gap-8">
        <button 
          onClick={() => router.push("/")}
          className="px-20 py-8 bg-gray-900 text-white rounded-[2.5rem] font-black text-4xl hover:bg-gray-800 transition-all active:scale-95 shadow-2xl"
        >
          처음으로
        </button>
        <p className="text-2xl text-gray-400 font-bold">
          <span className="text-orange-500">{countdown}초</span> 후 메인 화면으로 자동 이동합니다.
        </p>
      </div>
    </div>
  );
}