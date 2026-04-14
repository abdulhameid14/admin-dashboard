export interface AnalyticsMetric {
  id: string;
  title: string;
  value: number;
  change: number;
  isPositive: boolean;
  icon: string;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  date?: string;
}

export interface LineChartData {
  name: string;
  series: { name: string; value: number }[];
}

export interface BarChartData {
  name: string;
  value: number;
}

export type DateFilter = 'today' | 'yesterday' | 'this-week' | 'last-week' | 'this-month' | 'last-month' | 'custom';

export interface DateRange {
  start: Date;
  end: Date;
}
