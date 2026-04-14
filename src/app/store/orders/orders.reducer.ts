import { createReducer, on } from '@ngrx/store';
import { Order, OrderPage } from '../../core/models';
import * as OrdersActions from './orders.actions';

export interface OrdersState {
  orders: Order[];
  currentOrder: Order | null;
  pageData: OrderPage | null;
  loading: {
    list: boolean;
    detail: boolean;
    create: boolean;
    update: boolean;
    delete: boolean;
  };
  error: {
    list: any;
    detail: any;
    create: any;
    update: any;
    delete: any;
  };
}

export const initialState: OrdersState = {
  orders: [],
  currentOrder: null,
  pageData: null,
  loading: {
    list: false,
    detail: false,
    create: false,
    update: false,
    delete: false,
  },
  error: {
    list: null,
    detail: null,
    create: null,
    update: null,
    delete: null,
  },
};

export const ordersReducer = createReducer(
  initialState,

  // Load Orders
  on(OrdersActions.loadOrders, (state) => ({
    ...state,
    loading: { ...state.loading, list: true },
    error: { ...state.error, list: null },
  })),
  on(OrdersActions.loadOrdersSuccess, (state, { orders }) => ({
    ...state,
    orders: orders.items,
    pageData: orders,
    loading: { ...state.loading, list: false },
  })),
  on(OrdersActions.loadOrdersFailure, (state, { error }) => ({
    ...state,
    loading: { ...state.loading, list: false },
    error: { ...state.error, list: error },
  })),

  // Load Order By Id
  on(OrdersActions.loadOrderById, (state) => ({
    ...state,
    loading: { ...state.loading, detail: true },
    error: { ...state.error, detail: null },
  })),
  on(OrdersActions.loadOrderByIdSuccess, (state, { order }) => ({
    ...state,
    currentOrder: order || null,
    loading: { ...state.loading, detail: false },
  })),
  on(OrdersActions.loadOrderByIdFailure, (state, { error }) => ({
    ...state,
    loading: { ...state.loading, detail: false },
    error: { ...state.error, detail: error },
  })),

  // Add Order
  on(OrdersActions.addOrder, (state) => ({
    ...state,
    loading: { ...state.loading, create: true },
    error: { ...state.error, create: null },
  })),
  on(OrdersActions.addOrderSuccess, (state, { order }) => ({
    ...state,
    orders: [order, ...state.orders],
    loading: { ...state.loading, create: false },
  })),
  on(OrdersActions.addOrderFailure, (state, { error }) => ({
    ...state,
    loading: { ...state.loading, create: false },
    error: { ...state.error, create: error },
  })),

  // Update Order
  on(OrdersActions.updateOrder, (state) => ({
    ...state,
    loading: { ...state.loading, update: true },
    error: { ...state.error, update: null },
  })),
  on(OrdersActions.updateOrderSuccess, (state, { order }) => ({
    ...state,
    orders: state.orders.map((o) => (o.id === order.id ? order : o)),
    currentOrder: order,
    loading: { ...state.loading, update: false },
  })),
  on(OrdersActions.updateOrderFailure, (state, { error }) => ({
    ...state,
    loading: { ...state.loading, update: false },
    error: { ...state.error, update: error },
  })),

  // Delete Order
  on(OrdersActions.deleteOrder, (state) => ({
    ...state,
    loading: { ...state.loading, delete: true },
    error: { ...state.error, delete: null },
  })),
  on(OrdersActions.deleteOrderSuccess, (state, { id }) => ({
    ...state,
    orders: state.orders.filter((o) => o.id !== id),
    loading: { ...state.loading, delete: false },
  })),
  on(OrdersActions.deleteOrderFailure, (state, { error }) => ({
    ...state,
    loading: { ...state.loading, delete: false },
    error: { ...state.error, delete: error },
  }))
);
