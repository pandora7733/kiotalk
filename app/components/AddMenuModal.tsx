"use client";

import { useState, useRef } from "react";
import { X, Upload, FileImage } from "lucide-react";
import { createMenu } from "@/app/lib/menuActions";

export default function AddMenuModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [file, setFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  // 파일 선택 처리
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  // 드래그 앤 드롭 처리
  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setFile(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    if (file) formData.append("image", file);

    const result = await createMenu(formData);
    if (result.success) {
      alert("새 메뉴가 등록되었습니다.");
      onClose();
      setFile(null);
    } else {
      alert(result.message);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-3xl rounded-[3rem] shadow-2xl p-12 overflow-hidden animate-in fade-in zoom-in duration-200">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-black text-gray-900">새 메뉴 등록</h2>
          <button onClick={onClose} className="p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
            <X size={32} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-6">
              <InputGroup label="메뉴 이름" name="menu_name" placeholder="예: 시그니처 버거" required />
              <InputGroup label="가격 (원)" name="price" type="number" placeholder="예: 12000" required />
              <div className="flex flex-col gap-2">
                <label className="text-xl font-black text-gray-400 uppercase">카테고리</label>
                <select name="category" className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-gray-100 text-2xl font-bold focus:border-orange-500 outline-none transition-all">
                  <option value="meal">Meal</option>
                  <option value="snack">Snack</option>
                  <option value="drink">Drink</option>
                </select>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex flex-col gap-2">
                <label className="text-xl font-black text-gray-400 uppercase">사진 업로드</label>
                <div 
                  onDragOver={onDragOver}
                  onDragLeave={() => setIsDragging(false)}
                  onDrop={onDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`relative h-[250px] border-4 border-dashed rounded-[2.5rem] flex flex-col items-center justify-center transition-all cursor-pointer ${isDragging ? 'border-orange-500 bg-orange-50' : 'border-gray-100 bg-gray-50 hover:bg-gray-100'}`}
                >
                  <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />
                  {file ? (
                    <div className="flex flex-col items-center gap-3">
                      <FileImage size={64} className="text-orange-500" />
                      <p className="text-xl font-black text-gray-900 text-center px-4 break-all">{file.name}</p>
                      <span className="text-lg text-gray-400">파일이 선택되었습니다</span>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-3 text-gray-400">
                      <Upload size={64} />
                      <p className="text-xl font-bold">클릭하거나 드래그하여 업로드</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-xl font-black text-gray-400 uppercase">메뉴 설명</label>
            <textarea name="description" rows={3} placeholder="메뉴에 대한 설명을 간단히 입력해 주세요." className="w-full p-6 bg-gray-50 rounded-[2rem] border-2 border-gray-100 text-2xl font-bold focus:border-orange-500 outline-none transition-all resize-none" required />
          </div>

          <button type="submit" className="w-full py-8 bg-gray-900 text-white rounded-[2.5rem] text-3xl font-black hover:bg-orange-500 transition-all shadow-xl active:scale-[0.98]">
            등록 완료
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
      <input {...props} className="w-full p-5 bg-gray-50 rounded-2xl border-2 border-gray-100 text-2xl font-bold focus:border-orange-500 outline-none transition-all" />
    </div>
  );
}