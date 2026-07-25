// steam-return.component.ts
import { Component, OnInit, inject } from '@angular/core';
import { SteamAuthService, SteamUser } from '../app/steam-auth.service';

@Component({
  selector: 'app-steam-return',
  standalone: true,
  template: `<p>Signing you in…</p>`,
})
export class SteamReturnComponent implements OnInit {
  private steamAuth = inject(SteamAuthService);

  ngOnInit(): void {
    this.steamAuth
      .verifyReturn(new URLSearchParams(window.location.search))
      .then((user: SteamUser) => {
        localStorage.setItem('steamUser', JSON.stringify(user));
        window.location.href = '/';
      })
      .catch(() => {
        window.location.href = '/login';
      });
  }
}
