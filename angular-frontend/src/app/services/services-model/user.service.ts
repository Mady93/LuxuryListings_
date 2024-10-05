import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { catchError } from "rxjs/operators";
import { Observable, throwError } from "rxjs";
import { User } from '../../models/user';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private baseURL = "";

  constructor(private httpClient: HttpClient) {
    this.baseURL = "http://"+location.hostname+":3000/users";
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


/*
  setRole(uid: number, role: string): Observable<User> {
    let body = { uid: uid, role: role };
    const headers = { "Content-Type": "application/json" };

    return this.httpClient
      .post<User>(`${this.baseURL}/setRole`, body, { headers: headers })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }
*/

  countUsers(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/count`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getUsers(page: number, size: number): Observable<User[]> {
    return this.httpClient
      .get<User[]>(`${this.baseURL}/get?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  countUsersDeleted(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/countDeleted`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getUsersDeleted(page: number, size: number): Observable<User[]> {
    return this.httpClient
      .get<User[]>(`${this.baseURL}/getDeleted?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

/*
  addUser(newUser: User): Observable<User> {
    const headers = { "Content-Type": "application/json" };
    const body = JSON.stringify(newUser);
    return this.httpClient
      .post<User>(`${this.baseURL}/add`, body, { headers: headers })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }
*/

  getUser(id: number): Observable<User> {
    return this.httpClient
      .get<User>(`${this.baseURL}/${id}/one`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  updateUser(updatedUser: User): Observable<User> {
    const headers = { "content-type": "application/json" };
    const body = JSON.stringify(updatedUser);
    return this.httpClient
      .put<User>(`${this.baseURL}/update/${updatedUser.id}`, body, {
        headers: headers,
      })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteUser(id: number): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/${id}/delete`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteUsers(): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/deleteAll`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

}
