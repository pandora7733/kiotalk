"use client"

import { Settings } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function Header() {
  const router = useRouter();
  const onClick = () => {
    router.push("/setting");
  }
  return(
    <>
      <div>
        <div className="flex flex-col items-center justify-center py-5 bg-blue-600">
          <h1 className="text-8xl font-bold text-white font-lobster">
            기공
            <button 
              onClick={onClick}
              className="text-gray-300 text-xl"
            ><Settings size={32} color='#D3D3D3' />
            </button>
            키오스크            
          </h1>
        </div>
      </div>
    </>
  )
}