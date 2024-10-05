import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Attivita } from 'src/app/models/attivita';
@Injectable({
  providedIn: 'root'
})
export class AttivitaService {

  private baseURL = ""; 

  constructor(private httpClient: HttpClient) {
    this.baseURL = "http://"+location.hostname+":3000/activities";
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


  getActivitiesActiveByPageAndSize(page: number, size: number): Observable<Attivita[]> {
    return this.httpClient
      .get<Attivita[]>(`${this.baseURL}/getActivitiesActiveByPageAndSize?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }


  getActivitiesDeletedByPageAndSize(page: number, size: number): Observable<Attivita[]> {
    return this.httpClient
      .get<Attivita[]>(
        `${this.baseURL}/getActivitiesDeletedByPageAndSize?page=${page - 1}&size=${size}`
      )
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }



  adActivity(newAttivita: Attivita,idUser: number,idAnnuncio: number): Observable<Attivita> {
    const headers = { 'Content-Type': 'application/json' };
    const body = JSON.stringify(newAttivita);
    return this.httpClient
      .post<Attivita>(
        `${this.baseURL}/add/${idUser}/${idAnnuncio}`,
        body,
        { headers: headers }
      )
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getActivity(id: number): Observable<Attivita> {
    return this.httpClient
      .get<Attivita>(`${this.baseURL}/${id}/one`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  updateActivity(updatedAttivita: Attivita): Observable<Attivita> {
    const headers = { 'content-type': 'application/json' };
    const body = JSON.stringify(updatedAttivita);
    return this.httpClient
      .put<Attivita>(`${this.baseURL}/update/${updatedAttivita.id}`, body, {
        headers: headers,
      })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteActivity(id: number): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/${id}/delete`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteActivities(): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/deleteAll`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getActivityListByAdvId(annuncioId: number): Observable<Attivita[]> {
    return this.httpClient
      .get<Attivita[]>(`${this.baseURL}/getList/${annuncioId}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }




}
