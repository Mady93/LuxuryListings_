import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Categoria } from '../../models/categoria';

@Injectable({
  providedIn: 'root'
})
export class CategoriaService {

  
  private baseURL = ""; 

  constructor(private httpClient: HttpClient) {
    this.baseURL = "http://"+location.hostname+":3000/categories";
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
  countCategories(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/count`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getCategories(page: number, size: number): Observable<Categoria[]> {
    return this.httpClient
      .get<Categoria[]>(`${this.baseURL}/get?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }
  */

  getCategoriesList(): Observable<Categoria[]> {
    return this.httpClient
      .get<Categoria[]>(`${this.baseURL}/getList`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  countCategoriesDeleted(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/countDeleted`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getCategoriesDeleted(page: number, size: number): Observable<Categoria[]> {
    return this.httpClient
      .get<Categoria[]>(`${this.baseURL}/getDeleted?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  addCategory(newCategoria: Categoria): Observable<Categoria> {
    const headers = { "Content-Type": "application/json" };
    const body = JSON.stringify(newCategoria);
    return this.httpClient
      .post<Categoria>(`${this.baseURL}/add`, body, { headers: headers })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getCategory(id: number): Observable<Categoria> {
    return this.httpClient
      .get<Categoria>(`${this.baseURL}/${id}/one`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }


  getCategoryIndexByType(categoria: string): Observable<any> {
    let cat = categoria.replace(' ', '_');
    return this.httpClient
    .get<any>(`${this.baseURL}/oneByType?cat=${cat}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }


  updateCategory(updatedCategoria: Categoria): Observable<Categoria> {
    const headers = { "content-type": "application/json" };
    const body = JSON.stringify(updatedCategoria);
    return this.httpClient
      .put<Categoria>(`${this.baseURL}/update/${updatedCategoria.id}`, body, {
        headers: headers,
      })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteCategory(id: number): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/${id}/delete`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteCategories(): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/deleteAll`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }


}
