import { DOCUMENT } from '@angular/common';
import { computed, effect, inject, Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'crypto-case-watchlist';

@Injectable({ providedIn: 'root' })
export class WatchlistService {
  private readonly document = inject(DOCUMENT);

  private readonly ids = signal<Set<string>>(this.readStored());

  readonly favorites = computed(() => this.ids());
  readonly count = computed(() => this.ids().size);

  constructor() {
    effect(() => this.persist(this.ids()));
  }

  isFavorite(coinId: string): boolean {
    return this.ids().has(coinId);
  }

  toggle(coinId: string): void {
    this.ids.update((current) => {
      const next = new Set(current);
      if (next.has(coinId)) {
        next.delete(coinId);
      } else {
        next.add(coinId);
      }
      return next;
    });
  }

  private readStored(): Set<string> {
    try {
      const raw = this.document.defaultView?.localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return new Set();
      }
      const parsed: unknown = JSON.parse(raw);
      return Array.isArray(parsed) ? new Set(parsed.filter((v) => typeof v === 'string')) : new Set();
    } catch {
      return new Set();
    }
  }

  private persist(ids: Set<string>): void {
    try {
      this.document.defaultView?.localStorage.setItem(STORAGE_KEY, JSON.stringify([...ids]));
    } catch {
      /* localStorage unavailable — ignore */
    }
  }
}
