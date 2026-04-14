import { createAction, props } from '@ngrx/store';
import { AnalyticsMetric, LineChartData, BarChartData } from '../../core/models';

export const loadAnalyticsMetrics = createAction('[Analytics] Load Metrics');
export const loadAnalyticsMetricsSuccess = createAction(
  '[Analytics] Load Metrics Success',
  props<{ metrics: AnalyticsMetric[] }>()
);
export const loadAnalyticsMetricsFailure = createAction(
  '[Analytics] Load Metrics Failure',
  props<{ error: any }>()
);

export const loadLineChartData = createAction('[Analytics] Load Line Chart Data');
export const loadLineChartDataSuccess = createAction(
  '[Analytics] Load Line Chart Data Success',
  props<{ data: LineChartData[] }>()
);
export const loadLineChartDataFailure = createAction(
  '[Analytics] Load Line Chart Data Failure',
  props<{ error: any }>()
);

export const loadBarChartData = createAction('[Analytics] Load Bar Chart Data');
export const loadBarChartDataSuccess = createAction(
  '[Analytics] Load Bar Chart Data Success',
  props<{ data: BarChartData[] }>()
);
export const loadBarChartDataFailure = createAction(
  '[Analytics] Load Bar Chart Data Failure',
  props<{ error: any }>()
);
