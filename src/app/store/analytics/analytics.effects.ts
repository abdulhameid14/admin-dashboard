import { Injectable, Optional } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, mergeMap } from 'rxjs/operators';
import { of, EMPTY, Observable } from 'rxjs';
import { AnalyticsService } from '../../core/services';
import * as AnalyticsActions from './analytics.actions';

@Injectable()
export class AnalyticsEffects {
  loadMetrics$ = createEffect(() =>
    this.getActionsStream().pipe(
      ofType(AnalyticsActions.loadAnalyticsMetrics),
      mergeMap(() =>
        this.analyticsService.getMetrics().pipe(
          map((metrics) => AnalyticsActions.loadAnalyticsMetricsSuccess({ metrics })),
          catchError((error) => of(AnalyticsActions.loadAnalyticsMetricsFailure({ error })))
        )
      )
    )
  );

  loadLineChartData$ = createEffect(() =>
    this.getActionsStream().pipe(
      ofType(AnalyticsActions.loadLineChartData),
      mergeMap(() =>
        this.analyticsService.getLineChartData().pipe(
          map((data) => AnalyticsActions.loadLineChartDataSuccess({ data })),
          catchError((error) => of(AnalyticsActions.loadLineChartDataFailure({ error })))
        )
      )
    )
  );

  loadBarChartData$ = createEffect(() =>
    this.getActionsStream().pipe(
      ofType(AnalyticsActions.loadBarChartData),
      mergeMap(() =>
        this.analyticsService.getBarChartData().pipe(
          map((data) => AnalyticsActions.loadBarChartDataSuccess({ data })),
          catchError((error) => of(AnalyticsActions.loadBarChartDataFailure({ error })))
        )
      )
    )
  );

  constructor(
    @Optional() private actions$: Actions | null,
    private analyticsService: AnalyticsService
  ) {}

  private getActionsStream(): Observable<any> {
    return this.actions$ || EMPTY;
  }
}
