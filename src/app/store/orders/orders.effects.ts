import { Injectable, Optional } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { of, EMPTY, Observable } from 'rxjs';
import { OrdersService } from '../../core/services';
import * as OrdersActions from './orders.actions';

@Injectable()
export class OrdersEffects {
  loadOrders$ = createEffect(() =>
    this.getActionsStream().pipe(
      ofType(OrdersActions.loadOrders),
      mergeMap(({ page = 1, pageSize = 5 }) =>
        this.ordersService.getOrders(page, pageSize).pipe(
          map((orders) => OrdersActions.loadOrdersSuccess({ orders })),
          catchError((error) => of(OrdersActions.loadOrdersFailure({ error })))
        )
      )
    )
  );

  loadOrderById$ = createEffect(() =>
    this.getActionsStream().pipe(
      ofType(OrdersActions.loadOrderById),
      mergeMap(({ id }) =>
        this.ordersService.getOrderById(id).pipe(
          map((order) => OrdersActions.loadOrderByIdSuccess({ order })),
          catchError((error) => of(OrdersActions.loadOrderByIdFailure({ error })))
        )
      )
    )
  );

  addOrder$ = createEffect(() =>
    this.getActionsStream().pipe(
      ofType(OrdersActions.addOrder),
      mergeMap(({ order }) =>
        this.ordersService.addOrder(order).pipe(
          map((newOrder) => OrdersActions.addOrderSuccess({ order: newOrder })),
          catchError((error) => of(OrdersActions.addOrderFailure({ error })))
        )
      )
    )
  );

  updateOrder$ = createEffect(() =>
    this.getActionsStream().pipe(
      ofType(OrdersActions.updateOrder),
      mergeMap(({ order }) =>
        this.ordersService.updateOrder(order).pipe(
          map((updatedOrder) => OrdersActions.updateOrderSuccess({ order: updatedOrder })),
          catchError((error) => of(OrdersActions.updateOrderFailure({ error })))
        )
      )
    )
  );

  deleteOrder$ = createEffect(() =>
    this.getActionsStream().pipe(
      ofType(OrdersActions.deleteOrder),
      mergeMap(({ id }) =>
        this.ordersService.deleteOrder(id).pipe(
          map(() => OrdersActions.deleteOrderSuccess({ id })),
          catchError((error) => of(OrdersActions.deleteOrderFailure({ error })))
        )
      )
    )
  );

  constructor(
    @Optional() private actions$: Actions | null,
    private ordersService: OrdersService
  ) {}

  private getActionsStream(): Observable<any> {
    return this.actions$ || EMPTY;
  }
}
