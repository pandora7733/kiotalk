"use client"

import Image from "next/image";
import { MenuItem } from "../types/type";
import { useCartStore } from "../store/useCartStore"; // 스토어 불러오기

interface ModalProps {
  item: MenuItem;
  onClose: () => void;
}

export default function MenuDetailModal({ item, onClose }: ModalProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  const handleAddToCart = () => {
    addToCart(item); // 1. 스토어에 아이템 추가
    onClose();      // 2. 모달 닫기
    // alert(`${item.menu_name}이 장바구니에 담겼습니다!`); // 3. 안내 (추후 토스트 알림 권장)
  };

  return (
    // 배경 (딤 처리)
    <div 
      className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/70 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      {/* 모달 본체 */}
      <div 
        className="bg-white w-[1100px] h-[750px] rounded-[5rem] overflow-hidden shadow-2xl flex animate-in zoom-in-95 duration-300"
        onClick={(e) => e.stopPropagation()} // 모달 내부 클릭 시 닫힘 방지
      >
        {/* 좌측: 대형 이미지 섹션 */}
        <div className="w-[55%] relative bg-gray-50 border-r border-gray-100">
          <Image 
            src={`/menu/${item.image}`}
            alt={item.menu_name}
            fill
            className="object-cover"
            priority
            // 추가: 모달은 화면의 절반(50vw) 정도를 차지함
            sizes="(max-width: 1200px) 100vw, 50vw"
          />
          {/* 이미지 위 카테고리 뱃지 */}
          <div className="absolute top-10 left-10 bg-white/80 backdrop-blur px-6 py-2 rounded-full shadow-sm">
            <span className="text-xl font-bold text-gray-800 uppercase tracking-widest">{item.category}</span>
          </div>
        </div>

        {/* 우측: 정보 및 액션 섹션 */}
        <div className="w-[45%] p-16 flex flex-col justify-between bg-white">
          <div>
            <div className="flex justify-between items-start mb-8">
              <h3 className="text-6xl font-black text-gray-950 leading-[1.1] break-keep">
                {item.menu_name}
              </h3>
              <button 
                onClick={onClose}
                className="text-gray-300 hover:text-gray-500 text-5xl p-2 transition-colors"
              >✕</button>
            </div>
            
            <p className="text-4xl text-orange-600 font-black mb-12">
              {Number(item.price).toLocaleString()}원
            </p>
            
            <div className="space-y-6">
              <h4 className="text-2xl font-black text-gray-300 uppercase tracking-[0.2em]">Information</h4>
              <p className="text-3xl text-gray-600 leading-[1.4] font-medium break-keep">
                {item.description || "본 메뉴에 대한 상세 설명이 준비 중입니다. 잠시만 기다려 주세요."}
              </p>
            </div>
          </div>

          {/* 하단 대형 버튼 영역 */}
          <div className="flex gap-6 mt-12">
            <button 
              onClick={onClose}
              className="flex-1 h-24 bg-gray-100 text-gray-500 rounded-[2rem] font-black text-3xl hover:bg-gray-200 transition-all active:scale-95"
            >
              닫기
            </button>
            <button 
              onClick={handleAddToCart}
              className="flex-[2] h-24 bg-orange-600 text-white rounded-[2rem] font-black text-3xl hover:bg-orange-700 shadow-2xl shadow-orange-100 transition-all active:scale-95"
            >
              장바구니 담기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
