"use client";

import { useState } from "react";
import { Lock, X } from "lucide-react";

export default function ApiAuthModal({ isOpen, onClose, onConfirm, title }: any) {
  const [password, setPassword] = useState("");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/60 backdrop-blur-md">
      <div className="bg-white w-full max-w-md rounded-[3rem] p-10 shadow-2xl animate-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-3xl font-black text-gray-900">{title}</h3>
          <button onClick={onClose} className="p-2 bg-gray-100 rounded-full"><X size={24} /></button>
        </div>
        
        <div className="space-y-6">
          <div className="relative">
            <Lock className="absolute left-5 top-5 text-gray-400" size={24} />
            <input 
              type="password" 
              placeholder="비밀번호 입력"
              className="w-full p-5 pl-14 bg-gray-50 border-2 border-gray-100 rounded-2xl text-xl font-bold focus:border-orange-500 outline-none"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <button 
            onClick={() => { onConfirm(password); setPassword(""); }}
            className="w-full py-5 bg-gray-900 text-white rounded-2xl text-2xl font-black hover:bg-orange-500 transition-all"
          >
            확인
          </button>
        </div>
      </div>
    </div>
  );
}