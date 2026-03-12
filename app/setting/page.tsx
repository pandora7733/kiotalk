import { ShoppingCart, Utensils, Cpu, ChevronRight } from "lucide-react";
import Link from "next/link";
import { getOrders } from "../lib/menu";
import { getMenuList } from "../lib/menu";

export default async function AdminDashboard() {
  const orders = await getOrders();
  const menu = await getMenuList();

  return (
    <div className="h-full flex flex-col gap-6 font-sans overflow-hidden m-9">
      
      {/* 1. 주문 관리 섹션 (40%) */}
      <section className="flex-[4] min-h-0 bg-white rounded-[3rem] shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        <div className="p-8 flex justify-between items-center border-b border-gray-50 bg-gray-50/50 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-blue-600 rounded-2xl">
              <ShoppingCart size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-gray-900">최근 주문 현황</h2>
              <p className="text-lg text-gray-500 font-bold">실시간 접수된 주문 리스트입니다.</p>
            </div>
          </div>
          <Link href="/setting/order_setting" className="flex items-center gap-2 text-blue-600 font-black text-xl hover:underline">
            전체보기 <ChevronRight size={24} />
          </Link>
        </div>
        
        {/* 스크롤 영역 */}
        <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
          <table className="w-full text-left border-separate border-spacing-y-4">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="text-gray-400 text-xl font-bold uppercase tracking-wider">
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">금액</th>
                <th className="px-6 py-4">상태</th>
                <th className="px-6 py-4">시간</th>
              </tr>
            </thead>
            <tbody className="text-2xl font-bold">
              {orders.map((order) => (
                <tr key={order.order_id} className="bg-gray-50 hover:bg-gray-100 transition-colors">
                  <td className="px-6 py-6 rounded-l-3xl">#{order.order_id}</td>
                  <td className="px-6 py-6">{order.total_price.toLocaleString()}원</td>
                  <td className="px-6 py-6 text-orange-600 uppercase">{order.order_status}</td>
                  <td className="px-6 py-6 rounded-r-3xl text-gray-400 text-xl">{order.created_at}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 2. 메뉴 관리 섹션 (40%) - 스크롤 가능하도록 수정됨 */}
      <section className="flex-[4] min-h-0 bg-white rounded-[3rem] shadow-sm border border-gray-100 flex flex-col overflow-hidden">
        <div className="p-8 flex justify-between items-center border-b border-gray-50 bg-gray-50/50 flex-shrink-0">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-orange-100 text-orange-600 rounded-2xl">
              <Utensils size={28} />
            </div>
            <div>
              <h2 className="text-3xl font-black text-gray-900">메뉴 목록 요약</h2>
              <p className="text-lg text-gray-500 font-bold">현재 등록된 전체 메뉴 정보입니다.</p>
            </div>
          </div>
          <Link href="/setting/menu_setting" className="flex items-center gap-2 text-orange-600 font-black text-xl hover:underline">
            메뉴 관리 <ChevronRight size={24} />
          </Link>
        </div>

        {/* 스크롤 영역 */}
        <div className="flex-1 p-8 overflow-y-auto no-scrollbar">
          <table className="w-full text-left border-separate border-spacing-y-4">
            <thead className="sticky top-0 bg-white z-10">
              <tr className="text-gray-400 text-xl font-bold uppercase tracking-wider">
                <th className="px-6 py-4">메뉴명</th>
                <th className="px-6 py-4">카테고리</th>
                <th className="px-6 py-4 text-right">가격</th>
              </tr>
            </thead>
            <tbody className="text-2xl font-bold">
              {menu.map((item) => (
                <tr key={item.menu_id} className="bg-gray-50 hover:bg-gray-100 transition-colors">
                  <td className="px-6 py-6 rounded-l-3xl">{item.menu_name}</td>
                  <td className="px-6 py-6">
                    <span className="px-4 py-1 bg-white rounded-xl text-gray-500 text-lg border border-gray-200 uppercase">
                      {item.category}
                    </span>
                  </td>
                  <td className="px-6 py-6 text-orange-600 text-right rounded-r-3xl">
                    {item.price.toLocaleString()}원
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. API 설정 섹션 (20%) */}
      <section className="flex-[2] min-h-0 bg-gray-900 rounded-[3rem] shadow-xl p-8 flex items-center justify-between group overflow-hidden relative flex-shrink-0">
        <Cpu className="absolute right-[-20px] bottom-[-20px] text-gray-800 size-48 -rotate-12 group-hover:rotate-0 transition-transform duration-700" />
        
        <div className="relative z-10 flex items-center gap-8">
          <div className="p-5 bg-gray-800 text-blue-400 rounded-[2rem] shadow-inner">
            <Cpu size={40} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-white">AI / API 연동 설정</h2>
            <div className="flex items-center gap-3 mt-2">
              <span className="inline-block w-3 h-3 bg-green-500 rounded-full animate-pulse"></span>
              <p className="text-xl text-gray-400 font-bold tracking-tight">OpenAI GPT-4o 연결됨</p>
            </div>
          </div>
        </div>

        <Link 
          href="/setting/api_setting" 
          className="relative z-10 px-10 py-5 bg-white text-gray-900 rounded-[2rem] font-black text-2xl hover:bg-blue-400 hover:text-white transition-all active:scale-95 shadow-lg"
        >
          설정 변경
        </Link>
      </section>
    </div>
  );
}