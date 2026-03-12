"use client";

import { Trash2, AlertTriangle, X } from "lucide-react";

interface DeleteModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  menuName: string;
}

export default function DeleteConfirmModal({ isOpen, onClose, onConfirm, menuName }: DeleteModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
      {/* 배경 흐림 처리 (Backdrop) */}
      <div 
        className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />
      
      {/* 모달 본체 */}
      <div className="relative bg-white w-full max-w-2xl rounded-[4rem] shadow-2xl p-12 overflow-hidden animate-in fade-in zoom-in duration-300">
        {/* 상단 장식용 아이콘 */}
        <div className="absolute top-[-20px] right-[-20px] text-red-50/50">
          <Trash2 size={200} />
        </div>

        <div className="relative z-10 flex flex-col items-center text-center">
          <div className="w-24 h-24 bg-red-100 text-red-500 rounded-[2rem] flex items-center justify-center mb-8">
            <AlertTriangle size={48} />
          </div>

          <h3 className="text-4xl font-black text-gray-900 mb-4">정말 삭제하시겠습니까?</h3>
          <p className="text-2xl text-gray-400 font-bold mb-12 leading-relaxed">
            <span className="text-red-500 font-black">[{menuName}]</span> 메뉴가 삭제됩니다.<br />
            이 작업은 되돌릴 수 없습니다.
          </p>

          <div className="flex gap-4 w-full">
            <button 
              onClick={onClose}
              className="flex-1 py-6 bg-gray-100 text-gray-500 rounded-[2rem] text-2xl font-black hover:bg-gray-200 transition-all active:scale-95"
            >
              취소
            </button>
            <button 
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="flex-1 py-6 bg-red-500 text-white rounded-[2rem] text-2xl font-black hover:bg-red-600 transition-all shadow-lg shadow-red-200 active:scale-95"
            >
              삭제하기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}