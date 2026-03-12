// "use client" 삭제! 서버 컴포넌트로 동작합니다.
import { Utensils, ArrowLeft, Edit2 } from "lucide-react";
import Link from "next/link";
import { getMenuList } from "@/app/lib/menu";
import DeleteMenuButton from "@/app/components/DeleteMenuButton";
import MenuManagementActions from "@/app/components/MenuManagementActions";
import EditMenuButton from "@/app/components/EditMenuButton";

export default async function MenuSettingPage() {
  // 서버에서 직접 DB 데이터를 가져옵니다. (fs 에러 해결)
  const menu = await getMenuList();

  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-hidden font-sans">
      
      {/* 상단 헤더 영역 */}
      <header className="bg-white p-10 border-b border-gray-100 flex justify-between items-center flex-shrink-0">
        <div className="flex items-center gap-6">
          <Link href="/setting" className="p-4 hover:bg-gray-100 rounded-full transition-colors">
            <ArrowLeft size={40} className="text-gray-900" />
          </Link>
          <div>
            <h1 className="text-5xl font-black text-gray-900 tracking-tighter">메뉴 관리 시스템</h1>
            <p className="text-2xl text-gray-400 font-bold mt-1">판매 메뉴 등록 및 가격을 수정합니다.</p>
          </div>
        </div>

        <div className="flex gap-4">
          {/* 클라이언트 컴포넌트로 분리한 등록 버튼 세트 */}
          <MenuManagementActions />
        </div>
      </header>

      {/* 카테고리별 요약 바 */}
      <div className="px-12 py-8 flex gap-6 overflow-x-auto no-scrollbar flex-shrink-0">
        <MenuStatCard label="전체 메뉴" count={menu.length} icon={<Utensils size={24} />} />
        <MenuStatCard label="식사류" count={menu.filter(m => m.category === 'meal').length} color="bg-blue-500" />
        <MenuStatCard label="디저트/스낵" count={menu.filter(m => m.category === 'snack').length} color="bg-yellow-500" />
        <MenuStatCard label="음료" count={menu.filter(m => m.category === 'drink').length} color="bg-green-500" />
      </div>

      {/* 메뉴 리스트 테이블 영역 */}
      <main className="flex-1 px-12 pb-12 min-h-0 flex flex-col">
        <div className="bg-white h-full rounded-[3.5rem] shadow-xl shadow-gray-200/50 border border-gray-100 flex flex-col overflow-hidden">
          
          <div className="flex-1 overflow-y-auto p-10 no-scrollbar">
            <table className="w-full text-left border-separate border-spacing-y-6">
              <thead className="sticky top-0 bg-white z-20">
                <tr className="text-gray-400 text-2xl font-black uppercase tracking-widest">
                  <th className="px-8 py-6 bg-white">이미지</th>
                  <th className="px-8 py-6 bg-white">메뉴 정보</th>
                  <th className="px-8 py-6 bg-white">카테고리</th>
                  <th className="px-8 py-6 bg-white text-right">가격</th>
                  <th className="px-8 py-6 bg-white text-center">관리</th>
                </tr>
              </thead>
              <tbody className="text-3xl font-bold">
                {menu.map((item) => (
                  <tr key={item.menu_id} className="group hover:bg-gray-50/80 transition-all">
                    <td className="px-8 py-6 bg-gray-50 rounded-l-[2rem] group-hover:bg-white border-y border-l border-transparent group-hover:border-gray-100 w-40">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-gray-200 border border-gray-100">
                        <img 
                          src={`/menu/${item.image}` || "/api/placeholder/100/100"} 
                          alt={item.menu_name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    </td>
                    <td className="px-8 py-6 border-y border-transparent group-hover:border-gray-100 group-hover:bg-white">
                      <div className="flex flex-col">
                        <span className="text-gray-900 font-black">{item.menu_name}</span>
                        <span className="text-xl text-gray-400 font-bold mt-1 line-clamp-1">{item.description}</span>
                      </div>
                    </td>
                    <td className="px-8 py-6 border-y border-transparent group-hover:border-gray-100 group-hover:bg-white">
                      <span className="px-5 py-2 bg-gray-100 text-gray-500 rounded-xl text-xl font-black uppercase tracking-wider">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-8 py-6 border-y border-transparent group-hover:border-gray-100 group-hover:bg-white text-right font-black text-orange-600">
                      {item.price.toLocaleString()}원
                    </td>
                    <td className="px-8 py-6 bg-gray-50 rounded-r-[2rem] group-hover:bg-white border-y border-r border-transparent group-hover:border-gray-100 text-center">
                      <div className="flex justify-center gap-3">
                        {/* 수정 버튼 (추후 클라이언트 컴포넌트로 기능을 분리할 예정) */}
                        <EditMenuButton item={item} />
                        <DeleteMenuButton menuId={item.menu_id} menuName={item.menu_name} />
                      </div>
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

function MenuStatCard({ label, count, color = "bg-gray-900", icon }: { label: string; count: number; color?: string; icon?: React.ReactNode }) {
  return (
    <div className="bg-white min-w-[280px] p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex items-center justify-between group hover:border-orange-200 transition-all">
      <div>
        <p className="text-lg font-black text-gray-400 uppercase mb-1">{label}</p>
        <p className="text-5xl font-black text-gray-900">{count}</p>
      </div>
      <div className={`w-14 h-14 ${color} rounded-2xl flex items-center justify-center text-white shadow-lg`}>
        {icon || <span className="text-2xl font-black">{label[0]}</span>}
      </div>
    </div>
  );
}