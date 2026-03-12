"use client"

import { useState } from "react";
import Image from "next/image";
import { MenuItem } from "../types/type";
import MenuDetailModal from "./MenuDetailModal";

interface Props {
  menus: MenuItem[];
  categoryTitle?: string;
}

export default function MenuBoardClient({ menus = [], categoryTitle = "all" }: Props) {
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  // 매핑 객체
  const categoryMap: Record<string, string> = {
    all: "전체 메뉴",
    meal: "식사 메뉴",
    snack: "간식 메뉴",
    drink: "음료 메뉴",
  };

  // 소문자로 변환하여 매핑 값을 찾음 (안정성 강화)
  const displayTitle = categoryMap[categoryTitle.toLowerCase()] || categoryTitle;

  return (
    <div className="min-h-screen bg-gray-50 p-6 md:p-10 text-gray-900">
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-5xl font-black uppercase tracking-tighter mb-3">
          {displayTitle}
        </h1>
        <p className="text-lg text-gray-600">주문하실 메뉴를 선택하세요</p>
      </header>

      <div className="max-w-[1600px] mx-auto">
        {menus.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-inner">
            <p className="text-xl text-gray-500 font-medium">메뉴가 존재하지 않습니다</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {menus.map((item) => (
              <div 
                key={item.menu_id} 
                onClick={() => setSelectedItem(item)}
                className="bg-white rounded-[2.5rem] shadow-sm hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden cursor-pointer active:scale-95 group"
              >
                <div className="relative h-64 w-full overflow-hidden bg-gray-100">
                  <Image 
                    src={`/menu/${item.image}`}
                    alt={item.menu_name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500" // 호버 효과 추가
                    priority
                    sizes="(max-width: 1200px) 100vw, 33vw" // 3컬렉션이므로 33vw가 더 적절함
                  />
                </div>
                <div className="p-6 text-center">
                  <h2 className="text-3xl font-extrabold text-gray-950 truncate mb-2">
                    {item.menu_name}
                  </h2>
                  <p className="text-2xl font-black text-orange-600">
                    {Number(item.price).toLocaleString()}원
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {selectedItem && (
        <MenuDetailModal 
          item={selectedItem} 
          onClose={() => setSelectedItem(null)} 
        />
      )}
    </div>
  );
}