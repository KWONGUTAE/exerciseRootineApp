import { useNavigation } from '@react-navigation/native';
import SafeInputView from '../../components/SafeInputView';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import TextButton from '../../components/TextButton';
import { AuthRoutes } from '../../navigations/routes';

const AppDescriptionScreen = () => {
  const navigation = useNavigation();

  const handleNavigate = () => {
    navigation.navigate(AuthRoutes.SELECT_SIGN_IN_SIGN_UP);
  };

  return (
    <SafeInputView>
      <StatusBar style="light" />
      <View style={styles.container}>
        <TextButton
          title="건너뛰기"
          onPress={handleNavigate}
          styles={{
            button: styles.textButton, // custom style for the button
            title: styles.textButtonTitle, // custom style for the title
          }}
          hitSlop={20} // custom hitSlop
        />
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

export default AppDescriptionScreen;
