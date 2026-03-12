"use server";

import { getDb } from "@/app/db/db";
import { revalidatePath } from "next/cache";

export async function deleteMenu(menuId: number) {
  try {
    const db = await getDb();
    
    // 1. 해당 메뉴 삭제 실행
    await db.run("DELETE FROM menu WHERE menu_id = ?", [menuId]);
    
    // 2. 캐시를 갱신하여 화면에 즉시 반영되도록 함
    revalidatePath("/setting/menu_setting");
    
    return { success: true };
  } catch (error) {
    console.error("삭제 실패:", error);
    return { success: false, message: "메뉴 삭제 중 오류가 발생했습니다." };
  }
}