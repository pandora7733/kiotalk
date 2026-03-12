import { Key, User, ShieldCheck, Plus, Trash2, Edit, Play } from "lucide-react";
import { getDb } from "@/app/db/db";
import ApiManagementActions from "@/app/components/ApiManagementActions"; // 등록 버튼 및 리스트 행 로직

export default async function ApiSettingPage() {
  const db = await getDb();
  const apiKeys = await db.all("SELECT * FROM apikeys ORDER BY api_id DESC");

  return (
    <div className="h-full flex flex-col bg-gray-50 overflow-hidden font-sans p-12">
      <header className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-5xl font-black text-gray-900 tracking-tighter">API 보안 관리</h1>
          <p className="text-2xl text-gray-400 font-bold mt-2">외부 시스템 연결을 위한 인증 키를 관리합니다.</p>
        </div>
        <ApiManagementActions mode="create" />
      </header>

      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div className="grid grid-cols-1 gap-6">
          {apiKeys.map((api) => (
            <div key={api.api_id} className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm flex justify-between items-center group hover:border-orange-200 transition-all">
              <div className="flex items-center gap-8">
                <div className="w-16 h-16 bg-gray-900 text-white rounded-2xl flex items-center justify-center">
                  <Key size={32} />
                </div>
                <div>
                  <h3 className="text-3xl font-black text-gray-900">{api.api_name}</h3>
                  <div className="flex gap-4 mt-2">
                    <span className="flex items-center gap-2 text-xl text-gray-400 font-bold">
                      <User size={18} /> {api.api_owner}
                    </span>
                    <span className="text-xl text-orange-500 font-black tracking-widest">
                      ••••••••••••••••
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <ApiManagementActions mode="use" api={api} />
                <ApiManagementActions mode="edit" api={api} />
                <ApiManagementActions mode="delete" api={api} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}