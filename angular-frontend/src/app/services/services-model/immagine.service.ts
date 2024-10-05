import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Immagine } from '../../models/immagine';

@Injectable({
  providedIn: 'root'
})
export class ImmagineService {

  private baseURL = ""

  
  constructor(private httpClient: HttpClient) {
    this.baseURL = "http://"+location.hostname+":3000/images";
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


  countImages(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/count`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getImages(page: number, size: number): Observable<Immagine[]> {
    return this.httpClient
      .get<Immagine[]>(`${this.baseURL}/get?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }



  countImagesDeleted(): Observable<number> {
    return this.httpClient
      .get<number>(`${this.baseURL}/countDeleted`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getImagesDeleted(page: number, size: number): Observable<Immagine[]> {
    return this.httpClient
      .get<Immagine[]>(`${this.baseURL}/getDeleted?page=${page - 1}&size=${size}`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }


  getImagesList(): Observable<Immagine[]> {
   // debugger;
    return this.httpClient
      .get<Immagine[]>(`${this.baseURL}/getListImage`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  getImage(id: number): Observable<Immagine> {
    return this.httpClient
      .get<Immagine>(`${this.baseURL}/${id}/one`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }




  addImage(newImmagines: Immagine[], immobileId: number): Observable<void> {
    const formData = new FormData();

    for (let img of newImmagines) {
      img.isActive = true;

      let k = img.picByte.indexOf(";");
      let mime = img.picByte.substring(5,k);

      let blob = new Blob([img.picByte], { type: mime });
      formData.append("files", blob, ""+img.id);
    }

    let url = this.baseURL+"/"+immobileId+"/add";
    return this.httpClient.post<void>(url, formData)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));

  }




  

  updateImage(newImmagines: Immagine[], ids: string, files: any[]): Observable<Immagine> {
    const formData = new FormData();
  
    for (let file of files) {
      formData.append("files", file, file.name);
    }
  
    formData.append("ids", ids);
  
    return this.httpClient
      .put<Immagine>(`${this.baseURL}/update`, formData)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }
  
  



  deleteImage(id: number): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/${id}/delete`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

  deleteImages(): Observable<void> {
    return this.httpClient
      .delete<void>(`${this.baseURL}/deleteAll`)
      .pipe(catchError((err: HttpErrorResponse) => this.handleError(err)));
  }

}
