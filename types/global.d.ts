type IntercomCommand = 'boot' | 'shutdown' | 'update' | 'show' | 'hide' | 'showMessages' | 'showNewMessage' | 'onShow' | 'onHide' | 'onUnreadCountChange';

interface IntercomSettings {
  app_id?: string;
  name?: string;
  email?: string;
  user_id?: string;
  [key: string]: unknown;
}

type Intercom = {
  (command: 'boot', settings: IntercomSettings): void;
  (command: 'update', settings?: IntercomSettings): void;
  (command: 'show' | 'hide' | 'shutdown' | 'showMessages'): void;
  (command: 'showNewMessage', message?: string): void;
  (command: IntercomCommand, ...args: unknown[]): void;
};

declare global {
  interface Window {
    Intercom?: Intercom;
    intercomSettings?: IntercomSettings;
  }
}

export {};
