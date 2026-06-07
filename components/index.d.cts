import * as react_jsx_runtime from 'react/jsx-runtime';
import { H as History } from '../history-BSLUbLc4.cjs';

declare function ThemeToggle(): react_jsx_runtime.JSX.Element;

interface NavbarLogoBrandProps {
    /** Link href when clicking the logo */
    href?: string;
    /** Logo width in pixels */
    width?: number;
    /** Logo height in pixels */
    height?: number;
}
declare function NavbarLogoBrand({ href, width, height, }: NavbarLogoBrandProps): react_jsx_runtime.JSX.Element;

interface ConfirmModalProps {
    isOpen: boolean;
    onClose: () => void;
    onConfirm: () => void;
    title: string;
    message: string;
    confirmText?: string;
    cancelText?: string;
    confirmColor?: "primary" | "success" | "warning" | "danger";
    isLoading?: boolean;
}
declare function ConfirmModal({ isOpen, onClose, onConfirm, title, message, confirmText, cancelText, confirmColor, isLoading, }: ConfirmModalProps): react_jsx_runtime.JSX.Element;

interface AlertModalProps {
    isOpen: boolean;
    onClose: () => void;
    title: string;
    message: string;
    buttonText?: string;
    buttonColor?: "primary" | "success" | "warning" | "danger";
}
declare function AlertModal({ isOpen, onClose, title, message, buttonText, buttonColor, }: AlertModalProps): react_jsx_runtime.JSX.Element;

interface Step {
    id: number;
    label: string;
    description?: string;
}
interface StepperProps {
    steps: Step[];
    currentStep: number;
    showFinalStep?: boolean;
}
declare function Stepper({ steps, currentStep, showFinalStep }: StepperProps): react_jsx_runtime.JSX.Element;

interface QuantityInputProps {
    value: number;
    onChange: (value: number) => void;
    min?: number;
    max?: number;
    disabled?: boolean;
}
declare function QuantityInput({ value, onChange, min, max, disabled, }: QuantityInputProps): react_jsx_runtime.JSX.Element;

interface HistoryTableProps {
    history: History[];
    loading: boolean;
    emptyMessage?: string;
}
declare function HistoryTable({ history, loading, emptyMessage, }: HistoryTableProps): react_jsx_runtime.JSX.Element;

interface NavbarUserMenuUser {
    user_name: string;
}
interface NavbarUserMenuProps {
    user?: NavbarUserMenuUser | null;
    loginPath?: string;
    changePasswordPath?: string;
    logoutPath?: string;
}
declare function NavbarUserMenu({ user, loginPath, changePasswordPath, logoutPath, }: NavbarUserMenuProps): react_jsx_runtime.JSX.Element;

interface AuthSessionManagerProps {
    checkIntervalMinutes?: number;
    warningThresholdMinutes?: number;
    idleThresholdMinutes?: number;
    loginPath?: string;
}
declare function AuthSessionManager({ checkIntervalMinutes, warningThresholdMinutes, idleThresholdMinutes, loginPath, }: AuthSessionManagerProps): react_jsx_runtime.JSX.Element;

interface ConfigsPageProps {
    apiEndpoint: string;
}
declare function ConfigsPage({ apiEndpoint }: ConfigsPageProps): react_jsx_runtime.JSX.Element;

export { AlertModal, type AlertModalProps, AuthSessionManager, type AuthSessionManagerProps, ConfigsPage, type ConfigsPageProps, ConfirmModal, type ConfirmModalProps, HistoryTable, type HistoryTableProps, NavbarLogoBrand, type NavbarLogoBrandProps, NavbarUserMenu, type NavbarUserMenuProps, QuantityInput, type QuantityInputProps, type Step, Stepper, type StepperProps, ThemeToggle };
