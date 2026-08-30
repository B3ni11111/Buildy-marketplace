import { defineAuth } from '@aws-amplify/backend';

export const auth = defineAuth({
  loginWith: {
    email: true,
    phone: true,
    externalProviders: {
      google: {
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      },
      callbackUrls: [
        'http://localhost:5173/auth/callback',
        'https://yourdomain.com/auth/callback',
      ],
      logoutUrls: [
        'http://localhost:5173/',
        'https://yourdomain.com/',
      ],
    },
  },
});
