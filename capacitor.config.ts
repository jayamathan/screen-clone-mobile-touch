
import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.10e542adf258467fa2b687a88f10df66',
  appName: 'screen-clone-mobile-touch',
  webDir: 'dist',
  server: {
    url: 'https://10e542ad-f258-467f-a2b6-87a88f10df66.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  ios: {
    contentInset: 'always',
  },
  android: {
    allowMixedContent: true,
  },
};

export default config;
