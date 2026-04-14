import { ActionReducerMap } from '@ngrx/store';
import { analyticsReducer, AnalyticsState } from './analytics/analytics.reducer';
import { ordersReducer, OrdersState } from './orders/orders.reducer';

export interface AppState {
  analytics: AnalyticsState;
  orders: OrdersState;
}

export const reducers: ActionReducerMap<AppState> = {
  analytics: analyticsReducer,
  orders: ordersReducer,
};
