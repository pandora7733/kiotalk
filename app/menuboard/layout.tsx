import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import Cart from "../components/Cart";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    // 전체 화면 스크롤 방지 및 16:9 비율 유지
    <div className="flex flex-col h-screen w-screen overflow-hidden bg-gray-50">
      
      {/* 1. 상단 헤더 (고정 높이) */}
      <div className="flex-none z-30">
        <Header />
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* 2. 사이드바 (좌측 고정) */}
        <div className="flex-none z-20 shadow-lg">
          <Sidebar />
        </div>

        {/* 3. 우측 메인 콘텐츠 + 장바구니 영역 */}
        <div className="flex flex-col flex-1 overflow-hidden relative">
          
          {/* 본문 영역: flex-1로 남은 공간을 차지하며, 장바구니 높이를 제외한 만큼만 스크롤 */}
          <main className="flex-1 overflow-y-auto p-10 custom-scrollbar bg-gray-50">
            <div className="max-w-[1600px] mx-auto">
              {children}
            </div>
          </main>

          {/* 4. 하단 대형 장바구니 섹션 (높이 400px로 확장) */}
          {/* border-t-4와 강력한 그림자로 구분을 확실히 함 */}
          <section className="flex-none h-[450px] bg-white border-t-4 border-gray-100 shadow-[0_-20px_50px_rgba(0,0,0,0.1)] z-10">
            <Cart />
          </section>
        </div>
      </div>
    </div>
  );
}