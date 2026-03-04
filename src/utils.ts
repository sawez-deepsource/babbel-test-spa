// Utility functions for SPA

// Babbel has @typescript-eslint/consistent-type-definitions: off
type ApiResponse<T> = {
  data: T;
  error: string | null;
  timestamp: number;
};

// Babbel has @typescript-eslint/no-misused-promises: ["error", { checksVoidReturn: false }]
// This pattern is valid — async onClick handler
export function createClickHandler(
  action: () => Promise<void>
): () => Promise<void> {
  return async () => {
    try {
      await action();
    } catch (err) {
      console.error("Action failed:", err);
    }
  };
}

// Babbel has @typescript-eslint/naming-convention for typeLike: PascalCase
interface UserProfile {
  displayName: string;
  email: string;
  avatarUrl: string | null;
}

// Babbel has import/extensions: ["error", "always", { ignorePackages: true, pattern: {...} }]
// Babbel has import/group-exports: off
export function formatUser(profile: UserProfile): string {
  return `${profile.displayName} (${profile.email})`;
}

// Babbel has import/no-default-export: off in src/** overrides
export function parseResponse<T>(raw: unknown): ApiResponse<T> {
  const response = raw as ApiResponse<T>;
  return {
    ...response,
    timestamp: Date.now(),
  };
}

// Babbel has camelcase: off in src/** overrides
export function format_currency(amount: number, currency_code: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency_code,
  }).format(amount);
}

// Babbel has @typescript-eslint/no-unused-vars with argsIgnorePattern: ^_
export function processItems<T>(
  items: T[],
  _options: Record<string, unknown>
): T[] {
  return [...items];
}

// Babbel has max-classes-per-file: off
class EventBus {
  private listeners: Map<string, Array<(...args: unknown[]) => void>> =
    new Map();

  on(event: string, handler: (...args: unknown[]) => void): void {
    const handlers = this.listeners.get(event) ?? [];
    handlers.push(handler);
    this.listeners.set(event, handlers);
  }

  emit(event: string, ...args: unknown[]): void {
    const handlers = this.listeners.get(event) ?? [];
    handlers.forEach((h) => h(...args));
  }
}

class Logger {
  log(message: string): void {
    console.log(`[${new Date().toISOString()}] ${message}`);
  }
}

export { EventBus, Logger };
