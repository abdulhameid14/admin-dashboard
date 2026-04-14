import { createReducer, on } from '@ngrx/store';
import { AnalyticsMetric, LineChartData, BarChartData } from '../../core/models';
import * as AnalyticsActions from './analytics.actions';

export interface AnalyticsState {
  metrics: AnalyticsMetric[];
  lineChartData: LineChartData[];
  barChartData: BarChartData[];
  loading: {
    metrics: boolean;
    lineChart: boolean;
    barChart: boolean;
  };
  error: {
    metrics: any;
    lineChart: any;
    barChart: any;
  };
}

export const initialState: AnalyticsState = {
  metrics: [],
  lineChartData: [],
  barChartData: [],
  loading: {
    metrics: false,
    lineChart: false,
    barChart: false,
  },
  error: {
    metrics: null,
    lineChart: null,
    barChart: null,
  },
};

export const analyticsReducer = createReducer(
  initialState,

  // Metrics
  on(AnalyticsActions.loadAnalyticsMetrics, (state) => ({
    ...state,
    loading: { ...state.loading, metrics: true },
    error: { ...state.error, metrics: null },
  })),
  on(AnalyticsActions.loadAnalyticsMetricsSuccess, (state, { metrics }) => ({
    ...state,
    metrics,
    loading: { ...state.loading, metrics: false },
  })),
  on(AnalyticsActions.loadAnalyticsMetricsFailure, (state, { error }) => ({
    ...state,
    loading: { ...state.loading, metrics: false },
    error: { ...state.error, metrics: error },
  })),

  // Line Chart
  on(AnalyticsActions.loadLineChartData, (state) => ({
    ...state,
    loading: { ...state.loading, lineChart: true },
    error: { ...state.error, lineChart: null },
  })),
  on(AnalyticsActions.loadLineChartDataSuccess, (state, { data }) => ({
    ...state,
    lineChartData: data,
    loading: { ...state.loading, lineChart: false },
  })),
  on(AnalyticsActions.loadLineChartDataFailure, (state, { error }) => ({
    ...state,
    loading: { ...state.loading, lineChart: false },
    error: { ...state.error, lineChart: error },
  })),

  // Bar Chart
  on(AnalyticsActions.loadBarChartData, (state) => ({
    ...state,
    loading: { ...state.loading, barChart: true },
    error: { ...state.error, barChart: null },
  })),
  on(AnalyticsActions.loadBarChartDataSuccess, (state, { data }) => ({
    ...state,
    barChartData: data,
    loading: { ...state.loading, barChart: false },
  })),
  on(AnalyticsActions.loadBarChartDataFailure, (state, { error }) => ({
    ...state,
    loading: { ...state.loading, barChart: false },
    error: { ...state.error, barChart: error },
  }))
);
