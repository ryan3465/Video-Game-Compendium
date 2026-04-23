import { Injectable } from '@angular/core';

import { HttpClient} from '@angular/common/http'

import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class DataService {

  constructor(private httpClient:HttpClient){ }
  
  
  GetGameData(): Observable<any> {
  return this.httpClient.get(
    'https://api.rawg.io/api/games?key=bfd7afe747364dce8d5407033cbd1f66&page_size=40'
  );
}

getGameById(id: string | null) {
  return this.httpClient.get(`https://api.rawg.io/api/games/${id}?key=bfd7afe747364dce8d5407033cbd1f66`);
}

getGameByScreen(id: string | null) {
  return this.httpClient.get(`https://api.rawg.io/api/games/${id}/screenshots?key=bfd7afe747364dce8d5407033cbd1f66`);
}
 
}
