import { useNavigation } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import Button from '../../../components/Button';
import { StyleSheet, View } from 'react-native';

const ExerciseRootineExplanationFromRecommandation = () => {
  const navigation = useNavigation();

  const handleNavigateToMoreSeeMyExerciseRootineScreen = () => {
    navigation.navigate(MainRoutes.MORE_SEE_MY_EXERCISE_ROOTINE);
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button
        styles={{
          container: styles.customButtonContainer,
          button: styles.customButton,
          title: styles.customButtonTitle,
        }}
        title="추가하기"
        onPress={handleNavigateToMoreSeeMyExerciseRootineScreen}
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

export default ExerciseRootineExplanationFromRecommandation;
