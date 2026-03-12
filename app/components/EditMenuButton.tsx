"use client";

import { useState } from "react";
import { Edit2 } from "lucide-react";
import EditMenuModal from "./EditMenuModal";

export default function EditMenuButton({ item }: { item: any }) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsModalOpen(true)}
        className="p-4 bg-white border-2 border-gray-100 rounded-2xl text-blue-500 hover:bg-blue-500 hover:text-white hover:border-blue-500 transition-all shadow-sm"
      >
        <Edit2 size={24} />
      </button>

      <EditMenuModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        menuData={item} 
      />
    </>
  );
}