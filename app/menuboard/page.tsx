import MenuBoardClient from "../components/MenuBoardClient"
import { getAllMenus } from "../lib/menu"

export default async function menuBoard() {
  const data = await getAllMenus(); // 데이터를 가져옵니다.

  return(
    <MenuBoardClient menus={data} />
  )
}