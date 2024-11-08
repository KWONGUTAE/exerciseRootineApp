import { useNavigation, useRoute } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import { Dimensions, Pressable, StyleSheet, View } from 'react-native';
import { PRIMARY, WHITE } from '../../../colors';
import { Text } from 'react-native';
import { useState } from 'react';
import ChestList from '../../../components/PostList/HomeTraining/ChestList';
import BackList from '../../../components/PostList/HomeTraining/BackList';
import ShoulderList from '../../../components/PostList/HomeTraining/ShoulderList';
import ArmList from '../../../components/PostList/HomeTraining/ArmList';
import LegList from '../../../components/PostList/HomeTraining/LegList';
import CoreList from '../../../components/PostList/HomeTraining/CoreList';

const SelectDetailedHomeTrainingScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { day, selectedDay, DayForUseEffects } = route.params;
  const [Chest, setChest] = useState(true);
  const [Back, setBack] = useState(false);
  const [Shoulder, setShoulder] = useState(false);
  const [Arm, setArm] = useState(false);
  const [Leg, setLeg] = useState(false);
  const [Core, setCore] = useState(false);

  const handleNavigateToSelectExerciseOfTimeAndWeightScreen = () => {
    navigation.navigate(MainRoutes.SELECT_EXERCISE_NUMBER_OF_TIME_AND_WEIGHT, {
      day,
      selectedDay,
      DayForUseEffects,
    });
  };

  const handleNavigateToMakeOwnHealthMovementScreen = () => {
    navigation.navigate(MainRoutes.MAKE_OWN_HOME_TRAINING_MOVEMENT);
  };

  const handleChestTrueRestFalse = () => {
    setChest(true);
    setBack(false);
    setShoulder(false);
    setArm(false);
    setLeg(false);
    setCore(false);
  };
  const handleBackTrueRestFalse = () => {
    setChest(false);
    setBack(true);
    setShoulder(false);
    setArm(false);
    setLeg(false);
    setCore(false);
  };
  const handleShoulderTrueRestFalse = () => {
    setChest(false);
    setBack(false);
    setShoulder(true);
    setArm(false);
    setLeg(false);
    setCore(false);
  };
  const handleArmTrueRestFalse = () => {
    setChest(false);
    setBack(false);
    setShoulder(false);
    setArm(true);
    setLeg(false);
    setCore(false);
  };
  const handleLegTrueRestFalse = () => {
    setChest(false);
    setBack(false);
    setShoulder(false);
    setArm(false);
    setLeg(true);
    setCore(false);
  };
  const handleCoreTrueRestFalse = () => {
    setChest(false);
    setBack(false);
    setShoulder(false);
    setArm(false);
    setLeg(false);
    setCore(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.selectBodyPartContainer}>
        <Pressable onPress={handleChestTrueRestFalse}>
          {Chest ? (
            <View
              style={[styles.selectBodyPartView, styles.selectBodyPartViewTrue]}
            >
              <Text style={styles.selectBodyPartText}>가슴</Text>
            </View>
          ) : (
            <View style={styles.selectBodyPartView}>
              <Text>가슴</Text>
            </View>
          )}
        </Pressable>
        <Pressable onPress={handleBackTrueRestFalse}>
          {Back ? (
            <View
              style={[styles.selectBodyPartView, styles.selectBodyPartViewTrue]}
            >
              <Text style={styles.selectBodyPartText}>등</Text>
            </View>
          ) : (
            <View style={styles.selectBodyPartView}>
              <Text>등</Text>
            </View>
          )}
        </Pressable>
        <Pressable onPress={handleShoulderTrueRestFalse}>
          {Shoulder ? (
            <View
              style={[styles.selectBodyPartView, styles.selectBodyPartViewTrue]}
            >
              <Text style={styles.selectBodyPartText}>어깨</Text>
            </View>
          ) : (
            <View style={styles.selectBodyPartView}>
              <Text>어깨</Text>
            </View>
          )}
        </Pressable>
        <Pressable onPress={handleArmTrueRestFalse}>
          {Arm ? (
            <View
              style={[styles.selectBodyPartView, styles.selectBodyPartViewTrue]}
            >
              <Text style={styles.selectBodyPartText}>팔</Text>
            </View>
          ) : (
            <View style={styles.selectBodyPartView}>
              <Text>팔</Text>
            </View>
          )}
        </Pressable>
        <Pressable onPress={handleLegTrueRestFalse}>
          {Leg ? (
            <View
              style={[styles.selectBodyPartView, styles.selectBodyPartViewTrue]}
            >
              <Text style={styles.selectBodyPartText}>하체</Text>
            </View>
          ) : (
            <View style={styles.selectBodyPartView}>
              <Text>하체</Text>
            </View>
          )}
        </Pressable>
        <Pressable onPress={handleCoreTrueRestFalse}>
          {Core ? (
            <View
              style={[styles.selectBodyPartView, styles.selectBodyPartViewTrue]}
            >
              <Text style={styles.selectBodyPartText}>복근</Text>
            </View>
          ) : (
            <View style={styles.selectBodyPartView}>
              <Text>복근</Text>
            </View>
          )}
        </Pressable>
      </View>
      <View style={styles.healthContainer}>
        {Chest && <ChestList />}
        {Back && <BackList />}
        {Shoulder && <ShoulderList />}
        {Arm && <ArmList />}
        {Leg && <LegList />}
        {Core && <CoreList />}
      </View>
      <View style={styles.BottomButtons}>
        <Pressable
          onPress={handleNavigateToMakeOwnHealthMovementScreen}
          style={[
            styles.customButtonContainer,
            styles.customButton,
            {
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            },
          ]}
        >
          <Text style={styles.customButtonTitle}>나만의 운동 만들기 </Text>
        </Pressable>
        <Pressable
          onPress={handleNavigateToSelectExerciseOfTimeAndWeightScreen}
          style={[
            styles.customButtonContainer2,
            styles.customButton2,
            {
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
            },
          ]}
        >
          <Text style={styles.customButtonTitle2}>다음</Text>
        </Pressable>
      </View>
    </View>
  );
};

