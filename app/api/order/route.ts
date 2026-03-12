import { NextResponse } from "next/server";
import { getDb } from "@/app/db/db";

export async function POST(req: Request) {
  const db = await getDb();

  try {
    const body = await req.json();
    const { total_price, cart } = body;

    // 1. 트랜잭션 시작
    await db.exec('BEGIN TRANSACTION');

    // 2. orders 테이블에 주문 생성
    const orderResult = await db.run(
      `INSERT INTO orders (total_price, order_status)
       VALUES (?, 'paid')`,
      [total_price]
    );

    const orderId = orderResult.lastID;

    // 3. orderItems 테이블에 상세 내역 삽입
    const itemStmt = await db.prepare(
      `INSERT INTO orderItems (order_id, menu_id, quantity)
       VALUES (?, ?, ?)`
    );

    for (const item of cart) {
      await itemStmt.run(orderId, item.menu_id, item.quantity);
    }
    await itemStmt.finalize();

    // 4. ★ payments 테이블에 결제 기록 추가 (이 부분이 누락되었습니다) ★
    // ERD 기준: order_id, amount, status ('success')
    await db.run(
      `INSERT INTO payments (order_id, amount, status)
       VALUES (?, ?, 'success')`,
      [orderId, total_price]
    );

    // 5. 모든 작업 성공 시 커밋
    await db.exec('COMMIT');

    return NextResponse.json({
      success: true,
      orderId: orderId,
      message: "주문 및 결제 정보가 저장되었습니다."
    }, { status: 201 });

  } catch (error) {
    await db.exec('ROLLBACK');
    console.error("주문/결제 저장 중 DB 에러:", error);
    
    return NextResponse.json({
      success: false,
      message: "데이터베이스 처리 중 오류가 발생했습니다."
    }, { status: 500 });
  }
}