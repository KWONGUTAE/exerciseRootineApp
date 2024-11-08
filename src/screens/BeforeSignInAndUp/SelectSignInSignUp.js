import { StatusBar } from 'expo-status-bar';
import SafeInputView from '../../components/SafeInputView';
import Button from '../../components/Button';
import { useNavigation } from '@react-navigation/native';
import { AuthRoutes } from '../../navigations/routes';
import { StyleSheet, View } from 'react-native';

const SelectSignInSignUp = () => {
  const navigation = useNavigation();

  const handleNavigateToSignIn = () => {
    navigation.navigate(AuthRoutes.SIGN_IN);
  };

  const handleNavigateToSignUp = () => {
    navigation.navigate(AuthRoutes.SIGN_UP);
  };

  return (
    <SafeInputView>
      <StatusBar style="light" />
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <Button
          styles={{
            container: styles.customButtonContainer,
            button: styles.customButton,
            title: styles.customButtonTitle,
          }}
          title="로그인"
          onPress={handleNavigateToSignIn}
        ></Button>
        <Button
          styles={{
            container: styles.customButtonContainer,
            button: styles.customButton,
            title: styles.customButtonTitle,
          }}
          title="회원가입"
          onPress={handleNavigateToSignUp}
        ></Button>
      </View>
    </SafeInputView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  customButtonContainer: {
    // custom container style
    marginTop: 20,
  },
  customButton: {
    // custom button style
    backgroundColor: 'purple',
  },
  customButtonTitle: {
    // custom title style
    color: 'white',
  },
});

export default SelectSignInSignUp;
