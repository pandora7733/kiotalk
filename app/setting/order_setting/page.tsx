import { ShoppingCart, ArrowLeft, RefreshCcw } from "lucide-react";
import Link from "next/link";
import { getOrders } from "@/app/lib/menu";

export default async function OrderSettingPage() {
  const orders = await getOrders();

  return (
    // 전체 화면 고정 및 스크롤 방지
    <div className="h-screen bg-gray-50 flex flex-col font-sans overflow-hidden">
      
      {/* 상단 헤더 영역 (높이 고정) */}
      <header className="bg-white p-10 border-b border-gray-100 flex justify-between items-center flex-shrink-0">
        <div className="flex items-center gap-6">
          <Link href="/setting" className="p-4 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft size={40} className="text-gray-900" />
          </Link>
          <div>
            <h1 className="text-5xl font-black text-gray-900 tracking-tighter">주문 관리 시스템</h1>
            <p className="text-2xl text-gray-400 font-bold mt-1">실시간 주문 현황 및 이력을 관리합니다.</p>
          </div>
        </div>

        <div className="flex gap-4">
          <button className="flex items-center gap-3 px-8 py-4 bg-gray-100 text-gray-600 rounded-2xl font-black text-xl hover:bg-gray-200 transition-all">
            <RefreshCcw size={24} />
            새로고침
          </button>
        </div>
      </header>

      {/* 필터 및 통계 바 (높이 고정) */}
      <div className="px-12 py-8 flex gap-6 overflow-x-auto no-scrollbar flex-shrink-0">
        <StatCard label="오늘 총 주문" value={orders.length} color="blue" />
        <StatCard label="결제 완료" value={orders.filter(o => o.order_status === 'paid').length} color="orange" />
        <StatCard label="준비 중" value={orders.filter(o => o.order_status === 'preparing').length} color="green" />
      </div>

      {/* 주문 리스트 테이블 영역 (남은 공간 모두 차지 및 내부 스크롤) */}
      <main className="flex-1 px-12 pb-12 min-h-0"> 
        {/* min-h-0은 flex 자식 요소가 넘칠 때 크기를 줄여주는 핵심 속성입니다. */}
        <div className="bg-white h-full rounded-[3.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col overflow-hidden">
          
          {/* 실제 스크롤이 발생하는 내부 박스 */}
          <div className="flex-1 overflow-y-auto p-10 no-scrollbar">
            <table className="w-full text-left border-separate border-spacing-y-6">
              <thead className="sticky top-0 bg-white z-20">
                <tr className="text-gray-400 text-2xl font-black uppercase tracking-widest">
                  <th className="px-8 pb-6 bg-white">주문 번호</th>
                  <th className="px-8 pb-6 bg-white">결제 금액</th>
                  <th className="px-8 pb-6 bg-white">진행 상태</th>
                  <th className="px-8 pb-6 bg-white">주문 일시</th>
                  <th className="px-8 pb-6 bg-white text-center">관리</th>
                </tr>
                {/* 헤더 아래 구분선 효과 */}
                <tr>
                  <th colSpan={5} className="p-0 border-b-2 border-gray-50"></th>
                </tr>
              </thead>
              <tbody className="text-3xl font-bold">
                {orders.map((order) => (
                  <tr key={order.order_id} className="group hover:bg-gray-50/80 transition-all">
                    <td className="px-8 py-10 bg-gray-50 rounded-l-[2rem] group-hover:bg-white border-y border-l border-transparent group-hover:border-gray-100">
                      <span className="text-gray-400 font-black mr-2">#</span>
                      {order.order_id}
                    </td>
                    <td className="px-8 py-10 border-y border-transparent group-hover:border-gray-100 group-hover:bg-white font-black text-gray-900">
                      {order.total_price.toLocaleString()}원
                    </td>
                    <td className="px-8 py-10 border-y border-transparent group-hover:border-gray-100 group-hover:bg-white">
                      <StatusBadge status={order.order_status} />
                    </td>
                    <td className="px-8 py-10 border-y border-transparent group-hover:border-gray-100 group-hover:bg-white text-gray-400 text-2xl">
                      {new Date(order.created_at).toLocaleString('ko-KR', { hour12: false })}
                    </td>
                    <td className="px-8 py-10 bg-gray-50 rounded-r-[2rem] group-hover:bg-white border-y border-r border-transparent group-hover:border-gray-100 text-center">
                      <button className="px-6 py-3 bg-white border-2 border-gray-200 rounded-xl text-xl font-black text-gray-600 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all">
                        상세보기
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}


// 상태별 뱃지 컴포넌트
function StatusBadge({ status }: { status: string }) {
  const styles: { [key: string]: string } = {
    paid: "bg-orange-100 text-orange-600",
    preparing: "bg-blue-100 text-blue-600",
    completed: "bg-green-100 text-green-600",
    canceled: "bg-red-100 text-red-600",
  };

  return (
    <span className={`px-6 py-2 rounded-2xl text-xl font-black uppercase tracking-tight ${styles[status] || "bg-gray-100 text-gray-400"}`}>
      {status}
    </span>
  );
}

// 상단 통계 카드 컴포넌트
function StatCard({ label, value, color }: { label: string; value: number; color: 'blue' | 'orange' | 'green' }) {
  const colors = {
    blue: "bg-blue-600",
    orange: "bg-orange-500",
    green: "bg-green-600",
  };

  return (
    <div className="bg-white min-w-[300px] p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center justify-between">
      <div>
        <p className="text-xl font-black text-gray-400 uppercase mb-1">{label}</p>
        <p className="text-5xl font-black text-gray-900">{value}</p>
      </div>
      <div className={`w-4 h-16 ${colors[color]} rounded-full`}></div>
    </div>
  );
}