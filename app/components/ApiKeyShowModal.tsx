"use client";

import { X, Copy, Check, Eye } from "lucide-react";
import { useState } from "react";

export default function ApiKeyShowModal({ isOpen, onClose, apiKey }: { isOpen: boolean; onClose: () => void; apiKey: string }) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(apiKey);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-6 bg-black/70 backdrop-blur-xl">
      <div className="bg-white w-full max-w-xl rounded-[3rem] p-12 shadow-2xl animate-in zoom-in duration-200 border-4 border-green-500">
        <div className="flex flex-col items-center text-center space-y-6">
          <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center">
            <Eye size={40} />
          </div>
          <h2 className="text-4xl font-black text-gray-900">API Key 인증 성공</h2>
          <p className="text-xl text-gray-400 font-bold">아래의 키를 안전한 곳에 보관하세요.</p>
          
          <div className="w-full bg-gray-50 p-6 rounded-2xl border-2 border-dashed border-gray-200 mt-4 relative group">
            <code className="text-2xl font-black text-green-600 break-all select-all">
              {apiKey}
            </code>
          </div>

          <div className="flex gap-4 w-full pt-4">
            <button 
              onClick={handleCopy}
              className="flex-1 py-5 bg-gray-900 text-white rounded-2xl text-2xl font-black flex items-center justify-center gap-3 hover:bg-gray-800 transition-all"
            >
              {copied ? <Check size={24} /> : <Copy size={24} />}
              {copied ? "복사 완료" : "키 복사하기"}
            </button>
            <button 
              onClick={onClose}
              className="px-8 py-5 bg-gray-100 text-gray-500 rounded-2xl text-2xl font-black hover:bg-gray-200 transition-all"
            >
              닫기
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}