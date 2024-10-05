import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Observable, Subject } from 'rxjs';
import { catchError, shareReplay, tap } from 'rxjs/operators';
import { User } from '../../models/user';
import { UserService } from '../services-model/user.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  role: string = "";
  uid: number = null;
  exp: number;

  private upd = new Subject<void>();

  private paramsKey = 'myParams';
  private paramsKey2 = 'myParam';
  private paramsKey3 = 'myParam';





  constructor(private http: HttpClient, private httpClientService: UserService) {
    this.checkState();
  }

  checkState() {

    let token = localStorage.getItem("token");
    if (!token) return;

    let a = token.indexOf(".");
    let b = token.indexOf(".", a + 1);

    token = token.substring(a + 1, b);
    let data = JSON.parse(atob(token));

    //debugger;

    this.role = data.role;
    this.uid = data.sub;
    this.exp = data.exp;

    this.upd.next();

  }


  update(): Observable<void> {
    //debugger;
    return this.upd.asObservable();
  }


  login(email: string, password: string): Observable<HttpResponse<any>> {
    const url = 'http://localhost:3000/login'; 
    const headers = { 'Content-Type': 'application/json' };
    const body = { email, password };


    return this.http.post<any>(url, body, { headers: headers, observe: 'response' }).pipe(
      tap(response => {
        if (response.status === 200) {
          //debugger;
          const token = response.headers.get("Authorization");
          localStorage.setItem('token', token); // Salva il token nella localStorage
          this.checkState(); // Aggiorna i dati dell'utente loggato
        }
      }),
      catchError((error: HttpErrorResponse) => {
        console.log('Errore durante il login:', error);
        throw error;
      }),
      shareReplay()
    );
  }


  logout() {
    //debugger;
    this.uid = null;
    localStorage.removeItem("token");
    this.role = "";
  }


  isLogged(): boolean {
    return (localStorage["token"] != null)
  }


  register(name: string, email: string, password: string): Observable<any> {

    let user: User = new User();
    user.name = name;
    user.email = email;
    user.password = password;
    user.type = "User";


    const url = 'http://localhost:3000/users/register'; 
    const headers = { 'Content-Type': 'application/json' };

    return this.http.post<any>(url, user, { headers: headers })
  }




  setParams(params: any) {
    //debugger;
    // Salva i parametri nel localStorage come stringa JSON
    localStorage.setItem(this.paramsKey, JSON.stringify(params));
  }

  getParams(): any {
    // Recupera i parametri dal localStorage e li converte in oggetto JavaScript
    const paramsString = localStorage.getItem(this.paramsKey);
    return paramsString ? JSON.parse(paramsString) : null;
  }


  setParam(param: any) {
    //debugger;
    // Salva i parametri nel localStorage come stringa JSON
    localStorage.setItem(this.paramsKey2, JSON.stringify(param));
  }

  getParam(): any {
    // Recupera i parametri dal localStorage e li converte in oggetto JavaScript
    const paramString = localStorage.getItem(this.paramsKey2);
    return paramString ? JSON.parse(paramString) : null;
  }





/*
  setP(param: any) {
    //debugger;
    // Salva i parametri nel localStorage come stringa JSON
    localStorage.setItem(this.paramsKey3, JSON.stringify(param));
  }

  getP(): any {
    // Recupera i parametri dal localStorage e li converte in oggetto JavaScript
    const paramString = localStorage.getItem(this.paramsKey3);
    return paramString ? JSON.parse(paramString) : null;
  }
 */


}