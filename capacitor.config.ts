import type { CapacitorConfig } from '@capacitor/cli';

// يطابق إعداد النسخة المنشورة (بلا CapacitorHttp ولا Updater) حتى لا يتغيّر سلوك الشبكة ولا مكان البيانات المحفوظة
const config: CapacitorConfig = {
  appId: 'com.naseem.islamic',
  appName: 'روافد',
  webDir: 'dist',
};

export default config;
