import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-line-chart',
  standalone: true,
  imports: [NgApexchartsModule],
  template: `
    <apx-chart
      type="line"
      [series]="chartSeries"
      [chart]="chartOptions"
      [xaxis]="xaxis"
    ></apx-chart>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LineChartComponent {
  data = input.required<{ name: string; series: { name: string; value: number }[] }[]>();

  get chartSeries() {
    return this.data().map((d) => ({
      name: d.name,
      data: d.series.map((s) => s.value),
    }));
  }

  get xaxis() {
    const firstSeries = this.data()[0];
    return {
      categories: firstSeries?.series.map((s) => s.name) || [],
    };
  }

  chartOptions: any = {
    type: 'line',
    chart: {
      type: 'line' as const,
      height: 350,
      toolbar: {
        show: true,
      },
    },
    colors: ['#667eea'],
    stroke: {
      curve: 'smooth' as const,
      width: 2,
    },
    fill: {
      type: 'gradient' as const,
      gradient: {
        shadeIntensity: 1,
        opacityFrom: 0.45,
        opacityTo: 0.05,
        stops: [20, 100, 100, 100],
      },
    },
    dataLabels: {
      enabled: false,
    },
    grid: {
      strokeDashArray: 4,
    },
    responsive: [
      {
        breakpoint: 600,
        options: {
          chart: {
            height: 250,
          },
        },
      },
    ],
  };
}
