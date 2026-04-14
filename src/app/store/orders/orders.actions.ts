import { createAction, props } from '@ngrx/store';
import { Order, OrderPage } from '../../core/models';

export const loadOrders = createAction(
  '[Orders] Load Orders',
  props<{ page?: number; pageSize?: number }>()
);
export const loadOrdersSuccess = createAction(
  '[Orders] Load Orders Success',
  props<{ orders: OrderPage }>()
);
export const loadOrdersFailure = createAction(
  '[Orders] Load Orders Failure',
  props<{ error: any }>()
);

export const loadOrderById = createAction(
  '[Orders] Load Order By Id',
  props<{ id: string }>()
);
export const loadOrderByIdSuccess = createAction(
  '[Orders] Load Order By Id Success',
  props<{ order: Order | undefined }>()
);
export const loadOrderByIdFailure = createAction(
  '[Orders] Load Order By Id Failure',
  props<{ error: any }>()
);

export const addOrder = createAction(
  '[Orders] Add Order',
  props<{ order: Order }>()
);
export const addOrderSuccess = createAction(
  '[Orders] Add Order Success',
  props<{ order: Order }>()
);
export const addOrderFailure = createAction(
  '[Orders] Add Order Failure',
  props<{ error: any }>()
);

export const updateOrder = createAction(
  '[Orders] Update Order',
  props<{ order: Order }>()
);
export const updateOrderSuccess = createAction(
  '[Orders] Update Order Success',
  props<{ order: Order }>()
);
export const updateOrderFailure = createAction(
  '[Orders] Update Order Failure',
  props<{ error: any }>()
);

export const deleteOrder = createAction(
  '[Orders] Delete Order',
  props<{ id: string }>()
);
export const deleteOrderSuccess = createAction(
  '[Orders] Delete Order Success',
  props<{ id: string }>()
);
export const deleteOrderFailure = createAction(
  '[Orders] Delete Order Failure',
  props<{ error: any }>()
);
