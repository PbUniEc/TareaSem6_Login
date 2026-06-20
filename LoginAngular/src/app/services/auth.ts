import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class Auth {

  private url = 'http://localhost:5241/api/auth';

  constructor(private http: HttpClient) {

  }

  login(data: any) {
    return this.http.post(
      `${this.url}/login`,
      data,
      {
        withCredentials: true
      }
    );
  }

  validar() {
    return this.http.get(
      `${this.url}/validar`,
      {
        withCredentials: true
      }
    );
  }

  logout() {
    return this.http.post(
      `${this.url}/logout`,
      {},
      {
        withCredentials: true
      }
    );
  }

}