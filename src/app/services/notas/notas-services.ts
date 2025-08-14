import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class NotasServices {

    private apiUrl: string ="http://localhost:3000/api"

    constructor(private http: HttpClient){}

    getNotas () {
        return this.http.get(`${this.apiUrl}/notas`)
    }
}
