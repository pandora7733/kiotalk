"use server";

import { getDb } from "@/app/db/db";
import { revalidatePath } from "next/cache";
import fs from "fs/promises";
import path from "path";

export async function createMenu(formData: FormData) {
  try {
    const db = await getDb();
    
    const menu_name = formData.get("menu_name") as string;
    const description = formData.get("description") as string;
    const price = Number(formData.get("price"));
    const category = formData.get("category") as string;
    const imageFile = formData.get("image") as File;

    let imagePath = "/menu/default.jpg"; // 기본 이미지

    // 이미지 파일 처리
    if (imageFile && imageFile.size > 0) {
      const fileName = `${Date.now()}_${imageFile.name}`;
      const buffer = Buffer.from(await imageFile.arrayBuffer());
      const uploadPath = path.join(process.cwd(), "public/menu", fileName);

      // public/menu 폴더가 없으면 생성
      await fs.mkdir(path.join(process.cwd(), "public/menu"), { recursive: true });
      // 파일 저장
      await fs.writeFile(uploadPath, buffer);
      imagePath = fileName;
    }

    // DB Insert
    await db.run(
      "INSERT INTO menu (menu_name, description, price, category, image) VALUES (?, ?, ?, ?, ?)",
      [menu_name, description, price, category, imagePath]
    );

    revalidatePath("/setting/menu_setting");
    return { success: true };
  } catch (error) {
    console.error("등록 실패:", error);
    return { success: false, message: "메뉴 등록 중 오류가 발생했습니다." };
  }
}

export async function updateMenu(formData: FormData) {
  try {
    const db = await getDb();
    
    const menu_id = formData.get("menu_id");
    const menu_name = formData.get("menu_name") as string;
    const description = formData.get("description") as string;
    const price = Number(formData.get("price"));
    const category = formData.get("category") as string;
    const imageFile = formData.get("image") as File;
    const existingImage = formData.get("existing_image") as string;

    let imagePath = existingImage; // 기본적으로 기존 이미지 사용

    // 새로운 이미지 파일이 업로드된 경우에만 교체
    if (imageFile && imageFile.size > 0) {
      const fileName = `${Date.now()}_${imageFile.name}`;
      const buffer = Buffer.from(await imageFile.arrayBuffer());
      const uploadPath = path.join(process.cwd(), "public/menu", fileName);
      
      await fs.writeFile(uploadPath, buffer);
      imagePath = `/menu/${fileName}`;
    }

    await db.run(
      "UPDATE menu SET menu_name = ?, description = ?, price = ?, category = ?, image = ? WHERE menu_id = ?",
      [menu_name, description, price, category, imagePath, menu_id]
    );

    revalidatePath("/setting/menu_setting");
    return { success: true };
  } catch (error) {
    console.error("수정 실패:", error);
    return { success: false, message: "수정 중 오류가 발생했습니다." };
  }
}