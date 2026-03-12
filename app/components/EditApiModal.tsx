"use client";

import { X, ShieldCheck } from "lucide-react";
import { updateApiKey } from "@/app/lib/apiActions"; // 나중에 액션 추가 필요

export default function EditApiModal({ isOpen, onClose, apiData }: any) {
  if (!isOpen || !apiData) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    formData.append("api_id", apiData.api_id);
    
    const result = await updateApiKey(formData);
    if (result.success) {
      alert("API 정보가 수정되었습니다.");
      onClose();
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
      <div className="bg-white w-full max-w-2xl rounded-[3rem] p-12 shadow-2xl animate-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-10">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-100 text-blue-500 rounded-xl flex items-center justify-center">
              <ShieldCheck size={28} />
            </div>
            <h2 className="text-4xl font-black text-gray-900">API 정보 수정</h2>
          </div>
          <button onClick={onClose} className="p-3 bg-gray-100 rounded-full hover:bg-gray-200"><X size={32} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <InputGroup label="API 이름" name="api_name" defaultValue={apiData.api_name} required />
          <InputGroup label="소유자 이름" name="api_owner" defaultValue={apiData.api_owner} required />
          <p className="text-xl text-amber-600 font-bold bg-amber-50 p-4 rounded-xl">
            ※ 보안상 API 키와 관리 비밀번호는 여기서 수정할 수 없습니다. 필요 시 삭제 후 재발급하세요.
          </p>
          
          <button type="submit" className="w-full py-7 bg-blue-600 text-white rounded-[2rem] text-2xl font-black hover:bg-blue-700 transition-all shadow-xl">
            수정 내용 저장
          </button>
        </form>
      </div>
    </div>
  );
}

function InputGroup({ label, ...props }: any) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-lg font-black text-gray-400 uppercase ml-2">{label}</label>
      <input {...props} className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-gray-100 text-xl font-bold focus:border-blue-500 outline-none transition-all" />
    </div>
  );
}