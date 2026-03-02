import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Residence } from '../models/residences';

@Injectable({
  providedIn: 'root'
})
export class ResidenceService {
  // Base URL is blank when using dev proxy
  private apiUrl = '';

  // Helper for debugging: return the full residences URL
  getResidencesUrl(): string {
    return `${this.apiUrl}/api/residences`;
  }

  constructor(private http: HttpClient) { }

  getResidences(): Observable<Residence[]> {
    return this.http.get<Residence[]>(`${this.apiUrl}/api/residences`);
  }

  getResidence(id: number): Observable<Residence> {
    return this.http.get<Residence>(`${this.apiUrl}/api/residences/${id}`);
  }

  addResidence(residence: Residence): Observable<Residence> {
    return this.http.post<Residence>(`${this.apiUrl}/api/residences`, residence);
  }

  deleteResidence(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/api/residences/${id}`);
  }
}