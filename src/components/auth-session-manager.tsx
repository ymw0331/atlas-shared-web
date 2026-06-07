"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import ConfirmModal from "./confirm-modal";
import AlertModal from "./alert-modal";
import { useAuth } from "../contexts/auth-context";
import { authEvents } from "../utils/auth-events";
import { tokenExpiresWithin } from "../utils/token-utils";
import { postWithAuth } from "../utils/api_utils";
import { IDENTITY_API_BASE } from "../lib/config";

export interface AuthSessionManagerProps {
  checkIntervalMinutes?: number;
  warningThresholdMinutes?: number;
  idleThresholdMinutes?: number;
  loginPath?: string;
}

export default function AuthSessionManager({
  checkIntervalMinutes = 4,
  warningThresholdMinutes = 4,
  idleThresholdMinutes = 4,
  loginPath = "/identity/auth/login",
}: AuthSessionManagerProps) {
  const [showExpiredModal, setShowExpiredModal] = useState(false);
  const [showExpiringModal, setShowExpiringModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { accessToken, isAuthenticated, setToken, removeToken } = useAuth();
  const lastActivityRef = useRef<number>(Date.now());

  // Track user clicks
  useEffect(() => {
    const handleActivity = () => {
      lastActivityRef.current = Date.now();
    };
    window.addEventListener("click", handleActivity);
    return () => window.removeEventListener("click", handleActivity);
  }, []);

  // Check if user was active within idle threshold
  const isUserActive = useCallback(() => {
    const idleTime = Date.now() - lastActivityRef.current;
    return idleTime < idleThresholdMinutes * 60 * 1000;
  }, [idleThresholdMinutes]);

  // Handle 401 errors
  useEffect(() => {
    return authEvents.on(() => setShowExpiredModal(true));
  }, []);

  const redirectToLogin = useCallback(() => {
    removeToken();
    location.href = loginPath;
  }, [removeToken, loginPath]);

  // Silent token renewal (no UI feedback)
  const renewToken = useCallback(async () => {
    try {
      const response = await postWithAuth(
        `${IDENTITY_API_BASE}/identity/auth/extend-token`,
        {}
      );
      if (response.ok) {
        const data = await response.json();
        setToken(data.access_token);
      }
    } catch (error) {
      console.error("Failed to renew token:", error);
    }
  }, [setToken]);

  // Proactive expiration check
  const checkExpiration = useCallback(() => {
    if (!accessToken || !isAuthenticated) {
      return;
    }

    // Already expired - redirect immediately
    const isExpired = tokenExpiresWithin(accessToken, 0);
    if (isExpired) {
      redirectToLogin();
      return;
    }

    // Expiring soon
    const isExpiringSoon = tokenExpiresWithin(accessToken, warningThresholdMinutes);
    if (isExpiringSoon) {
      const userActive = isUserActive();
      if (userActive) {
        // User active - auto renew silently
        renewToken();
      } else {
        // User idle - show popup
        setShowExpiringModal(true);
      }
    }
  }, [accessToken, isAuthenticated, warningThresholdMinutes, redirectToLogin, isUserActive, renewToken]);

  useEffect(() => {
    if (!isAuthenticated) {
      return;
    }
    checkExpiration();
    const interval = setInterval(
      checkExpiration,
      checkIntervalMinutes * 60 * 1000
    );
    return () => clearInterval(interval);
  }, [isAuthenticated, checkExpiration, checkIntervalMinutes]);

  const handleExpiredClose = () => {
    setShowExpiredModal(false);
    redirectToLogin();
  };

  const handleExtend = async () => {
    setIsLoading(true);
    try {
      const response = await postWithAuth(
        `${IDENTITY_API_BASE}/identity/auth/extend-token`,
        {}
      );
      if (response.ok) {
        const data = await response.json();
        setToken(data.access_token);
        setShowExpiringModal(false);
      }
    } catch (error) {
      console.error("Failed to extend session:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignOff = () => {
    setShowExpiringModal(false);
    redirectToLogin();
  };

  return (
    <>
      <AlertModal
        isOpen={showExpiredModal}
        onClose={handleExpiredClose}
        title="Session Expired"
        message="Your session has expired. Please log in again."
        buttonText="OK"
      />

      <ConfirmModal
        isOpen={showExpiringModal}
        onClose={handleSignOff}
        onConfirm={handleExtend}
        title="Session Expiring"
        message="Your session is about to expire. Would you like to extend your session?"
        confirmText="Extend Session"
        cancelText="Sign Off"
        isLoading={isLoading}
      />
    </>
  );
}