const imageWidth = Dimensions.get('window').width;
//const imageHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: WHITE,
    paddingHorizontal: 0,
  },
  customButtonContainer: {
    // custom container style
    width: (imageWidth * 2) / 3 - 45,
    marginTop: 10,
    backgroundColor: PRIMARY.LIGHT,
    borderRadius: 30,
    height: imageWidth / 6.5,
  },
  customButtonTitle: {
    // custom title style
    color: 'white',
    fontSize: 18,
  },
  customButtonContainer2: {
    // custom container style
    width: (imageWidth * 1) / 3 - 45,
    marginTop: 10,
    backgroundColor: PRIMARY.DEFAULT,
    borderRadius: 30,
    height: imageWidth / 6.5,
  },

  customButtonTitle2: {
    // custom title style
    color: 'white',
    fontSize: 18,
  },
  imageStyle: {
    width: imageWidth / 4,
    borderRadius: 15,
    borderColor: PRIMARY.DEFAULT,
    height: imageWidth / 4,
    borderWidth: 1,
  },
  selectBodyPartView: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: (imageWidth - 40) / 7,
    borderRadius: 10,
    flex: 0.75,
  },
  selectBodyPartView2: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 0.75,
    borderRadius: 99,
    flexDirection: 'row',
    paddingHorizontal: 7.5,
  },
  selectBodyPartViewTrue: {
    backgroundColor: PRIMARY.DEFAULT,
    borderColor: PRIMARY.DEFAULT,
  },
  selectBodyPartText: {
    color: WHITE,
  },
  selectBodyPartTextFalse: {
    paddingHorizontal: 10,
  },

  healthContainer: {
    borderColor: PRIMARY.DEFAULT,
    flex: 9,
  },
  horizontalScrollViewStyle: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'flex-end',
    flex: 1,
  },
  BottomButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 40,
    flex: 1.75,
  },
  selectBodyPartContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    flex: 1,
    alignItems: 'center',
  },
});

export default SelectDetailedHomeTrainingScreen;
