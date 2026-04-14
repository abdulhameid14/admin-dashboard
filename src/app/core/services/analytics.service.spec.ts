import { TestBed } from '@angular/core/testing';
import { AnalyticsService } from './analytics.service';

describe('AnalyticsService', () => {
  let service: AnalyticsService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [AnalyticsService],
    });
    service = TestBed.inject(AnalyticsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return metrics', (done) => {
    service.getMetrics().subscribe((metrics) => {
      expect(metrics).toBeTruthy();
      expect(metrics.length).toBe(4);
      expect(metrics[0].title).toBe('Total Revenue');
      done();
    });
  });

  it('should return line chart data', (done) => {
    service.getLineChartData().subscribe((data) => {
      expect(data).toBeTruthy();
      expect(data.length).toBeGreaterThan(0);
      expect(data[0].series).toBeTruthy();
      done();
    });
  });

  it('should return bar chart data', (done) => {
    service.getBarChartData().subscribe((data) => {
      expect(data).toBeTruthy();
      expect(data.length).toBeGreaterThan(0);
      done();
    });
  });

  it('should return metrics by date range', (done) => {
    const startDate = new Date('2024-04-01');
    const endDate = new Date('2024-04-30');
    service.getMetricsByDateRange(startDate, endDate).subscribe((metrics) => {
      expect(metrics).toBeTruthy();
      done();
    });
  });
});
