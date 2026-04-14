import { Component, input, ChangeDetectionStrategy } from '@angular/core';
import { NgApexchartsModule } from 'ng-apexcharts';

@Component({
  selector: 'app-bar-chart',
  standalone: true,
  imports: [NgApexchartsModule],
  template: `
    <apx-chart
      type="bar"
      [series]="chartSeries"
      [chart]="chartOptions"
      [xaxis]="xaxis"
    ></apx-chart>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BarChartComponent {
  data = input.required<{ name: string; value: number }[]>();

  get chartSeries() {
    return [
      {
        name: 'Visits',
        data: this.data().map((d) => d.value),
      },
    ];
  }

  get xaxis() {
    return {
      categories: this.data().map((d) => d.name),
    };
  }

  chartOptions: any = {
    type: 'bar',
    chart: {
      type: 'bar' as const,
      height: 350,
      toolbar: {
        show: true,
      },
    },
    colors: ['#764ba2'],
    plotOptions: {
      bar: {
        horizontal: false,
        columnWidth: '55%',
        borderRadius: 4,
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
