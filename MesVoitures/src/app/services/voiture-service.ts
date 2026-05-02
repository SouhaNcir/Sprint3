import { Injectable } from '@angular/core';
import { Voiture } from '../model/voiture.model';
import { Marque } from '../model/marque.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { map } from 'rxjs';
import { Auth } from './auth.service';
import { Image } from '../model/Image.model';

const httpOptions = {
headers: new HttpHeaders( {'Content-Type': 'application/json'} )
};

@Injectable({
  providedIn: 'root',
})
export class VoitureService {
  voitures!: Voiture[] ;
  voiture!:Voiture;
  marques!: Marque[];
  apiURL: string = 'http://localhost:8091/voitures/api';
  marquesURL: string = 'http://localhost:8091/voitures/api/marques';
    
  constructor(private http : HttpClient,
    private auth: Auth) {}

  listeVoiture(): Observable<Voiture[]>{
    return this.http.get<Voiture[]>( this.apiURL+"/all");
  }

  
  ajouterVoiture(voit: Voiture): Observable<Voiture> {
    let jwt = this.auth.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    return this.http.post<Voiture>(this.apiURL + "/addvoit", voit, { headers: httpHeaders })
  }

  supprimerVoiture(id: number) {
    const url = `${this.apiURL}/delvoit/${id}`;
    let jwt = this.auth.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    return this.http.delete(url, { headers: httpHeaders });
  }

  consulterVoiture(id: number): Observable<Voiture> {
    const url = `${this.apiURL}/getbyid/${id}`;
    let jwt = this.auth.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    return this.http.get<Voiture>(url, { headers: httpHeaders });
  }


  updateVoiture(voit: Voiture): Observable<Voiture> {
    let jwt = this.auth.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    return this.http.put<Voiture>(this.apiURL + "/updatevoit", voit, { headers: httpHeaders });
  }

  listeMarques(): Observable<Marque[]> {
    let jwt = this.auth.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    return this.http.get<Marque[]>(this.marquesURL, { headers: httpHeaders });
  }

  rechercherParMarque(idMar:number):Observable<Voiture[]>{
    const url = `${this.apiURL}/voitMar/${idMar}`;
    return this.http.get<Voiture[]>(url);
  }

  rechercherParModel(nomModel: string): Observable<Voiture[]> {
    const url = `${this.apiURL}/voitsByModel/${nomModel}`;
     return this.http.get<Voiture[]>(url);
  }

  
  ajouterMarque(mar:Marque): Observable<Marque> {
    let jwt = this.auth.getToken();
    jwt = "Bearer " + jwt;
    let httpHeaders = new HttpHeaders({ "Authorization": jwt })
    let { idMar, ...marqueSansId } = mar; // On extrait l'objet sans l'id
    return this.http.post<Marque>(this.marquesURL, marqueSansId, { headers: httpHeaders });
  }


  uploadImage(file: File, filename: string): Observable<Image> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    const url = `${this.apiURL + '/image/upload'}`;
    return this.http.post<Image>(url, imageFormData);
  }

  uploadImageVoit(file: File, filename: string, idVoit: number): Observable<any> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    const url = `${this.apiURL + '/image/uplaodImageVoit'}/${idVoit}`;
    return this.http.post(url, imageFormData);
  }

  uploadImageFS(file: File, filename: string, idVoit: number): Observable<any> {
    const imageFormData = new FormData();
    imageFormData.append('image', file, filename);
    const url = `${this.apiURL + '/image/uploadFS'}/${idVoit}`;
    return this.http.post(url, imageFormData);
  }

  supprimerImage(id: number) {
    const url = `${this.apiURL}/image/delete/${id}`;
    return this.http.delete(url, httpOptions);
  }



  loadImage(id: number): Observable<Image> {
    const url = `${this.apiURL + '/image/get/info'}/${id}`;
    return this.http.get<Image>(url);
  }

  loadImagePath(id: number): Observable<Blob> {
    const url = `${this.apiURL + '/image/loadfromFS'}/${id}`;
    return this.http.get(url, { responseType: 'blob' });
  }
}
