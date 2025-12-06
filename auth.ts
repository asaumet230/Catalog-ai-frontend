import NextAuth from 'next-auth';
import Google from 'next-auth/providers/google';
// import Facebook from 'next-auth/providers/facebook'; // Deshabilitado temporalmente
import Credentials from 'next-auth/providers/credentials';
import { authConfig } from './auth.config';

export const { handlers, signIn, signOut, auth } = NextAuth({
  ...authConfig,
  providers: [
    Google({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),
    // Facebook deshabilitado temporalmente - pendiente políticas de privacidad
    // Facebook({
    //   clientId: process.env.FACEBOOK_CLIENT_ID,
    //   clientSecret: process.env.FACEBOOK_CLIENT_SECRET,
    // }),
    Credentials({
      name: 'credentials',
      credentials: {
        email: { label: 'Email', type: 'email' },
        password: { label: 'Password', type: 'password' },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

        try {
          // Call your backend API for authentication
          const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/login`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
            },
            body: JSON.stringify({
              email: credentials.email,
              password: credentials.password,
            }),
          });

          if (!response.ok) {
            return null;
          }

          const data = await response.json();

          // Return user object with token
          if (data.user && data.token) {
            return {
              id: data.user._id || data.user.id,
              email: data.user.email,
              name: data.user.name,
              token: data.token,
            };
          }

          return null;
        } catch (error) {
          console.error('Auth error:', error);
          return null;
        }
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user, account, profile }) {
      // Initial sign in
      if (account && user) {
        // Si es login con OAuth (Google), sincronizar con backend
        if (account.provider === 'google') {
          try {
            const response = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/auth/sync-oauth`, {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                email: user.email,
                name: user.name,
                provider: account.provider,
                providerId: account.providerAccountId,
                image: user.image,
              }),
            });

            if (response.ok) {
              const data = await response.json();
              // Usar el token del backend si está disponible
              return {
                ...token,
                accessToken: data.token || account.access_token,
                userId: data.user?._id || data.user?.id || user.id,
              };
            }
          } catch (error) {
            console.error('Error syncing OAuth user:', error);
          }
        }

        return {
          ...token,
          accessToken: user.token || account.access_token,
          userId: user.id,
        };
      }
      return token;
    },
    async session({ session, token }) {
      // Add custom fields to session
      session.user.id = token.userId as string;
      session.accessToken = token.accessToken as string;
      return session;
    },
  },
  session: {
    strategy: 'jwt',
  },
});
