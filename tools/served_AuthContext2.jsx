import { createHotContext as __vite__createHotContext } from "/@vite/client";import.meta.hot = __vite__createHotContext("/src/contexts/AuthContext.jsx");import __vite__cjsImport0_react_jsxDevRuntime from "/node_modules/.vite/deps/react_jsx-dev-runtime.js?v=5ad5150e"; const jsxDEV = __vite__cjsImport0_react_jsxDevRuntime["jsxDEV"];
import RefreshRuntime from "/@react-refresh";
let prevRefreshReg;
let prevRefreshSig;
if (import.meta.hot) {
  if (!window.__vite_plugin_react_preamble_installed__) {
    throw new Error("@vitejs/plugin-react can't detect preamble. Something is wrong. See https://github.com/vitejs/vite-plugin-react/pull/11#discussion_r430879201");
  }
  prevRefreshReg = window.$RefreshReg$;
  prevRefreshSig = window.$RefreshSig$;
  window.$RefreshReg$ = (type, id) => {
    RefreshRuntime.register(type, "D:/new-download/katyayani/frontend/src/contexts/AuthContext.jsx " + id);
  };
  window.$RefreshSig$ = RefreshRuntime.createSignatureFunctionForTransform;
}
var _s = $RefreshSig$(), _s2 = $RefreshSig$();
import __vite__cjsImport3_react from "/node_modules/.vite/deps/react.js?v=5ad5150e"; const React = __vite__cjsImport3_react.__esModule ? __vite__cjsImport3_react.default : __vite__cjsImport3_react; const createContext = __vite__cjsImport3_react["createContext"]; const useContext = __vite__cjsImport3_react["useContext"]; const useState = __vite__cjsImport3_react["useState"]; const useEffect = __vite__cjsImport3_react["useEffect"];
const API = import.meta?.env?.VITE_API_BASE || "http://localhost:3002/api";
const AuthContext = createContext(null);
export function AuthProvider({
  children
}) {
  _s();
  const [token, setToken] = useState(() => localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    try {
      const u = localStorage.getItem("user");
      return u ? JSON.parse(u) : null;
    } catch (e) {
      return null;
    }
  });
  useEffect(() => {
    if (token)
      localStorage.setItem("token", token);
    else
      localStorage.removeItem("token");
  }, [token]);
  useEffect(() => {
    if (user)
      localStorage.setItem("user", JSON.stringify(user));
    else
      localStorage.removeItem("user");
  }, [user]);
  const login = async ({
    email,
    password
  }) => {
    const res = await fetch(`${API}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password
      })
    });
    if (!res.ok)
      throw new Error("Login failed");
    const data = await res.json();
    setToken(data.token);
    setUser(data.user);
    return data;
  };
  const register = async ({
    email,
    password,
    name
  }) => {
    const res = await fetch(`${API}/auth/register`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email,
        password,
        name
      })
    });
    if (!res.ok)
      throw new Error("Register failed");
    const data = await res.json();
    setToken(data.token);
    setUser(data.user);
    return data;
  };
  const logout = () => {
    setToken(null);
    setUser(null);
  };
  const authFetch = (path, opts = {}) => {
    const headers = {
      "Content-Type": "application/json",
      ...opts.headers || {}
    };
    if (token)
      headers["Authorization"] = `Bearer ${token}`;
    return fetch(`${API}${path}`, {
      ...opts,
      headers
    });
  };
  return /* @__PURE__ */ jsxDEV(AuthContext.Provider, { value: {
    user,
    token,
    login,
    register,
    logout,
    authFetch
  }, children }, void 0, false, {
    fileName: "D:/new-download/katyayani/frontend/src/contexts/AuthContext.jsx",
    lineNumber: 82,
    columnNumber: 10
  }, this);
}
_s(AuthProvider, "xdM7fwmPe5GKEV24WmncyGEViYs=");
_c = AuthProvider;
export const useAuth = () => {
  _s2();
  return useContext(AuthContext);
};
_s2(useAuth, "gDsCjeeItUuvgOWf1v4qoK9RF6k=");
var _c;
$RefreshReg$(_c, "AuthProvider");
if (import.meta.hot) {
  window.$RefreshReg$ = prevRefreshReg;
  window.$RefreshSig$ = prevRefreshSig;
  RefreshRuntime.__hmr_import(import.meta.url).then((currentExports) => {
    RefreshRuntime.registerExportsForReactRefresh("D:/new-download/katyayani/frontend/src/contexts/AuthContext.jsx", currentExports);
    import.meta.hot.accept((nextExports) => {
      if (!nextExports)
        return;
      const invalidateMessage = RefreshRuntime.validateRefreshBoundaryAndEnqueueUpdate(currentExports, nextExports);
      if (invalidateMessage)
        import.meta.hot.invalidate(invalidateMessage);
    });
  });
}

//# sourceMappingURL=data:application/json;base64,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LE1BQU0sR0FBR3pCLEdBQUcsR0FBR3FDLElBQUksSUFBSTtBQUFBLE1BQUUsR0FBR0M7QUFBQUEsTUFBTVg7QUFBQUEsSUFBUSxDQUFDO0FBQUEsRUFDcEQ7QUFFQSxTQUFPLHVCQUFDLFlBQVksVUFBWixFQUFxQixPQUFPO0FBQUEsSUFBRWY7QUFBQUEsSUFBTUo7QUFBQUEsSUFBT2E7QUFBQUEsSUFBT1k7QUFBQUEsSUFBVUU7QUFBQUEsSUFBUUM7QUFBQUEsRUFBVSxHQUFJOUIsWUFBbkY7QUFBQTtBQUFBO0FBQUE7QUFBQSxTQUE0RjtBQUNyRztBQUFDQyxHQTlDZUYsY0FBWTtBQUFBa0MsS0FBWmxDO0FBZ0RULGFBQU1tQyxVQUFVQSxNQUFBO0FBQUFDLE1BQUE7QUFBQSxTQUFNNUMsV0FBV08sV0FBVztBQUFDO0FBQUFxQyxJQUF2Q0QsU0FBTztBQUFBLElBQUFEO0FBQUFHLGFBQUFILElBQUEiLCJuYW1lcyI6WyJSZWFjdCIsImNyZWF0ZUNvbnRleHQiLCJ1c2VDb250ZXh0IiwidXNlU3RhdGUiLCJ1c2VFZmZlY3QiLCJBUEkiLCJpbXBvcnQiLCJlbnYiLCJWSVRFX0FQSV9CQVNFIiwiQXV0aENvbnRleHQiLCJBdXRoUHJvdmlkZXIiLCJjaGlsZHJlbiIsIl9zIiwidG9rZW4iLCJzZXRUb2tlbiIsImxvY2FsU3RvcmFnZSIsImdldEl0ZW0iLCJ1c2VyIiwic2V0VXNlciIsInUiLCJKU09OIiwicGFyc2UiLCJlIiwic2V0SXRlbSIsInJlbW92ZUl0ZW0iLCJzdHJpbmdpZnkiLCJsb2dpbiIsImVtYWlsIiwicGFzc3dvcmQiLCJyZXMiLCJmZXRjaCIsIm1ldGhvZCIsImhlYWRlcnMiLCJib2R5Iiwib2siLCJFcnJvciIsImRhdGEiLCJqc29uIiwicmVnaXN0ZXIiLCJuYW1lIiwibG9nb3V0IiwiYXV0aEZldGNoIiwicGF0aCIsIm9wdHMiLCJfYyIsInVzZUF1dGgiLCJfczIiLCIkUmVmcmVzaFJlZyQiXSwic291cmNlcyI6WyJBdXRoQ29udGV4dC5qc3giXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IFJlYWN0LCB7IGNyZWF0ZUNvbnRleHQsIHVzZUNvbnRleHQsIHVzZVN0YXRlLCB1c2VFZmZlY3QgfSBmcm9tICdyZWFjdCdcclxuXHJcbmNvbnN0IEFQSSA9IGltcG9ydC5tZXRhPy5lbnY/LlZJVEVfQVBJX0JBU0UgfHwgJ2h0dHA6Ly9sb2NhbGhvc3Q6MzAwMi9hcGknXHJcblxyXG5jb25zdCBBdXRoQ29udGV4dCA9IGNyZWF0ZUNvbnRleHQobnVsbClcclxuXHJcbmV4cG9ydCBmdW5jdGlvbiBBdXRoUHJvdmlkZXIoeyBjaGlsZHJlbiB9KSB7XHJcbiAgY29uc3QgW3Rva2VuLCBzZXRUb2tlbl0gPSB1c2VTdGF0ZSgoKSA9PiBsb2NhbFN0b3JhZ2UuZ2V0SXRlbSgndG9rZW4nKSlcclxuICBjb25zdCBbdXNlciwgc2V0VXNlcl0gPSB1c2VTdGF0ZSgoKSA9PiB7XHJcbiAgICB0cnkge1xyXG4gICAgICBjb25zdCB1ID0gbG9jYWxTdG9yYWdlLmdldEl0ZW0oJ3VzZXInKVxyXG4gICAgICByZXR1cm4gdSA/IEpTT04ucGFyc2UodSkgOiBudWxsXHJcbiAgICB9IGNhdGNoIChlKSB7IHJldHVybiBudWxsIH1cclxuICB9KVxyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKHRva2VuKSBsb2NhbFN0b3JhZ2Uuc2V0SXRlbSgndG9rZW4nLCB0b2tlbilcclxuICAgIGVsc2UgbG9jYWxTdG9yYWdlLnJlbW92ZUl0ZW0oJ3Rva2VuJylcclxuICB9LCBbdG9rZW5dKVxyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgaWYgKHVzZXIpIGxvY2FsU3RvcmFnZS5zZXRJdGVtKCd1c2VyJywgSlNPTi5zdHJpbmdpZnkodXNlcikpXHJcbiAgICBlbHNlIGxvY2FsU3RvcmFnZS5yZW1vdmVJdGVtKCd1c2VyJylcclxuICB9LCBbdXNlcl0pXHJcblxyXG4gIGNvbnN0IGxvZ2luID0gYXN5bmMgKHsgZW1haWwsIHBhc3N3b3JkIH0pID0+IHtcclxuICAgIGNvbnN0IHJlcyA9IGF3YWl0IGZldGNoKGAke0FQSX0vYXV0aC9sb2dpbmAsIHsgbWV0aG9kOiAnUE9TVCcsIGhlYWRlcnM6IHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJyB9LCBib2R5OiBKU09OLnN0cmluZ2lmeSh7IGVtYWlsLCBwYXNzd29yZCB9KSB9KVxyXG4gICAgaWYgKCFyZXMub2spIHRocm93IG5ldyBFcnJvcignTG9naW4gZmFpbGVkJylcclxuICAgIGNvbnN0IGRhdGEgPSBhd2FpdCByZXMuanNvbigpXHJcbiAgICBzZXRUb2tlbihkYXRhLnRva2VuKVxyXG4gICAgc2V0VXNlcihkYXRhLnVzZXIpXHJcbiAgICByZXR1cm4gZGF0YVxyXG4gIH1cclxuXHJcbiAgY29uc3QgcmVnaXN0ZXIgPSBhc3luYyAoeyBlbWFpbCwgcGFzc3dvcmQsIG5hbWUgfSkgPT4ge1xyXG4gICAgY29uc3QgcmVzID0gYXdhaXQgZmV0Y2goYCR7QVBJfS9hdXRoL3JlZ2lzdGVyYCwgeyBtZXRob2Q6ICdQT1NUJywgaGVhZGVyczogeyAnQ29udGVudC1UeXBlJzogJ2FwcGxpY2F0aW9uL2pzb24nIH0sIGJvZHk6IEpTT04uc3RyaW5naWZ5KHsgZW1haWwsIHBhc3N3b3JkLCBuYW1lIH0pIH0pXHJcbiAgICBpZiAoIXJlcy5vaykgdGhyb3cgbmV3IEVycm9yKCdSZWdpc3RlciBmYWlsZWQnKVxyXG4gICAgY29uc3QgZGF0YSA9IGF3YWl0IHJlcy5qc29uKClcclxuICAgIHNldFRva2VuKGRhdGEudG9rZW4pXHJcbiAgICBzZXRVc2VyKGRhdGEudXNlcilcclxuICAgIHJldHVybiBkYXRhXHJcbiAgfVxyXG5cclxuICBjb25zdCBsb2dvdXQgPSAoKSA9PiB7IHNldFRva2VuKG51bGwpOyBzZXRVc2VyKG51bGwpIH1cclxuXHJcbiAgY29uc3QgYXV0aEZldGNoID0gKHBhdGgsIG9wdHMgPSB7fSkgPT4ge1xyXG4gICAgY29uc3QgaGVhZGVycyA9IHsgJ0NvbnRlbnQtVHlwZSc6ICdhcHBsaWNhdGlvbi9qc29uJywgLi4uKG9wdHMuaGVhZGVycyB8fCB7fSkgfVxyXG4gICAgaWYgKHRva2VuKSBoZWFkZXJzWydBdXRob3JpemF0aW9uJ10gPSBgQmVhcmVyICR7dG9rZW59YFxyXG4gICAgcmV0dXJuIGZldGNoKGAke0FQSX0ke3BhdGh9YCwgeyAuLi5vcHRzLCBoZWFkZXJzIH0pXHJcbiAgfVxyXG5cclxuICByZXR1cm4gPEF1dGhDb250ZXh0LlByb3ZpZGVyIHZhbHVlPXt7IHVzZXIsIHRva2VuLCBsb2dpbiwgcmVnaXN0ZXIsIGxvZ291dCwgYXV0aEZldGNoIH19PntjaGlsZHJlbn08L0F1dGhDb250ZXh0LlByb3ZpZGVyPlxyXG59XHJcblxyXG5leHBvcnQgY29uc3QgdXNlQXV0aCA9ICgpID0+IHVzZUNvbnRleHQoQXV0aENvbnRleHQpXHJcbiJdLCJmaWxlIjoiRDovbmV3LWRvd25sb2FkL2thdHlheWFuaS9mcm9udGVuZC9zcmMvY29udGV4dHMvQXV0aENvbnRleHQuanN4In0=