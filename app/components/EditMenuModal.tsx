"use client";

import { useState, useRef, useEffect } from "react";
import { X, Upload, FileImage } from "lucide-react";
import { updateMenu } from "@/app/lib/menuActions";

export default function EditMenuModal({ isOpen, onClose, menuData }: any) {
  const [file, setFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen || !menuData) return null;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (file) formData.append("image", file);
    formData.append("menu_id", menuData.menu_id);
    formData.append("existing_image", menuData.image);

    const result = await updateMenu(formData);
    if (result.success) {
      alert("메뉴가 성공적으로 수정되었습니다.");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-3xl rounded-[3rem] shadow-2xl p-12 overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-black text-gray-900">메뉴 정보 수정</h2>
          <button onClick={onClose} className="p-3 bg-gray-100 rounded-full hover:bg-gray-200"><X size={32} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <InputGroup label="메뉴 이름" name="menu_name" defaultValue={menuData.menu_name} required />
              <InputGroup label="가격 (원)" name="price" type="number" defaultValue={menuData.price} required />
              <div className="flex flex-col gap-2">
                <label className="text-xl font-black text-gray-400 uppercase">카테고리</label>
                <select name="category" defaultValue={menuData.category} className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-gray-100 text-2xl font-bold outline-none">
                  <option value="meal">Meal</option>
                  <option value="snack">Snack</option>
                  <option value="drink">Drink</option>
                </select>
              </div>
            </div>

            <div className="space-y-6">
              <label className="text-xl font-black text-gray-400 uppercase">사진 변경 (선택)</label>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative h-[250px] border-4 border-dashed border-gray-100 bg-gray-50 rounded-[2.5rem] flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100"
              >
                <input type="file" ref={fileInputRef} onChange={(e) => setFile(e.target.files?.[0] || null)} className="hidden" accept="image/*" />
                {file ? (
                  <div className="text-center">
                    <FileImage size={64} className="text-blue-500 mx-auto mb-2" />
                    <p className="text-xl font-black break-all px-4">{file.name}</p>
                  </div>
                ) : (
                  <div className="text-center text-gray-400">
                    <img src={menuData.image} className="w-24 h-24 object-cover rounded-xl mx-auto mb-2 opacity-50" alt="current" />
                    <p className="text-xl font-bold">변경하려면 클릭</p>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xl font-black text-gray-400 uppercase">메뉴 설명</label>
            <textarea name="description" rows={3} defaultValue={menuData.description} className="w-full p-6 bg-gray-50 rounded-[2rem] border-2 border-gray-100 text-2xl font-bold outline-none resize-none" required />
          </div>

          <button type="submit" className="w-full py-8 bg-blue-600 text-white rounded-[2.5rem] text-3xl font-black hover:bg-blue-700 transition-all shadow-xl">
            수정 완료
          </button>
        </form>
      </div>
    </div>
  );
}

function InputGroup({ label, ...props }: any) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-xl font-black text-gray-400 uppercase">{label}</label>
      <input {...props} className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-gray-100 text-2xl font-bold outline-none" />
    </div>
  );
}