"use client"

import { useCartStore } from "../store/useCartStore";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import VoiceOrderModal from "./VoiceOrderModal";

export default function Cart() {
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const { cart, updateQuantity, removeFromCart, getTotalPrice } = useCartStore();
  const router = useRouter();

  const onClick = () => {
    router.push("/checkout");
  }

  const onClick_landing = () => {
    router.push("/");
  }

  return (
    <div className="h-full w-full flex flex-col p-8 bg-white overflow-hidden">
      {/* [위층] 초대형 담은 메뉴 리스트 영역 */}
      <div className="flex-1 flex gap-8 overflow-x-auto pb-6 items-center no-scrollbar border-b-4 border-gray-50">
        {cart.length === 0 ? (
          <p className="text-3xl text-gray-300 font-black mx-auto">장바구니가 비어있습니다.</p>
        ) : (
          cart.map((item) => (
            <div key={item.menu_id} className="flex-shrink-0 flex items-center gap-8 w-[600px] h-[200px] bg-gray-50 px-10 rounded-[3.5rem] border-2 border-gray-100 shadow-md">
              <div className="w-36 h-36 bg-gray-200 rounded-[2.5rem] flex-none overflow-hidden relative shadow-inner">
                <Image 
                  src={`/menu/${item.image}`} // public/menu/ 폴더 내 이미지 파일명 사용
                  alt={item.menu_name}
                  fill
                  className="object-cover"
                  sizes="144px" // w-36 = 144px 이므로 고정 크기 최적화
                />
              </div>
              <div className="flex-grow flex flex-col justify-center min-w-0">
                <p className="font-black text-4xl text-gray-900 truncate mb-2">{item.menu_name}</p>
                <p className="text-orange-600 font-black text-3xl">{Number(item.price).toLocaleString()}원</p>
              </div>
              <div className="flex flex-col items-center gap-4 flex-none ml-4">
                <button onClick={() => removeFromCart(item.menu_id)} className="self-end text-gray-300 hover:text-red-500 font-black text-3xl">✕</button>
                <div className="flex items-center gap-5 bg-white px-6 py-3 rounded-[2rem] border-2 border-gray-100 shadow-sm">
                  <button onClick={() => updateQuantity(item.menu_id, -1)} className="text-gray-300 font-black text-4xl">-</button>
                  <span className="font-black text-4xl text-gray-950 min-w-[50px] text-center">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.menu_id, 1)} className="text-orange-600 font-black text-4xl">+</button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* [아래층] 하단 정보 영역 (위층 크기에 맞춰 밸런스 조정) */}
      <div className="flex-none h-[140px] flex items-center justify-between pt-6">
        
        {/* 왼쪽: 총 가격 정보 */}
        <div className="flex flex-col justify-center">
          <p className="text-gray-400 font-black text-xl mb-1">총 주문 금액</p>
          <p className="text-6xl font-black text-gray-950 tracking-tighter">
            {getTotalPrice().toLocaleString()}<span className="text-3xl ml-1 font-bold text-gray-700">원</span>
          </p>
        </div>
        
        {/* 오른쪽: 버튼 뭉치 */}
        <div className="flex gap-5 h-full py-1.5">
          <button 
            onClick={onClick_landing}
            className="w-[200px] bg-blue-50 text-blue-600 rounded-[2rem] font-black text-2xl border-4 border-blue-100 flex items-center justify-center gap-3 hover:bg-blue-100 transition-all active:scale-95"
          >
            처음으로
          </button>

          <button 
            onClick={() => setIsVoiceModalOpen(true)}
            className="w-[200px] bg-blue-100 text-blue-600 rounded-[2rem] font-black text-2xl border-4 border-blue-100 flex items-center justify-center gap-3 hover:bg-blue-200 transition-all active:scale-95"
          >
            음성 주문
          </button>
          
          <button
            onClick={onClick} 
            className="w-[250px] bg-orange-600 text-white rounded-[2rem] font-black text-3xl hover:bg-orange-700 transition-all shadow-2xl shadow-orange-100 active:scale-95"
          >
            주문하기
          </button>
        </div>
      </div>
      <VoiceOrderModal 
        isOpen={isVoiceModalOpen} 
        onClose={() => setIsVoiceModalOpen(false)} 
      />
    </div>
  );
}