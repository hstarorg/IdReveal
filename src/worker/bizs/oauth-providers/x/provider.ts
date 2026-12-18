import { HTTPException } from 'hono/http-exception';
import { toQueryParams } from '../../../utils';
import { IOAuthProvider } from '../IOAuthProvider';
import { GetAccessTokenOutput, GetUserInfoOutput } from '../types';
import { XErrorResponse, XFields, XMeResponse, XScopes, XTokenResponse } from './types';

export type XProviderOptions = {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
  state?: string;
};

export class XProvider implements IOAuthProvider {
  private readonly options: XProviderOptions;

  constructor(options: XProviderOptions) {
    this.options = options;
  }

  async getAuthorizeUrl(): Promise<string> {
    const parsedOptions = toQueryParams({
      response_type: 'code',
      redirect_uri: this.options.redirectUri,
      client_id: this.options.clientId,
      scope: (['users.read', 'tweet.read', 'offline.access'] as XScopes[]).join(' '),
      state: this.options.state,
      code_challenge: 'challenge',
      //   code_challenge_method: 'S256',
      code_challenge_method: 'plain',
    });

    return `https://x.com/i/oauth2/authorize?${parsedOptions}`;
  }

  private async parseJsonResponse<T>(res: Response): Promise<T | XErrorResponse> {
    const text = await res.text();
    try {
      return JSON.parse(text) as T | XErrorResponse;
    } catch {
      return {
        title: res.statusText || 'Unexpected response',
        detail: text || `HTTP ${res.status}`,
        status: res.status,
      };
    }
  }

  private extractErrorMessage(response: XErrorResponse, status: number): string {
    const detail =
      response.error_description ||
      response.detail ||
      response.errors
        ?.map((item) => item.message)
        .filter(Boolean)
        .join('; ') ||
      response.title ||
      response.error;

    return detail ? `X API error (${status}): ${detail}` : `X API error (${status}): ${JSON.stringify(response)}`;
  }

  async getAccessToken(code: string): Promise<GetAccessTokenOutput> {
    const parsedOptions = toQueryParams({
      code,
      grant_type: 'authorization_code',
      client_id: this.options.clientId,
      redirect_uri: this.options.redirectUri,
      code_verifier: 'challenge',
    });

    const authToken = btoa(
      `${encodeURIComponent(this.options.clientId)}:${encodeURIComponent(this.options.clientSecret)}`,
    );

    const res = await fetch('https://api.x.com/2/oauth2/token', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Authorization: `Basic ${authToken}`,
      },
      body: parsedOptions,
    });
    const response = await this.parseJsonResponse<XTokenResponse>(res);

    if (!res.ok || 'error' in response || !('access_token' in response) || !response.access_token) {
      const message = this.extractErrorMessage(response as XErrorResponse, res.status);
      console.error('[XProvider.getAccessToken]', res.status, response);
      throw new HTTPException(400, { message });
    }

    const result = response;

    return {
      accessToken: result.access_token,
      tokenType: result.token_type,
      expiresIn: result.expires_in,
      scope: result.scope,
      refreshToken: result.refresh_token,
    };
  }

  async getUserInfo(accessToken: string): Promise<GetUserInfoOutput> {
    const parsedOptions = toQueryParams({
      'user.fields': [
        'created_at',
        'description',
        'entities',
        'id',
        'location',
        'most_recent_tweet_id',
        'name',
        'pinned_tweet_id',
        'profile_image_url',
        'protected',
        'public_metrics',
        'url',
        'username',
        'verified',
        'verified_type',
        'withheld',
      ] as XFields[],
    });

    const res = await fetch(`https://api.x.com/2/users/me?${parsedOptions}`, {
      headers: {
        authorization: `Bearer ${accessToken}`,
      },
    });
    const response = await this.parseJsonResponse<XMeResponse>(res);

    if (!res.ok || !('data' in response) || !response.data?.id) {
      const message = this.extractErrorMessage(response as XErrorResponse, res.status);
      console.error('[XProvider.getUserInfo]', res.status, response);
      throw new HTTPException(400, { message });
    }

    const result = response;
    return {
      id: result.data.id,
      username: result.data.username,
      originalData: result.data,
    };
  }
}
