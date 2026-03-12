"use client";

import { useState } from "react";
import { Plus, Trash2, Edit, Play } from "lucide-react";
import ApiAuthModal from "./ApiAuthModal";
import AddApiModal from "./AddApiModal";
import EditApiModal from "./EditApiModal";
import ApiKeyShowModal from "./ApiKeyShowModal"; // 새로 만든 모달 추가
import { deleteApiKey, verifyPassword, getDecryptedKey } from "@/app/lib/apiActions";

export default function ApiManagementActions({ mode, api }: any) {
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false); 
  const [isShowOpen, setIsShowOpen] = useState(false); // 키 노출 모달 상태
  const [decryptedKey, setDecryptedKey] = useState(""); // 복호화된 키 저장

  // 등록 모드 (헤더 버튼 전용)
  if (mode === "create") {
    return (
      <>
        <button 
          onClick={() => setIsAddOpen(true)} 
          className="flex items-center gap-3 px-8 py-4 bg-orange-500 text-white rounded-2xl font-black text-xl hover:bg-orange-600 transition-all shadow-lg active:scale-95"
        > 
          <Plus size={24} /> 새 API 키 생성 
        </button>
        <AddApiModal isOpen={isAddOpen} onClose={() => setIsAddOpen(false)} />
      </>
    );
  }

  // 인증 확인 핸들러
  const handleAuthConfirm = async (password: string) => {
    // 1. 공통 비밀번호 검증
    const isValid = await verifyPassword(api.api_id, password);
    
    if (!isValid) {
      alert("비밀번호가 일치하지 않습니다.");
      return;
    }

    setIsAuthOpen(false); // 인증 모달 닫기

    // 2. 인증 성공 후 모드별 동작 분기
    if (mode === "delete") {
      if (confirm("정말로 이 API 키를 삭제하시겠습니까?")) {
        const result = await deleteApiKey(api.api_id, password);
        if (result.success) alert("삭제되었습니다.");
      }
    } 
    else if (mode === "edit") {
      setIsEditOpen(true); // 수정 화면 모달 오픈
    } 
    else if (mode === "use") {
      // 서버 액션을 통해 암호화된 키를 원래 값으로 복호화해서 가져옴
      const result = await getDecryptedKey(api.api_id, password);
      if (result.success && result.key) {
        setDecryptedKey(result.key);
        setIsShowOpen(true); // ✅ 실제 키를 보여주는 모달 오픈
      } else {
        alert("키 정보를 가져오는 데 실패했습니다.");
      }
    }
  };

  const config = {
    use: { icon: <Play size={24} />, text: "사용", color: "text-green-500 hover:bg-green-500" },
    edit: { icon: <Edit size={24} />, text: "수정", color: "text-blue-500 hover:bg-blue-500" },
    delete: { icon: <Trash2 size={24} />, text: "삭제", color: "text-red-500 hover:bg-red-500" },
  }[mode as "use" | "edit" | "delete"];

  return (
    <>
      <button 
        onClick={() => setIsAuthOpen(true)} 
        className={`p-4 bg-white border-2 border-gray-100 rounded-2xl transition-all shadow-sm flex items-center gap-2 font-black text-xl ${config.color} hover:text-white active:scale-95`}
      >
        {config.icon} <span className="hidden lg:inline">{config.text}</span>
      </button>

      {/* 모달 관리 시스템 */}
      <ApiAuthModal 
        isOpen={isAuthOpen} 
        onClose={() => setIsAuthOpen(false)} 
        onConfirm={handleAuthConfirm} 
        title={`${config.text} 인증`} 
      />
      
      <EditApiModal 
        isOpen={isEditOpen} 
        onClose={() => setIsEditOpen(false)} 
        apiData={api} 
      />

      <ApiKeyShowModal 
        isOpen={isShowOpen} 
        onClose={() => setIsShowOpen(false)} 
        apiKey={decryptedKey} 
      />
    </>
  );
}