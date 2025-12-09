import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, switchMap, tap, throwError } from 'rxjs';
import { MusicObj } from '../dataforms';

@Injectable({
  providedIn: 'root',
})
export class Musicdata {
  // private apiUrl = 'https://restaurant.stepprojects.ge/api/';
  private apiUrl = 'https://693823254618a71d77cf17a9.mockapi.io';
  constructor(private http: HttpClient) { }

  getMusics(): Observable<MusicObj[]> {
    // return this.http.get<MusicObj[]>(`${this.apiUrl}/musics`);
    return this.http.get<MusicObj[]>(`${this.apiUrl}/train`);
  }

  getFavs(): Observable<MusicObj[]> {
    return this.http.get<MusicObj[]>(`${this.apiUrl}/favs`);
  }

  getMusicById(id: number): Observable<MusicObj> {

    // return this.http.get<MusicObj>(`${this.apiUrl}/musics/${id}`);
    
    return this.http.get<MusicObj>(`${this.apiUrl}/train/${id}`); 
  }

  sendToFav(favMusic: MusicObj): Observable<MusicObj> {
    // 1.გამოიძახე ზედა ფუნქცია და გამოიტანე ყველაფერი
    return this.getFavs().pipe(
      // 2. შეამოსმოს სია და მოვაყოლოთ მოქმედებები დამაების ან ერორის ჩვენების
      switchMap(mus => {
        // შეამოწმოს ერთი მაინც თუა ისეთი სათაურით რაც გადმოვეცით
        const aris = mus.some(music => music.title === favMusic.title);

        if (aris) {
          // თუ უკვე არის ერორი ამოაგდოს
          return throwError(() => new Error(`"${favMusic.title}" უკვე გაქვს შენახული.`));
        }

        // თუ არგაქვს დაამატე
        return this.http.post<MusicObj>(`${this.apiUrl}/favs`, favMusic);
      })
    );
  }

  delMusic(id: number): Observable<number> {
    return this.http.delete<number>(`${this.apiUrl}/favs/${id}`);
  }



  private authUrl = 'https://api.everrest.educata.dev/auth/'
  signUp(body: {
    firstName: string,
    lastName: string,
    age: number,
    email: string,
    password: string,
    address: string,
    phone: string,
    zipcode: string,
    avatar: string,
    gender: string,
  }) {

    return this.http.post(`${this.authUrl}sign_up`, body)
  }


  signIn(credentials: { email: string, password: string }) {

    return this.http.post<{ token: object }>(`${this.authUrl}sign_in`, credentials).pipe(
      tap(res => {
        localStorage.setItem('token', JSON.stringify(res))
        console.log(res)
      })
    )
  }

  getToken() {
    return localStorage.getItem('token')
  }

  isLoggedIn(): boolean {
    return !!this.getToken()
  }

  logOut() {
    return localStorage.removeItem('token')
  }

}

