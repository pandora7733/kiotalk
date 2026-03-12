"use client";

import { useRouter } from "next/navigation";
import { MousePointerClick, Utensils } from "lucide-react";

export default function LandingPage() {
  const router = useRouter();

  const handleStart = () => {
    router.push("/menuboard");
  };

  return (
    <main 
      onClick={handleStart}
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-white cursor-pointer select-none"
    >
      {/* 배경 장식 요소 - 크기 확장 */}
      <div className="absolute top-[-15%] right-[-15%] w-[600px] h-[600px] bg-blue-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-15%] left-[-15%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px]" />

      {/* 메인 콘텐츠 영역 - 간격 대폭 확대 (space-y-16) */}
      <div className="z-10 text-center space-y-16">
        
        {/* 로고 및 아이콘 섹션 */}
        <div className="flex flex-col items-center justify-center space-y-10">
          {/* 브랜드 텍스트 로고 - 8xl로 확장 */}
          <h1 className="text-9xl font-black text-gray-950 tracking-tighter">
            기공<span className="text-blue-600">키오스크</span>
          </h1>
          
          {/* 포크와 나이프 아이콘 - 박스 및 아이콘 크기 확장 */}
          <div className="rounded-full bg-blue-600 p-10 shadow-2xl shadow-blue-300">
            <Utensils className="w-24 h-24 text-white" />
          </div>
        </div>

        {/* 환영 문구 - 6xl로 확장 및 자간 조정 */}
        <div className="space-y-8 pt-6">
          <h2 className="text-7xl font-black text-gray-900 tracking-tight leading-[1.2]">
            반갑습니다! <br />
            스마트 주문을 시작합니다
          </h2>
          <p className="text-3xl text-gray-500 font-semibold italic">
            "신선한 재료로 정성을 다해 준비하겠습니다"
          </p>
        </div>

        {/* 터치 유도 섹션 - 더 강조된 애니메이션과 크기 */}
        <div className="pt-20">
          <div className="inline-flex flex-col items-center space-y-6 animate-bounce">
            <div className="flex items-center justify-center w-24 h-24 rounded-full border-[3px] border-blue-600 text-blue-600">
              <MousePointerClick className="w-12 h-12" />
            </div>
            <span className="text-4xl font-black text-blue-600 uppercase tracking-widest">
              화면을 터치해 주세요
            </span>
          </div>
        </div>
      </div>

      {/* 하단 장식용 바 - 두께 확장 */}
      <div className="absolute bottom-0 w-full h-8 bg-blue-600 shadow-[0_-10px_20px_rgba(37,99,235,0.2)]" />
    </main>
  );
}