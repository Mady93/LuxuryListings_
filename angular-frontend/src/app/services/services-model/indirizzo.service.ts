import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Indirizzo } from '../../models/indirizzo';

@Injectable({
  providedIn: 'root',
})
export class IndirizzoService {
  private baseURL = ""; 

  constructor(private httpClient: HttpClient) {
    this.baseURL = "http://"+location.hostname+":3000/addresses";
  }

  handleError(error: HttpErrorResponse): Observable<never> {
    let errors = '';

    if (typeof error.error.errors == 'object') {
      for (let err of error.error.errors) {
        errors += err + '#';
      }

      errors = errors.substring(0, errors.length - 1);
    } else {
      errors =
        'Timestamp: ' +
        error.error.timestamp +
        '#Status: ' +
        error.error.status +
        '#Message: ' +
        error.error.message;
    }

    //return throwError(Error(errors));
    return throwError(() => new Error(errors));
  }

  countAddresses(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/count`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getAddresses(page: number, size: number): Observable<Indirizzo[]> {
    return this.httpClient
      .get<Indirizzo[]>(`${this.baseURL}/get?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  countAddressesDeleted(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/countDeleted`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getAddressesDeleted(page: number, size: number): Observable<Indirizzo[]> {
    return this.httpClient
      .get<Indirizzo[]>(
        `${this.baseURL}/getDeleted?page=${page - 1}&size=${size}`
      )
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  addAddress(newIndirizzo: Indirizzo): Observable<Indirizzo> {
    const headers = { 'Content-Type': 'application/json' };
    const body = JSON.stringify(newIndirizzo);
    return this.httpClient
      .post<Indirizzo>(`${this.baseURL}/add`, body, { headers: headers })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getAddress(id: number): Observable<Indirizzo> {
    return this.httpClient
      .get<Indirizzo>(`${this.baseURL}/${id}/one`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  updateAddress(updatedIndirizzo: Indirizzo): Observable<Indirizzo> {
    const headers = { 'content-type': 'application/json' };
    const body = JSON.stringify(updatedIndirizzo);
    return this.httpClient
      .put<Indirizzo>(`${this.baseURL}/update/${updatedIndirizzo.id}`, body, {
        headers: headers,
      })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteAddress(id: number): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/${id}/delete`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteAddresses(): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/deleteAll`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }







  
  autocompleteCityName(cn: string): Observable<any[]> {
    return this.httpClient
      .get<any[]>(`${this.baseURL}/autocompleteCityName/${cn}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  localizeAddress(road: string,num: string,city: string,region: string): Observable<any> {
    let body = {
      road: road,
      num: num,
      city: city,
      region: region,
    };

    return this.httpClient
      .post<any>(`${this.baseURL}/localizeAddress`, JSON.stringify(body))
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getMap(lat: Number, lon: Number, zoom: Number) {
    let body = { lat, lon, zoom };

    return this.httpClient
      .post<any>(`${this.baseURL}/getMapByCoordinates`, JSON.stringify(body))
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }
}
