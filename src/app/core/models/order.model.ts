export interface Order {
  id: string;
  itemName: string;
  quantity: number;
  date: string;
  price: number;
  status: 'pending' | 'completed' | 'cancelled';
  customer?: string;
}

export interface OrderPage {
  items: Order[];
  total: number;
  pageSize: number;
  currentPage: number;
}
