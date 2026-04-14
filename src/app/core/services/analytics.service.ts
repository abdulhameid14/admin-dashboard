import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { AnalyticsMetric, LineChartData, BarChartData } from '../models';

interface FakeStoreProduct {
  id: number;
  title: string;
  price: number;
  category: string;
  rating: { rate: number; count: number };
}

@Injectable({
  providedIn: 'root',
})
export class AnalyticsService {
  private apiUrl = 'https://fakestoreapi.com';

  constructor(private http: HttpClient) {}

  getMetrics(): Observable<AnalyticsMetric[]> {
    return this.http.get<FakeStoreProduct[]>(`${this.apiUrl}/products`).pipe(
      map(products => {
        const totalRevenue = products.reduce((sum, p) => sum + p.price, 0);
        const avgRating = products.reduce((sum, p) => sum + p.rating.rate, 0) / products.length;
        const totalItems = products.length;
        const categories = new Set(products.map(p => p.category)).size;

        return [
          { id: '1', title: 'Total Revenue', value: Math.round(totalRevenue), change: 12.5, isPositive: true, icon: 'trending_up' },
          { id: '2', title: 'Average Rating', value: Math.round(avgRating * 100) / 100, change: 5.2, isPositive: true, icon: 'star' },
          { id: '3', title: 'Total Products', value: totalItems, change: 8.3, isPositive: true, icon: 'shopping_cart' },
          { id: '4', title: 'Categories', value: categories, change: 3.1, isPositive: true, icon: 'category' },
        ];
      })
    );
  }

  getLineChartData(): Observable<LineChartData[]> {
    // Mock data for line chart
    return of([
      {
        name: 'Revenue',
        series: [
          { name: 'Mon', value: 3000 },
          { name: 'Tue', value: 4000 },
          { name: 'Wed', value: 3500 },
          { name: 'Thu', value: 5000 },
          { name: 'Fri', value: 4500 },
          { name: 'Sat', value: 6000 },
          { name: 'Sun', value: 5500 },
        ],
      },
    ]).pipe(delay(500));
  }

  getBarChartData(): Observable<BarChartData[]> {
    // Mock data for bar chart
    return of([
      { name: 'Mon', value: 400 },
      { name: 'Tue', value: 600 },
      { name: 'Wed', value: 500 },
      { name: 'Thu', value: 700 },
      { name: 'Fri', value: 650 },
      { name: 'Sat', value: 800 },
      { name: 'Sun', value: 750 },
    ]).pipe(delay(300));
  }
}
