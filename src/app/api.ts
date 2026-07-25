// api.ts
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

interface VerifyResponse {
  valid: boolean;
  steamId?: string;
  error?: string;
}

interface ProfileResponse {
  steamId: string;
  username: string;
  avatar: string;
  profileUrl: string;
}

@Injectable({
  providedIn: 'root'
})
export class Api {
  private http = inject(HttpClient);
  private readonly baseUrl = 'http://localhost:3000/api';

  async verifySteamLogin(queryParams: URLSearchParams): Promise<VerifyResponse> {
    return firstValueFrom(
      this.http.get<VerifyResponse>(`${this.baseUrl}/verify?${queryParams.toString()}`)
    );
  }

  async getProfile(steamId: string): Promise<ProfileResponse> {
    return firstValueFrom(
      this.http.get<ProfileResponse>(`${this.baseUrl}/profile/${steamId}`)
    );
  }
}
