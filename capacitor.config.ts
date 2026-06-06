import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  // Tadi lo kurang tanda petik di akhir ini:
  appId: 'com.fridolin.studyflow', 
  appName: 'StudyFlow',
  webDir: 'www',
  server: {
    androidScheme: 'https'
  },
  plugins: {
    LocalNotifications: {
      smallIcon: 'ic_stat_icon_config_sample', 
      iconColor: '#488AFF',
      sound: 'beep.wav',
    },
  },
};

export default config;