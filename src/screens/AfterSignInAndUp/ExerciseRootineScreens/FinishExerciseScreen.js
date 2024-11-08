import { MainRoutes } from '../../../navigations/routes';
import Button from '../../../components/Button';
import { StyleSheet, View } from 'react-native';
import { useNavigation } from '@react-navigation/native';

const FinishExerciseScreen = () => {
  const navigation = useNavigation();

  const handleNavigateToExerciseRootineExplanationScreen = () => {
    navigation.navigate(MainRoutes.EXERCISE_ROOTINE_EXPLANATION);
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button
        styles={{
          container: styles.customButtonContainer,
          button: styles.customButton,
          title: styles.customButtonTitle,
        }}
        title="저장"
        onPress={handleNavigateToExerciseRootineExplanationScreen}
      ></Button>
    </View>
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

export default FinishExerciseScreen;
