"use client"

import { LayoutDashboard, Utensils, Cpu, ShoppingCart, LogOut, Menu } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const onclick = () => {
    router.push("/menuboard");
  }
  
  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden"> {/* 전체 화면 고정 */}
      {/* 좌측 사이드바 */}
      <aside className="w-80 bg-gray-900 text-white flex flex-col p-8 flex-shrink-0">
        <div className="flex items-center gap-4 mb-16 px-2">
          <div className="w-10 h-10 bg-orange-500 rounded-xl flex items-center justify-center">
            <LayoutDashboard className="text-white" />
          </div>
          <h1 className="text-3xl font-black tracking-tighter">SETTINGS</h1>
        </div>

        <nav className="flex-1 space-y-4">
          <MenuLink href="/setting" icon={<Menu />} label="전체 관리"/>
          <MenuLink href="/setting/order_setting" icon={<ShoppingCart />} label="주문 관리" />
          <MenuLink href="/setting/menu_setting" icon={<Utensils />} label="메뉴 관리" />
          <MenuLink href="/setting/api_setting" icon={<Cpu />} label="AI 설정" />
        </nav>

        <button 
          onClick={onclick}
          className="flex items-center gap-4 text-gray-400 hover:text-white transition-colors mt-auto px-2"
        >
          <LogOut size={24} />
          <span className="font-bold text-xl">메뉴판으로</span>
        </button>
      </aside>

      {/* 우측 메인 컨텐츠 영역 - 내부에서 높이 제어를 위해 flex-col과 overflow-hidden 적용 */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {children}
      </main>
    </div>
  );
}

function MenuLink({ href, icon, label }: { href: string; icon: React.ReactNode; label: string }) {
  return (
    <Link href={href} className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-800 transition-all text-gray-300 hover:text-white font-bold text-xl">
      {icon}
      <span>{label}</span>
    </Link>
  );
}