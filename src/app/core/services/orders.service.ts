import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, forkJoin } from 'rxjs';
import { delay, map, switchMap } from 'rxjs/operators';
import { Order, OrderPage } from '../models';

interface FakeStoreCart {
  id: number;
  userId: number;
  date: string;
  products: { productId: number; quantity: number }[];
}

interface FakeStoreProduct {
  id: number;
  title: string;
  price: number;
}

interface FakeStoreUser {
  id: number;
  name: { firstname: string; lastname: string };
}

@Injectable({
  providedIn: 'root',
})
export class OrdersService {
  private apiUrl = 'https://fakestoreapi.com';

  constructor(private http: HttpClient) {}

  getOrders(page: number = 1, pageSize: number = 5): Observable<OrderPage> {
    return this.http.get<FakeStoreCart[]>(`${this.apiUrl}/carts`).pipe(
      switchMap(carts => {
        const productIds = [...new Set(carts.flatMap(cart => cart.products.map(p => p.productId)))];
        const userIds = [...new Set(carts.map(cart => cart.userId))];

        return forkJoin({
          products: this.http.get<FakeStoreProduct[]>(`${this.apiUrl}/products`),
          users: forkJoin(userIds.map(id => this.http.get<FakeStoreUser>(`${this.apiUrl}/users/${id}`)))
        }).pipe(
          map(({ products, users }) => {
            const productMap = new Map(products.map(p => [p.id, p]));
            const userMap = new Map(users.map(u => [u.id, u]));

            const orders: Order[] = [];
            carts.forEach(cart => {
              const user = userMap.get(cart.userId);
              const customer = user ? `${user.name.firstname} ${user.name.lastname}` : 'Unknown';

              cart.products.forEach(product => {
                const prod = productMap.get(product.productId);
                if (prod) {
                  orders.push({
                    id: `${cart.id}-${product.productId}`,
                    itemName: prod.title,
                    quantity: product.quantity,
                    date: new Date(cart.date).toISOString().split('T')[0],
                    price: prod.price,
                    status: Math.random() > 0.5 ? 'completed' : 'pending',
                    customer
                  });
                }
              });
            });

            const start = (page - 1) * pageSize;
            const end = start + pageSize;
            const items = orders.slice(start, end);

            return {
              items,
              total: orders.length,
              pageSize,
              currentPage: page,
            };
          })
        );
      })
    );
  }

  getOrderById(id: string): Observable<Order | undefined> {
    return this.getOrders(1, 1000).pipe(
      map(page => page.items.find(order => order.id === id))
    );
  }

  addOrder(order: Order): Observable<Order> {
    // Since we're using a public API, we can't actually add orders
    // Return a mock response
    const newOrder = { ...order, id: Date.now().toString() };
    return of(newOrder).pipe(delay(300));
  }

  updateOrder(order: Order): Observable<Order> {
    // Since we're using a public API, we can't actually update orders
    // Return the same order
    return of(order).pipe(delay(300));
  }

  deleteOrder(id: string): Observable<void> {
    // Since we're using a public API, we can't actually delete orders
    // Return void
    return of(void 0).pipe(delay(300));
  }
}
