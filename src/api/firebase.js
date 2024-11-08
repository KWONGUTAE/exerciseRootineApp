import { initializeApp } from 'firebase/app';
import { firebaseConfig } from '../../env';
import { initializeAuth, getReactNativePersistence } from 'firebase/auth';
import AsyncStorage from '@react-native-async-storage/async-storage'; // AsyncStorage 가져오기

export const initFirebase = () => {
  try {
    const app = initializeApp(firebaseConfig);
    initializeAuth(app, {
      persistence: getReactNativePersistence(AsyncStorage), // AsyncStorage를 persistence로 제공
    });
    return app;
  } catch (e) {
    // 오류 처리
  }
};
