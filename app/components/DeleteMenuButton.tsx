"use client";

import { useState } from "react";
import { Trash2 } from "lucide-react";
import { deleteMenu } from "../lib/actions";
import DeleteConfirmModal from "./DeleteConfirmModal";

export default function DeleteMenuButton({ menuId, menuName }: { menuId: number, menuName: string }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleConfirmDelete = async () => {
    const result = await deleteMenu(menuId);
    if (!result.success) {
      alert(result.message); // 에러 발생 시에만 알림
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsModalOpen(true)}
        className="p-4 bg-white border-2 border-gray-100 rounded-2xl text-red-400 hover:bg-red-500 hover:text-white hover:border-red-500 transition-all shadow-sm active:scale-95"
      >
        <Trash2 size={24} />
      </button>

      <DeleteConfirmModal 
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onConfirm={handleConfirmDelete}
        menuName={menuName}
      />
    </>
  );
}