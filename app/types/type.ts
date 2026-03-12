export interface MenuItem {
  menu_id: number;
  menu_name: string;
  description: string;
  price: number | string;
  category: string;
  image: string;
  created_at: Date;
  updated_at: Date;
}