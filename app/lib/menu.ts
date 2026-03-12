// db에서 menu가지고 오기
import { getDb } from "../db/db";
import { MenuItem } from "../types/type";

/**
 * 모든 메뉴 정보 조회
 */
export async function getAllMenus(): Promise<MenuItem[]> {
  const db = await getDb();
  
  // 1. SQL 실행 (전체 메뉴 조회)
  const rows = await db.all('SELECT * FROM menu ORDER BY menu_id ASC');

  // 2. SQLite의 JSON 문자열(allergies)을 TypeScript 배열로 변환
  return rows.map((row) => ({
    ...row,
    created_at: new Date(row.created_at),
    updated_at: new Date(row.updated_at),
  })) as MenuItem[];
}

// 특정 카테고리의 메뉴만 가져오는 함수
export async function getMenusByCategory(category:string): Promise<MenuItem[]> {
  const db = await getDb();

  const menus = await db.all<MenuItem[]>(
    'SELECT * FROM menu WHERE category = ?', 
    [category]
  );
  
  return menus;
}

/**
 * 특정 메뉴 ID로 정보를 가져오는 함수
 */
export async function getMenuById(id: number): Promise<MenuItem | null> {
  const db = await getDb();
  
  const row = await db.get('SELECT * FROM menu WHERE menu_id = ?', [id]);

  if (!row) return null;

  return {
    ...row,
    created_at: new Date(row.created_at),
    updated_at: new Date(row.updated_at),
  } as MenuItem;
}


export async function getOrders() {
  const db = await getDb();
  const orders = await db.all(`
    SELECT 
      o.order_id, 
      o.total_price, 
      o.order_status, 
      o.created_at,
      p.status as payment_status
    FROM orders o
    LEFT JOIN payments p ON o.order_id = p.order_id
    ORDER BY o.created_at DESC
  `);
  return orders;
}

export async function getMenuList() {
  const db = await getDb();
  const menuList = await db.all("SELECT * FROM menu ORDER BY category ASC");
  return menuList;
}