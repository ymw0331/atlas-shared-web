'use strict';

var react = require('react');
var react$1 = require('@heroui/react');
var jsxRuntime = require('react/jsx-runtime');

// src/contexts/auth-context.tsx
var AuthContext = react.createContext(void 0);
function parseJwt(token) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64).split("").map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2)).join("")
    );
    const payload = JSON.parse(jsonPayload);
    return {
      user_id: payload.user_id || "",
      user_name: payload.user_name || "",
      user_status: payload.user_status || "",
      internal: payload.internal ?? false,
      client_id: payload.client_id || "",
      client_name: payload.client_name || "",
      client_group_id: payload.client_group_id || "",
      client_group_name: payload.client_group_name || "",
      roles: payload.roles || {}
    };
  } catch {
    return null;
  }
}
function AuthProvider({ children }) {
  const [user, setUser] = react.useState(null);
  const [accessToken, setAccessToken] = react.useState(null);
  const [isLoading, setIsLoading] = react.useState(true);
  const [isAuthenticated, setIsAuthenticated] = react.useState(false);
  react.useEffect(() => {
    try {
      const token = sessionStorage.getItem("access_token");
      if (token) {
        const parsedUser = parseJwt(token);
        if (parsedUser) {
          setAccessToken(token);
          setUser(parsedUser);
          setIsAuthenticated(true);
        } else {
          sessionStorage.removeItem("access_token");
        }
      }
    } catch (error) {
      console.error("Error in AuthProvider:", error);
    } finally {
      setIsLoading(false);
    }
  }, []);
  const setToken = (token) => {
    const parsedUser = parseJwt(token);
    if (parsedUser) {
      sessionStorage.setItem("access_token", token);
      setAccessToken(token);
      setUser(parsedUser);
      setIsAuthenticated(true);
    }
  };
  const removeToken = () => {
    sessionStorage.removeItem("access_token");
    setAccessToken(null);
    setUser(null);
    setIsAuthenticated(false);
  };
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntime.jsx("div", { className: "flex items-center justify-center h-screen", children: /* @__PURE__ */ jsxRuntime.jsx(react$1.Spinner, { size: "lg" }) });
  }
  return /* @__PURE__ */ jsxRuntime.jsx(
    AuthContext.Provider,
    {
      value: {
        user,
        accessToken,
        isLoading,
        isAuthenticated,
        setToken,
        removeToken
      },
      children
    }
  );
}
function useAuth() {
  const context = react.useContext(AuthContext);
  if (context === void 0) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

exports.AuthProvider = AuthProvider;
exports.useAuth = useAuth;
//# sourceMappingURL=index.cjs.map
//# sourceMappingURL=index.cjs.map