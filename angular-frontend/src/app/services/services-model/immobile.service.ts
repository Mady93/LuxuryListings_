import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Immobile } from '../../models/immobile';

@Injectable({
  providedIn: 'root'
})
export class ImmobileService {

  private baseURL = "";


  constructor(private httpClient: HttpClient) {
    this.baseURL = "http://"+location.hostname+":3000/properties";
  }

  handleError(error: HttpErrorResponse): Observable<never> {
    let errors = "";

    if (typeof error.error.errors == "object") {
      for (let err of error.error.errors) {
        errors += err + "#";
      }

      errors = errors.substring(0, errors.length - 1);
    } else {
      errors =
        "Timestamp: " +
        error.error.timestamp +
        "#Status: " +
        error.error.status +
        "#Message: " +
        error.error.message;
    }

    //return throwError(Error(errors));
    return throwError(() => new Error(errors));
  }


  countProperties(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/count`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getProperties(page: number, size: number): Observable<Immobile[]> {
    return this.httpClient
      .get<Immobile[]>(`${this.baseURL}/get?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  countPropertiesDeleted(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/countDeleted`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getPropertiesDeleted(page: number, size: number): Observable<Immobile[]> {
    return this.httpClient
      .get<Immobile[]>(`${this.baseURL}/getDeleted?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  addProperty(newImmobile: Immobile, indirizzoId: number): Observable<Immobile> {
    const headers = { "Content-Type": "application/json" };
    const body = JSON.stringify(newImmobile);
    return this.httpClient
      .post<Immobile>(`${this.baseURL}/add/${indirizzoId}`, body, { headers: headers })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getProperty(id: number): Observable<Immobile> {
    return this.httpClient
      .get<Immobile>(`${this.baseURL}/${id}/one`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  updateProperty(updatedImmobile: Immobile): Observable<Immobile> {
    const headers = { "content-type": "application/json" };
    const body = JSON.stringify(updatedImmobile);
    return this.httpClient
      .put<Immobile>(`${this.baseURL}/update/${updatedImmobile.id}`, body, {
        headers: headers,
      })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteProperty(id: number): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/${id}/delete`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteProperties(): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/deleteAll`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }


}
