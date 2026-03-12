"use client";

import { X, ShieldPlus } from "lucide-react";
import { createApiKey } from "@/app/lib/apiActions";

export default function AddApiModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const result = await createApiKey(formData);
    if (result.success) {
      alert("API 키가 생성되었습니다.");
      onClose();
    } else {
      alert("생성 실패");
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
      <div className="bg-white w-full max-w-2xl rounded-[3rem] p-12 shadow-2xl animate-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-orange-100 text-orange-500 rounded-xl flex items-center justify-center">
              <ShieldPlus size={28} />
            </div>
            <h2 className="text-4xl font-black text-gray-900">새 API 키 등록</h2>
          </div>
          <button onClick={onClose} className="p-3 bg-gray-100 rounded-full"><X size={32} /></button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-6">
          <InputGroup label="API 이름" name="api_name" placeholder="예: 키오스크 메인 시스템" required />
          <InputGroup label="소유자 이름" name="api_owner" placeholder="예: 박시후" required />
          
          {/* 직접 입력할 API 키 필드 추가 */}
          <InputGroup 
            label="사용할 API 키" 
            name="custom_api_key" 
            placeholder="직접 사용할 키값을 입력하세요 (예: my-secret-key-123)" 
            required 
          />
          
          <InputGroup label="관리 비밀번호" name="password" type="password" placeholder="수정/삭제 시 필요합니다" required />
          
          <div className="pt-4">
            <button type="submit" className="w-full py-7 bg-gray-900 text-white rounded-[2rem] text-2xl font-black hover:bg-orange-500 transition-all shadow-xl">
              API 키 등록 및 저장
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

function InputGroup({ label, ...props }: any) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-lg font-black text-gray-400 uppercase ml-2">{label}</label>
      <input {...props} className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-gray-100 text-xl font-bold focus:border-orange-500 outline-none transition-all" />
    </div>
  );
}