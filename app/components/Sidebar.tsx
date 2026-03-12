"use client"

import Link from "next/link"
import { usePathname } from "next/navigation";
import { useState } from "react";
import { 
  LayoutGrid, 
  Utensils, 
  CupSoda, 
  Candy,
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  return(
    <>
      <aside>
        <div className="text-9xl flex items-center justify-center p-8 border">
          <h1 className="font-lobster text-blue-600">K</h1>
        </div>
        <nav className="text-4xl">
          <NavItem 
            href="/menuboard"
            icon={<LayoutGrid size={40} />}
            label="전체"
            active={pathname === "/menuboard"}
          />
          <NavItem 
            href="/menuboard/meal"
            icon={<Utensils size={40} />}
            label="식사"
            active={pathname === "/menuboard/meal"}
          />
          <NavItem 
            href="/menuboard/snack"
            icon={<Candy size={40} />}
            label="간식"
            active={pathname === "/menuboard/snack"}
          />
          <NavItem 
            href="/menuboard/drink"
            icon={<CupSoda size={40} />}
            label="음료"
            active={pathname === "/menuboard/drink"}
          />
        </nav>
      </aside>
    </>
  )
}

function NavItem({ icon, label, href, active = false }: { icon: any, label: string, href: string, active?: boolean }) {
  return (
    <Link href={href} className={`w-full flex items-center gap-8 px-8 py-5 border transition-all ${
      active ? "bg-white/20 font-bold" : "hover:bg-white/10 opacity-70"
    }`}>
      {icon}
      <span>{label}</span>
    </Link>
  );
}