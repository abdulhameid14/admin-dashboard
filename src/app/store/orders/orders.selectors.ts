import { createFeatureSelector, createSelector } from '@ngrx/store';
import { OrdersState } from './orders.reducer';

export const selectOrdersState = createFeatureSelector<OrdersState>('orders');

export const selectOrders = createSelector(
  selectOrdersState,
  (state) => state.orders
);

export const selectOrdersPageData = createSelector(
  selectOrdersState,
  (state) => state.pageData
);

export const selectCurrentOrder = createSelector(
  selectOrdersState,
  (state) => state.currentOrder
);

export const selectOrdersLoading = createSelector(
  selectOrdersState,
  (state) => state.loading
);

export const selectOrdersError = createSelector(
  selectOrdersState,
  (state) => state.error
);

// Specific loading states
export const selectOrdersListLoading = createSelector(
  selectOrdersLoading,
  (loading) => loading.list
);

export const selectOrderDetailLoading = createSelector(
  selectOrdersLoading,
  (loading) => loading.detail
);

export const selectOrderCreateLoading = createSelector(
  selectOrdersLoading,
  (loading) => loading.create
);

export const selectOrderUpdateLoading = createSelector(
  selectOrdersLoading,
  (loading) => loading.update
);

export const selectOrderDeleteLoading = createSelector(
  selectOrdersLoading,
  (loading) => loading.delete
);
