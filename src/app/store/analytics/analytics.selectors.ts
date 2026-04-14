import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AnalyticsState } from './analytics.reducer';

export const selectAnalyticsState = createFeatureSelector<AnalyticsState>('analytics');

export const selectMetrics = createSelector(
  selectAnalyticsState,
  (state) => state.metrics
);

export const selectMetricsLoading = createSelector(
  selectAnalyticsState,
  (state) => state.loading.metrics
);

export const selectMetricsError = createSelector(
  selectAnalyticsState,
  (state) => state.error.metrics
);

export const selectLineChartData = createSelector(
  selectAnalyticsState,
  (state) => state.lineChartData
);

export const selectLineChartLoading = createSelector(
  selectAnalyticsState,
  (state) => state.loading.lineChart
);

export const selectLineChartError = createSelector(
  selectAnalyticsState,
  (state) => state.error.lineChart
);

export const selectBarChartData = createSelector(
  selectAnalyticsState,
  (state) => state.barChartData
);

export const selectBarChartLoading = createSelector(
  selectAnalyticsState,
  (state) => state.loading.barChart
);

export const selectBarChartError = createSelector(
  selectAnalyticsState,
  (state) => state.error.barChart
);
