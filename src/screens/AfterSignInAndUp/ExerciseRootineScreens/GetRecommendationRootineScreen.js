import { useNavigation } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import { StyleSheet, View } from 'react-native';
import Button from '../../../components/Button';

const GetRecommendationRootineScreen = () => {
  const navigation = useNavigation();

  const handleNavigateToExerciseRootineExplanationFromRecommandationScreen =
    () => {
      navigation.navigate(
        MainRoutes.EXERCISE_ROOTINE_EXPLANATION_FROM_RECOMMANDATION
      );
    };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button
        styles={{
          container: styles.customButtonContainer,
          button: styles.customButton,
          title: styles.customButtonTitle,
        }}
        title="루틴1"
        onPress={
          handleNavigateToExerciseRootineExplanationFromRecommandationScreen
        }
      ></Button>
      <Button
        styles={{
          container: styles.customButtonContainer,
          button: styles.customButton,
          title: styles.customButtonTitle,
        }}
        title="루틴2"
        onPress={
          handleNavigateToExerciseRootineExplanationFromRecommandationScreen
        }
      ></Button>
      <Button
        styles={{
          container: styles.customButtonContainer,
          button: styles.customButton,
          title: styles.customButtonTitle,
        }}
        title="루틴3"
        onPress={
          handleNavigateToExerciseRootineExplanationFromRecommandationScreen
        }
      ></Button>
      <Button
        styles={{
          container: styles.customButtonContainer,
          button: styles.customButton,
          title: styles.customButtonTitle,
        }}
        title="루틴4"
        onPress={
          handleNavigateToExerciseRootineExplanationFromRecommandationScreen
        }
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

export default GetRecommendationRootineScreen;
