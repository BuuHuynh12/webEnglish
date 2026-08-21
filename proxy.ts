import { auth, isSessionActive } from "@/auth";

export const proxy = auth((req) => {
  const isLoggedIn = isSessionActive(req.auth);
  const isLoginPage = req.nextUrl.pathname === "/login";

  if (!isLoggedIn && !isLoginPage) {
    const url = new URL("/login", req.nextUrl.origin);
    if (req.auth) url.searchParams.set("reason", "expired");
    return Response.redirect(url);
  }

  if (isLoggedIn && isLoginPage) {
    return Response.redirect(new URL("/", req.nextUrl.origin));
  }
});

export const config = {
  // api/video, api/progress tự xác thực bên trong route (trả 401 thay vì redirect, phù hợp cho fetch/<video>).
  matcher: ["/((?!_next/static|_next/image|favicon.ico|api/auth|api/video|api/progress).*)"],
};
