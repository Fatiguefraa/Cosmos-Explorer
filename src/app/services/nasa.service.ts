import { Injectable, Query } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';


@Injectable({
  providedIn: 'root',
})
export class NasaService {
  private apiKey: string = 'A9U7emdBfAR1tbmZMJPIhtce2hvFY8d1bCFdaPh2'; 
  private baseUrl: string = 'https://api.nasa.gov';
  private imagesApiUrl: string = 'https://images-api.nasa.gov'; // URL para obtener imágenes de prueba
  private selectedPhoto: any = null; // Variable para almacenar la foto seleccionada
  constructor(private http: HttpClient) { }

  getApod(): Observable<any> {
    return this.http.get(`${this.baseUrl}/planetary/apod?api_key=${this.apiKey}`);
  
}
setSelectedPhoto(photo: any) {
  this.selectedPhoto = photo;
}

getSelectedPhoto() {
  return this.selectedPhoto;
}

getMarsPhotos(rover: string, yearStart: string): Observable<any> {
    // Esta API busca por texto (q) y año (year_start)
    const url = `${this.imagesApiUrl}/search?q=${rover}&year_start=${yearStart}&media_type=image`;
    return this.http.get(url);
  }
}