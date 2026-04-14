import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnalyticsCardComponent } from './analytics-card.component';

describe('AnalyticsCardComponent', () => {
  let component: AnalyticsCardComponent;
  let fixture: ComponentFixture<AnalyticsCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnalyticsCardComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AnalyticsCardComponent);
    component = fixture.componentInstance;

    component.metric = jasmine.createSpy().and.returnValue({
      id: '1',
      title: 'Test Metric',
      value: 1000,
      change: 12.5,
      isPositive: true,
      icon: 'trending_up',
    });

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display metric title', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.metric-title')).toBeTruthy();
  });

  it('should display metric value', () => {
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.metric-value')).toBeTruthy();
  });
});
