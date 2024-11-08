import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WHITE } from '../colors';
import AppDescriptionScreen from '../screens/BeforeSignInAndUp/AppDescriptionScreen';
import PersonalInformationConsentScreen from '../screens/BeforeSignInAndUp/PersonalInformationConsentScreen';
import SelectSignInSignUp from '../screens/BeforeSignInAndUp/SelectSignInSignUp';
import SignInScreen from '../screens/BeforeSignInAndUp/SignInScreen';
import SignUpScreen from '../screens/BeforeSignInAndUp/SignUpScreen';
import { AuthRoutes } from './routes';

const Stack = createNativeStackNavigator();

const AuthStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: WHITE },
        headerShown: false,
      }}
    >
      <Stack.Screen
        name={AuthRoutes.APP_DESCRIPTION}
        component={AppDescriptionScreen}
      />
      <Stack.Screen name={AuthRoutes.SIGN_IN} component={SignInScreen} />
      <Stack.Screen name={AuthRoutes.SIGN_UP} component={SignUpScreen} />
      <Stack.Screen
        name={AuthRoutes.SELECT_SIGN_IN_SIGN_UP}
        component={SelectSignInSignUp}
      />
      <Stack.Screen
        name={AuthRoutes.PERSONAL_INFORMATION_CONSENT}
        component={PersonalInformationConsentScreen}
      />
    </Stack.Navigator>
  );
};

export default AuthStack;
