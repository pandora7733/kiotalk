"use server";

import { getDb } from "@/app/db/db";
import { revalidatePath } from "next/cache";
import bcrypt from "bcrypt";
import { decrypt, encrypt } from "@/app/lib/crypto";
import crypto from "node:crypto";

const SALT_ROUNDS = 10;

// 1. API 키 등록 (비밀번호 해싱 포함)
// app/lib/apiActions.ts 내부 createApiKey 함수 수정

export async function createApiKey(formData: FormData) {
  try {
    const db = await getDb();
    const api_name = formData.get("api_name") as string;
    const api_owner = formData.get("api_owner") as string;
    const password = formData.get("password") as string;
    const raw_api_key = formData.get("custom_api_key") as string; 
    
    // 입력받은 키가 너무 짧으면 보안상 위험할 수 있으니 체크 (선택사항)
    if (raw_api_key.length < 8) {
      return { success: false, message: "API 키는 최소 8자 이상이어야 합니다." };
    }

    // 이제 이 키를 양방향 암호화합니다.
    const encryptedKey = encrypt(raw_api_key);
    
    // 비밀번호는 단방향 해싱
    const hashedPassword = await bcrypt.hash(password, 10);

    await db.run(
      "INSERT INTO apikeys (api_name, api_owner, api_key, password) VALUES (?, ?, ?, ?)",
      [api_name, api_owner, encryptedKey, hashedPassword]
    );

    revalidatePath("/setting/api_setting");
    return { success: true };
  } catch (error) {
    console.error(error);
    return { success: false, message: "등록 실패" };
  }
}

// 2. 비밀번호 검증 함수 (수정/삭제 전 실행)
export async function verifyPassword(apiId: number, password: string) {
  const db = await getDb();
  const api = await db.get("SELECT password FROM apikeys WHERE api_id = ?", [apiId]);
  
  if (!api) return false;
  return await bcrypt.compare(password, api.password);
}

// 3. API 키 삭제
export async function deleteApiKey(apiId: number, password: string) {
  const isValid = await verifyPassword(apiId, password);
  if (!isValid) return { success: false, message: "비밀번호가 일치하지 않습니다." };

  const db = await getDb();
  await db.run("DELETE FROM apikeys WHERE api_id = ?", [apiId]);
  revalidatePath("/setting/api_setting");
  return { success: true };
}

// 4. api키 복호화
export async function getDecryptedKey(apiId: number, password: string) {
  const isValid = await verifyPassword(apiId, password);
  if (!isValid) return { success: false, message: "비밀번호 불일치" };

  const db = await getDb();
  const api = await db.get("SELECT api_key FROM apikeys WHERE api_id = ?", [apiId]);
  
  // 복호화하여 원래의 키값을 반환
  const originalKey = decrypt(api.api_key);
  return { success: true, key: originalKey };
}


export async function updateApiKey(formData: FormData) {
  try {
    const db = await getDb();
    const api_id = formData.get("api_id");
    const api_name = formData.get("api_name") as string;
    const api_owner = formData.get("api_owner") as string;

    await db.run(
      "UPDATE apikeys SET api_name = ?, api_owner = ? WHERE api_id = ?",
      [api_name, api_owner, api_id]
    );

    revalidatePath("/setting/api_setting");
    return { success: true };
  } catch (error) {
    return { success: false, message: "수정 실패" };
  }
}