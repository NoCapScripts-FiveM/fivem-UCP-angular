// login.component.ts
import { Component, inject } from '@angular/core';
import { SteamAuthService } from '../app/steam-auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  template: `
    <div class="flex items-center justify-center min-h-screen bg-slate-950">
      <button
        (click)="steamAuth.loginWithSteam()"
        class="px-6 py-3 text-white bg-blue-600 hover:bg-blue-500 rounded-md font-medium transition-colors"
      >
        Sign in via Steam
      </button>
    </div>
  `,
})
export class LoginComponent {
  steamAuth = inject(SteamAuthService);
}
