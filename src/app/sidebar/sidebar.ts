// sidebar.ts
import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SteamAuthService, SteamUser } from '../steam-auth.service';

@Component({
  selector: 'app-sidebar',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
})
export class Sidebar {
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
    window.location.href = '/';
  }
}
