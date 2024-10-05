import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Annuncio } from '../../models/annuncio';

@Injectable({
  providedIn: 'root',
})
export class AnnuncioService {
    private baseURL = ""; 

  constructor(private httpClient: HttpClient) {
    this.baseURL = "http://"+location.hostname+":3000/advertisements";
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

  countAdvertisements(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/count`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getAdvertisements(page: number, size: number): Observable<Annuncio[]> {
    return this.httpClient
      .get<Annuncio[]>(`${this.baseURL}/get?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  countaAdvertisementsDeleted(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/countDeleted`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getAdvertisementsDeleted(page: number, size: number): Observable<Annuncio[]> {
    return this.httpClient
      .get<Annuncio[]>(
        `${this.baseURL}/getDeleted?page=${page - 1}&size=${size}`
      )
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  uploadImageLogo(annuncio: Annuncio, imageFile: any): Observable<Annuncio> {
    const formData = new FormData();
    formData.append('imageFile', imageFile, imageFile.name);
    return this.httpClient
      .post<Annuncio>(`${this.baseURL}/upload`, formData)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  addAdvertisement(
    newAnnuncio: Annuncio,
    idUser: number,
    idCategoria: number,
    idImmobile: number
  ): Observable<Annuncio> {
    const headers = { 'Content-Type': 'application/json' };
    const body = JSON.stringify(newAnnuncio);
    return this.httpClient
      .post<Annuncio>(
        `${this.baseURL}/add/${idUser}/${idCategoria}/${idImmobile}`,
        body,
        { headers: headers }
      )
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getAdvertisement(id: number): Observable<Annuncio> {
    return this.httpClient
      .get<Annuncio>(`${this.baseURL}/${id}/one`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  updateAdvertisement(updatedAnnuncio: Annuncio): Observable<Annuncio> {
    delete updatedAnnuncio.img_logo;
    const headers = { 'content-type': 'application/json' };
    const body = JSON.stringify(updatedAnnuncio);
    return this.httpClient
      .put<Annuncio>(`${this.baseURL}/update/${updatedAnnuncio.id}`, body, {
        headers: headers,
      })
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteAdvertisement(id: number): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/${id}/delete`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteAdvertisements(): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/deleteAll`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  /*
  getAnnunciByIndirizzo(stringa: string, categoria: string): Observable<Annuncio[]> {
    const url = `${this.baseURL}/getByIndirizzo?stringa=${stringa}&categoria=${categoria}`;
    return this.httpClient
      .get<Annuncio[]>(url)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }
  */


/*  getAnnunciByIndirizzo(stringa: string, categoria: string, page: number, size: number): Observable<Annuncio[]> {
    let cat = categoria.replace(' ', '_');
    const url = `${this.baseURL}/getAnnunciByIndirizzo?stringa=${stringa}&categoria=${cat}&page=${page-1}&size=${size}`;
    return this.httpClient
      .get<Annuncio[]>(url)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  } */
  


  
  getAnnunciByIndirizzoAndTipo(stringa: string, categoria: string, tipo: string, page: number, size: number): Observable<Annuncio[]> {
    //let cat = categoria.replace(' ', '_');
    //debugger;
    const url = `${this.baseURL}/getAnnunciBytipo?stringa=${stringa}&categoria=${categoria}&tipo=${tipo}&page=${page-1}&size=${size}`;
    return this.httpClient
      .get<Annuncio[]>(url)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }




  getAgencies(zoneId: string): Observable<Annuncio[]> {
    const url = `${this.baseURL}/getAgencies?zoneId=${zoneId}`;
    return this.httpClient
      .get<Annuncio[]>(url)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }


  /*getGeocodingInfo(locationName: string) {
    const apiUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${locationName}`;
    return this.httpClient.get(apiUrl);
  } */

  getAnnunciByUserId(userId:number, page: number, size: number): Observable<Annuncio[]> {
    const url = `${this.baseURL}/getAnnunciByUserId?userId=${userId}&page=${page-1}&size=${size}`;
    return this.httpClient
      .get<Annuncio[]>(url)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }
}