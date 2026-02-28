import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

interface UploadResponse {
  url?: string;
}

const UPLOAD_API_BASE_URL = 'https://api.example.com';

@Injectable({
  providedIn: 'root'
})
export class UploadService {
  private readonly endpoint = `${UPLOAD_API_BASE_URL}/upload`;

  constructor(private readonly http: HttpClient) {}

  uploadImage(file: File): Observable<UploadResponse> {
    const formData = new FormData();
    formData.append('file', file);

    return this.http.post<UploadResponse>(this.endpoint, formData);
  }
}
