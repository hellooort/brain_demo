'use client';

import { User } from './types';

const STORAGE_KEY = 'kbsf_user';

export function setCurrentUser(user: User): void {
  if (typeof window !== 'undefined') {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(user));
  }
}

export function getCurrentUser(): User | null {
  if (typeof window !== 'undefined') {
    const stored = sessionStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function logout(): void {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem(STORAGE_KEY);
  }
}

export function isAdmin(user: User | null): boolean {
  return user?.role === 'admin';
}

export function isMembership(user: User | null): boolean {
  return user?.role === 'membership';
}

export function isPlayer(user: User | null): boolean {
  return user?.role === 'player';
}
