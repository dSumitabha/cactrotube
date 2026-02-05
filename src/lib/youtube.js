import { google } from 'googleapis';

const auth = new google.auth.OAuth2(
  process.env.GOOGLE_CLIENT_ID,
  process.env.GOOGLE_CLIENT_SECRET,
  "https://developers.google.com/oauthplayground"
);

auth.setCredentials({ refresh_token: process.env.YOUTUBE_REFRESH_TOKEN });

export const youtube = google.youtube({ version: 'v3', auth });