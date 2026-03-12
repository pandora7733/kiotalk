import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("audio_file") as File;

    if (!file) {
      return NextResponse.json({ success: false }, { status: 400 });
    }

    // 로컬 Flask 서버로 다시 전달하기 위한 FormData 생성
    const flaskFormData = new FormData();
    flaskFormData.append("audio_file", file);

    // 5001번 포트의 Flask 서버로 전송
    const flaskResponse = await fetch("http://localhost:5001/transcribe", {
      method: "POST",
      body: flaskFormData,
    });

    const data = await flaskResponse.json();

    return NextResponse.json({ 
      success: true, 
      text: data.text 
    });

  } catch (error) {
    console.error("로컬 Whisper 서버 통신 에러:", error);
    return NextResponse.json({ success: false, message: "로컬 AI 응답 없음" }, { status: 500 });
  }
}