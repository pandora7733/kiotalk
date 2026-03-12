"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import AddMenuModal from "./AddMenuModal";

export default function MenuManagementActions() {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsAddModalOpen(true)}
        className="flex items-center gap-3 px-8 py-4 bg-orange-500 text-white rounded-2xl font-black text-xl hover:bg-orange-600 transition-all shadow-lg shadow-orange-200"
      >
        <Plus size={24} />
        새 메뉴 등록
      </button>

      {/* 이전에 만든 등록 모달 */}
      <AddMenuModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
      />
    </>
  );
}