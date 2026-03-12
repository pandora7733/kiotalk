import { NextRequest, NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { getDb } from "@/app/db/db";

// 환경 변수에서 API 키 로드
const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERAI_AI_KEY || "");

export async function POST(req: NextRequest) {
  try {
    const { userText } = await req.json();
    
    // 1. DB 연결 및 메뉴 정보 추출 (시후님의 getDb 사용)
    const db = await getDb();
    const menus = await db.all("SELECT menu_id, menu_name, price, category, image, description FROM menu");

    // 2. Gemini 모델 설정 (현재 가장 안정적인 1.5-flash 사용 권장)
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

    const systemPrompt = `
      너는 베테랑 키오스크 점원이야. 아래 [메뉴 리스트]에 있는 정보만 사용하여 사용자의 주문을 분석해줘.
      
      [메뉴 리스트]
      ${JSON.stringify(menus)}

      [규칙]
      1. 사용자가 메뉴를 주문하거나 추가해달라고 하면 "ADD" 액션을 수행해.
      2. 반드시 리스트에 존재하는 'menu_name'과 정확히 일치하는 이름을 출력해.
      3. 결과는 오직 JSON 형식으로만 응답하며, 다른 설명은 절대 하지 마.
      
      [응답 형식]
      {
        "action": "ADD",
        "items": [{ "menu_name": "정확한 메뉴 이름", "count": 수량 }],
        "ai_message": "사용자에게 할 친절하고 짧은 응답 메시지"
      }
    `;

    const result = await model.generateContent(`${systemPrompt}\n\n사용자 입력: "${userText}"`);
    const responseText = result.response.text().replace(/```json|```/g, "").trim();
    const orderData = JSON.parse(responseText);

    // 3. 존재하지 않는 메뉴 이름 필터링 (안전장치)
    const validatedItems = orderData.items.filter((item: any) => 
      menus.some(m => m.menu_name === item.menu_name)
    );

    // --- [ ⭐ 핵심 추가: Flask 서버로 TTS 재생 요청 ] ---
    if (orderData.ai_message) {
      try {
        // 백그라운드에서 Flask 서버에 소리 재생 요청을 보냅니다.
        // 주소와 포트(5001)가 Flask 서버 설정과 일치하는지 확인하세요.
        await fetch("http://localhost:5001/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: orderData.ai_message }),
        });
        console.log("Flask TTS 요청 성공:", orderData.ai_message);
      } catch (ttsError) {
        // TTS 서버가 꺼져 있어도 주문 처리는 계속되어야 하므로 에러 로그만 남깁니다.
        console.error("Flask TTS 서버 연결 실패:", ttsError);
      }
    }
    // -----------------------------------------------

    return NextResponse.json({
      success: true,
      items: validatedItems,
      ai_message: orderData.ai_message,
      allMenus: menus // 프론트엔드 장바구니 업데이트용
    });

  } catch (error) {
    console.error("LLM 처리 에러:", error);
    return NextResponse.json({ 
      success: false, 
      message: "죄송합니다. 주문을 분석하는 중에 오류가 발생했어요." 
    }, { status: 500 });
  }
}