import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";

@Injectable({
  providedIn: 'root'
})
export class CharacterdataService {

  constructor(private http: HttpClient) { }

  getData() {
    this.http.get('https://rickandmortyapi.com/api/character').subscribe(data => console.log(data));
  }

}
