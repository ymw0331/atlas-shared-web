export { AlertModal, AlertModalProps, AuthSessionManager, AuthSessionManagerProps, ConfigsPage, ConfigsPageProps, ConfirmModal, ConfirmModalProps, HistoryTable, HistoryTableProps, NavbarLogoBrand, NavbarLogoBrandProps, NavbarUserMenu, NavbarUserMenuProps, QuantityInput, QuantityInputProps, Step, Stepper, StepperProps, ThemeToggle } from './components/index.cjs';
export { IDENTITY_API_BASE, API_BASE, BADGE_BASE_CLASS, BADGE_DEFAULT_COLOR, BADGE_STATUS_COLORS, NETWORK_API_BASE, getStatusStyle } from './lib/index.cjs';
export { b as ActivityItem, A as AuditFields, a as ClientGroupRef, C as ClientRef, E as EntityStatusForm, H as History, c as HistoryForm } from './history-BSLUbLc4.cjs';
export { Document, DocumentForm, AtlasConfig, AtlasConfigForm, Remark, RemarkForm, User, UserForm } from './types/index.cjs';
export { AuthContextValue, AuthProvider, AuthUser, useAuth } from './contexts/index.cjs';
import 'react/jsx-runtime';
import 'react';

interface FetchOptions extends RequestInit {
    accessToken?: string | null;
}
declare function fetchWithAuth(url: string, options?: FetchOptions): Promise<Response>;
declare function getWithAuth(url: string, options?: FetchOptions): Promise<Response>;
declare function postWithAuth(url: string, body: unknown, options?: FetchOptions): Promise<Response>;
declare function putWithAuth(url: string, body: unknown, options?: FetchOptions): Promise<Response>;
declare function deleteWithAuth(url: string, options?: FetchOptions): Promise<Response>;

type AuthEventHandler = () => void;
declare class AuthEventEmitter {
    private handlers;
    on(handler: AuthEventHandler): () => void;
    off(handler: AuthEventHandler): void;
    emit(): void;
}
declare const authEvents: AuthEventEmitter;
declare function emitUnauthorized(): void;

declare function getTokenExpiration(token: string): number | null;
declare function tokenExpiresWithin(token: string, minutes: number): boolean;

export { type FetchOptions, authEvents, deleteWithAuth, emitUnauthorized, fetchWithAuth, getTokenExpiration, getWithAuth, postWithAuth, putWithAuth, tokenExpiresWithin };
