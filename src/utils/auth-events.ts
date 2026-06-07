type AuthEventHandler = () => void;

class AuthEventEmitter {
  private handlers: AuthEventHandler[] = [];

  on(handler: AuthEventHandler) {
    this.handlers.push(handler);
    return () => this.off(handler);
  }

  off(handler: AuthEventHandler) {
    this.handlers = this.handlers.filter((h) => h !== handler);
  }

  emit() {
    this.handlers.forEach((handler) => handler());
  }
}

export const authEvents = new AuthEventEmitter();

export function emitUnauthorized() {
  authEvents.emit();
}
