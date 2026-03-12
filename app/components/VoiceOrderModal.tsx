"use client";

import { useState, useRef } from "react";
import { Mic, X, Square } from "lucide-react";
import { useCartStore } from "../store/useCartStore"; // 시후님의 스토어 경로 확인

export default function VoiceOrderModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [isRecording, setIsRecording] = useState(false);
  const [aiStatus, setAiStatus] = useState("버튼을 눌러 주문을 시작하세요");
  
  // Zustand 스토어 기능 가져오기
  const { addToCart } = useCartStore();
  
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const chunksRef = useRef<Blob[]>([]);

  // 1. LLM 분석 및 장바구니 반영 로직
  const processOrder = async (transcribedText: string) => {
    try {
      setAiStatus("주문 내용을 분석하고 있습니다...");
      
      const res = await fetch("/api/ai/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userText: transcribedText }),
      });
      
      const data = await res.json();

      if (data.success && data.items.length > 0) {
        data.items.forEach((item: any) => {
          // 서버에서 받아온 전체 메뉴 리스트에서 해당 이름의 전체 객체를 찾음
          const targetMenu = data.allMenus.find((m: any) => m.menu_name === item.menu_name);
          
          if (targetMenu) {
            // 수량(count)만큼 장바구니에 추가 실행
            for (let i = 0; i < item.count; i++) {
              addToCart(targetMenu);
            }
          }
        });

        setAiStatus(data.ai_message);
        // 성공 시 2.5초 후 자동으로 모달 닫기
        setTimeout(() => {
          onClose();
          setAiStatus("버튼을 눌러 주문을 시작하세요"); // 상태 초기화
        }, 2500);
      } else {
        setAiStatus("말씀하신 메뉴를 찾을 수 없어요. 다시 말씀해 주시겠어요?");
      }
    } catch (err) {
      console.error(err);
      setAiStatus("분석 중 오류가 발생했습니다.");
    }
  };

  // 2. 녹음 시작 로직
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const recorder = new MediaRecorder(stream);
      chunksRef.current = [];

      recorder.ondataavailable = (e) => {
        if (e.data.size > 0) chunksRef.current.push(e.data);
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(chunksRef.current, { type: "audio/webm" });
        const audioFile = new File([audioBlob], "order_voice.webm", { type: "audio/webm" });

        const formData = new FormData();
        formData.append("audio_file", audioFile);

        try {
          setAiStatus("음성을 분석 중입니다...");
          
          // 로컬 Flask 서버를 거치는 API 호출
          const response = await fetch("/api/ai/upload", {
            method: "POST",
            body: formData,
          });

          const result = await response.json();

          if (result.success && result.text) {
            // STT 성공 시 LLM 처리 단계로 이동
            processOrder(result.text);
          } else {
            setAiStatus("음성을 인식하지 못했습니다.");
          }
        } catch (error) {
          setAiStatus("서버 연결에 실패했습니다.");
        }
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
      setAiStatus("듣고 있습니다... 말씀해 주세요.");
    } catch (err) {
      alert("마이크 권한이 필요합니다.");
    }
  };

  // 3. 녹음 중지 로직
  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      mediaRecorderRef.current.stream.getTracks().forEach(t => t.stop());
      setIsRecording(false);
      setAiStatus("녹음을 완료했습니다.");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-md p-8">
      <div className="bg-white w-full max-w-2xl rounded-[4rem] p-12 flex flex-col items-center shadow-2xl relative animate-in zoom-in duration-200">
        <button 
          onClick={onClose} 
          className="absolute top-8 right-8 p-3 bg-gray-100 rounded-full hover:bg-gray-200 transition-all"
        >
          <X size={30} />
        </button>

        <h2 className="text-4xl font-black mb-10 italic text-gray-900 tracking-tight">AI VOICE ORDER</h2>
        
        <button
          onClick={isRecording ? stopRecording : startRecording}
          className={`w-40 h-40 rounded-full flex items-center justify-center transition-all shadow-xl ${
            isRecording ? "bg-red-500 animate-pulse scale-110" : "bg-orange-500 hover:scale-105 active:scale-95"
          }`}
        >
          {isRecording ? (
            <Square size={48} fill="white" className="text-white" />
          ) : (
            <Mic size={60} color="white" />
          )}
        </button>
        
        <p className={`mt-10 text-2xl font-black text-center transition-colors ${
          isRecording ? "text-orange-600" : "text-gray-400"
        }`}>
          {aiStatus}
        </p>
      </div>
    </div>
  );
}