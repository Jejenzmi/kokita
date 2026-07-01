import jwt from 'jsonwebtoken';
import { config } from '../config/index.js';

export interface TokenPayload {
  sub: string;
  username: string;
  roleCode: string;
}

export function signAccess(payload: TokenPayload): string {
  return jwt.sign(payload, config.jwt.accessSecret, { expiresIn: config.jwt.accessTtl } as jwt.SignOptions);
}

export function signRefresh(payload: TokenPayload): string {
  return jwt.sign(payload, config.jwt.refreshSecret, { expiresIn: config.jwt.refreshTtl } as jwt.SignOptions);
}

export function verifyAccess(token: string): TokenPayload {
  return jwt.verify(token, config.jwt.accessSecret) as TokenPayload;
}

export function verifyRefresh(token: string): TokenPayload {
  return jwt.verify(token, config.jwt.refreshSecret) as TokenPayload;
}
