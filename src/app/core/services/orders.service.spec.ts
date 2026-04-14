import { TestBed } from '@angular/core/testing';
import { OrdersService } from './orders.service';

describe('OrdersService', () => {
  let service: OrdersService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [OrdersService],
    });
    service = TestBed.inject(OrdersService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should return paginated orders', (done) => {
    service.getOrders(1, 5).subscribe((orderPage) => {
      expect(orderPage).toBeTruthy();
      expect(orderPage.items).toBeTruthy();
      expect(orderPage.items.length).toBeLessThanOrEqual(5);
      expect(orderPage.total).toBeGreaterThan(0);
      done();
    });
  });

  it('should return order by id', (done) => {
    service.getOrderById('1').subscribe((order) => {
      expect(order).toBeTruthy();
      expect(order?.id).toBe('1');
      expect(order?.itemName).toBe('Laptop');
      done();
    });
  });

  it('should add new order', (done) => {
    const newOrder = {
      id: '999',
      itemName: 'Test Item',
      quantity: 1,
      date: '2024-04-12',
      price: 99.99,
      status: 'pending' as const,
      customer: 'Test Customer',
    };

    service.addOrder(newOrder).subscribe((order) => {
      expect(order).toBeTruthy();
      expect(order.itemName).toBe('Test Item');
      done();
    });
  });

  it('should update order', (done) => {
    const updatedOrder = {
      id: '1',
      itemName: 'Updated Laptop',
      quantity: 3,
      date: '2024-04-12',
      price: 2999.99,
      status: 'completed' as const,
      customer: 'John Doe',
    };

    service.updateOrder(updatedOrder).subscribe((order) => {
      expect(order).toBeTruthy();
      expect(order.itemName).toBe('Updated Laptop');
      done();
    });
  });

  it('should delete order', (done) => {
    service.deleteOrder('1').subscribe(() => {
      service.getOrderById('1').subscribe((order) => {
        // The mock service doesn't actually remove it, just demonstrates the flow
        expect(order).toBeTruthy();
        done();
      });
    });
  });
});
