import { create } from 'zustand';
import { MenuItem } from '../types/type';

// 장바구니에 담긴 아이템 타입 (기존 메뉴 정보 + 수량)
interface CartItem extends MenuItem {
  quantity: number;
}

interface CartState {
  cart: CartItem[];
  addToCart: (item: MenuItem) => void;
  removeFromCart: (menuId: number) => void;
  updateQuantity: (menuId: number, delta: number) => void;
  clearCart: () => void;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: [],

  // 메뉴 담기
  addToCart: (item) => set((state) => {
    const existingItem = state.cart.find((i) => i.menu_id === item.menu_id);
    if (existingItem) {
      // 이미 있다면 수량만 증가
      return {
        cart: state.cart.map((i) =>
          i.menu_id === item.menu_id ? { ...i, quantity: i.quantity + 1 } : i
        ),
      };
    }
    // 새로 추가
    return { cart: [...state.cart, { ...item, quantity: 1 }] };
  }),

  // 삭제
  removeFromCart: (menuId) => set((state) => ({
    cart: state.cart.filter((i) => i.menu_id !== menuId),
  })),

  // 수량 조절 (delta가 1이면 증가, -1이면 감소)
  updateQuantity: (menuId, delta) => set((state) => ({
    cart: state.cart.map((i) => {
      if (i.menu_id === menuId) {
        const newQuantity = i.quantity + delta;
        return { ...i, quantity: newQuantity > 0 ? newQuantity : 1 }; // 최소 1개 유지
      }
      return i;
    }),
  })),

  // 전체 삭제
  clearCart: () => set({ cart: [] }),

  // 총 합계 계산
  getTotalPrice: () => {
    return get().cart.reduce((total, item) => total + Number(item.price) * item.quantity, 0);
  },
}));