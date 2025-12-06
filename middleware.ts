import { auth } from '@/auth';

export default auth((req) => {
  const isLoggedIn = !!req.auth;
  const { pathname } = req.nextUrl;

  // Check if user is on dashboard
  const isOnDashboard = pathname.startsWith('/dashboard');

  // If user is authenticated
  if (isLoggedIn) {
    // Only allow access to dashboard routes
    if (!isOnDashboard) {
      // Redirect any other route to dashboard
      return Response.redirect(new URL('/dashboard', req.nextUrl));
    }
  }

  // If user is NOT authenticated
  if (!isLoggedIn) {
    // Redirect dashboard access to login
    if (isOnDashboard) {
      return Response.redirect(new URL('/', req.nextUrl));
    }
  }

  return undefined;
});

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico|templates).*)'],
};
