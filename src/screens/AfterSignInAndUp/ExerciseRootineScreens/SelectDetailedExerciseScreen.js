import { useNavigation, useRoute } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import { Button, StyleSheet, View } from 'react-native';

const SelectDetailedExerciseScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {
    healthChest,
    healthBack,
    healthArm,
    healthShoulder,
    healthLeg,
    healthCore,
    crossFitChest,
    crossFitBack,
    crossFitArm,
    crossFitShoulder,
    crossFitLeg,
    crossFitCore,
    homeTrainingChest,
    homeTrainingBack,
    homeTrainingArm,
    homeTrainingShoulder,
    homeTrainingLeg,
    homeTrainingCore,
    runningRunningMachine,
    runningTrack,
    runningRiversideOrBeach,
    runningEtc,
    pilatesChest,
    pilatesBack,
    pilatesArm,
    pilatesShoulder,
    pilatesLeg,
    pilatesCore,
    yogaChest,
    yogaBack,
    yogaArm,
    yogaShoulder,
    yogaLeg,
    yogaCore,
  } = route.params;

  const handleNavigateToSelectExerciseOfTimeAndWeightScreen = () => {
    navigation.navigate(MainRoutes.SELECT_EXERCISE_NUMBER_OF_TIME_AND_WEIGHT);
  };

  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
      <Button
        styles={{
          container: styles.customButtonContainer,
          button: styles.customButton,
          title: styles.customButtonTitle,
        }}
        title="다음"
        onPress={handleNavigateToSelectExerciseOfTimeAndWeightScreen}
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

export default SelectDetailedExerciseScreen;
