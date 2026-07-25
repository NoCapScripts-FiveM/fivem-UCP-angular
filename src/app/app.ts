// app.ts
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SteamAuthService, SteamUser } from './steam-auth.service';
import { Sidebar } from './sidebar/sidebar';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Sidebar],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  steamAuth = inject(SteamAuthService);

  steamUser = signal<SteamUser | null>(this.readStoredUser());

  private readStoredUser(): SteamUser | null {
    const raw = localStorage.getItem('steamUser');
    if (!raw) return null;
    try {
      return JSON.parse(raw) as SteamUser;
    } catch {
      return null;
    }
  }

  logout(): void {
    localStorage.removeItem('steamUser');
    this.steamUser.set(null);
  }
}
