// steam-auth.service.ts
import { Injectable, inject } from '@angular/core';
import { Api } from './api';

export interface SteamUser {
  steamId: string;
  username: string;
  avatar: string;
  profileUrl: string;
}

@Injectable({ providedIn: 'root' })
export class SteamAuthService {
  private api = inject(Api);

  private readonly realm = window.location.origin;
  private readonly returnUrl = `${window.location.origin}/auth/steam/return`;

  loginWithSteam(): void {
    const params = new URLSearchParams({
      'openid.ns': 'http://specs.openid.net/auth/2.0',
      'openid.mode': 'checkid_setup',
      'openid.return_to': this.returnUrl,
      'openid.realm': this.realm,
      'openid.identity': 'http://specs.openid.net/auth/2.0/identifier_select',
      'openid.claimed_id': 'http://specs.openid.net/auth/2.0/identifier_select',
    });

    window.location.href = `https://steamcommunity.com/openid/login?${params.toString()}`;
  }

  async verifyReturn(queryParams: URLSearchParams): Promise<SteamUser> {
    const result = await this.api.verifySteamLogin(queryParams);

    if (!result.valid || !result.steamId) {
      throw new Error(result.error ?? 'Invalid Steam login');
    }

    // fetch full profile now that we have a verified steamId
    const profile = await this.api.getProfile(result.steamId);

    return {
      steamId: profile.steamId,
      username: profile.username,
      avatar: profile.avatar,
      profileUrl: profile.profileUrl,
    };
  }
}
