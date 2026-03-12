// app/components/MealClient.tsx (서버 컴포넌트 유지)
import { getMenusByCategory } from "../lib/menu";
import MenuBoardClient from "./MenuBoardClient"; // 이미 모달이 구현된 컴포넌트

export default async function SnackClient({ category }: { category: string }) {
  // DB에서 해당 카테고리 메뉴만 가져옵니다.
  const menus = await getMenusByCategory(category);

  // 이미 모달 로직이 완성된 MenuBoardClient를 재사용합니다.
  // 제목(category)만 props로 추가 전달할 수 있도록 MenuBoardClient를 살짝 수정하면 더 좋습니다.
  return (
    <MenuBoardClient menus={menus} categoryTitle={`${category}`} />
  );
}