import { useNavigation } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import { StyleSheet, View } from 'react-native';
import Button from '../../../components/Button';

const NewExerciseRootineScreen = () => {
  const navigation = useNavigation();

  const handleNavigateToGetRecommendationRootineScreen = () => {
    navigation.navigate(MainRoutes.GET_RECOMMENDATION_ROOTINE);
  };
  const handleNavigateToMakeExerciseRootineScreen = () => {
    navigation.navigate(MainRoutes.MAKE_EXERCISE_ROOTINE);
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button
        styles={{
          container: styles.customButtonContainer,
          button: styles.customButton,
          title: styles.customButtonTitle,
        }}
        title="루틴 추천받기"
        onPress={handleNavigateToGetRecommendationRootineScreen}
      ></Button>
      <Button
        styles={{
          container: styles.customButtonContainer,
          button: styles.customButton,
          title: styles.customButtonTitle,
        }}
        title="루틴 직접 만들기"
        onPress={handleNavigateToMakeExerciseRootineScreen}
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

export default NewExerciseRootineScreen;
