import { useNavigation, useRoute } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import { Dimensions, Pressable, StyleSheet, View } from 'react-native';
import { PRIMARY, WHITE } from '../../../colors';
import { Text } from 'react-native';
import { useState } from 'react';
import ChestList from '../../../components/PostList/Health/ChestList';
import BackList from '../../../components/PostList/Health/BackList';
import ShoulderList from '../../../components/PostList/Health/ShoulderList';
import ArmList from '../../../components/PostList/Health/ArmList';
import LegList from '../../../components/PostList/Health/LegList';
import CoreList from '../../../components/PostList/Health/CoreList';
//import AntDesign from 'react-native-vector-icons/AntDesign';

const SelectDetailedHealthScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const {
    day,
    selectedDay,
    DayForUseEffects,
    furniture,
    goBackChest,
    goBackBack,
    goBackShoulder,
    goBackArm,
    goBackLeg,
    goBackCore,
  } = route.params;

  const [Chest, setChest] = useState(
    goBackChest == undefined ? true : goBackChest
  );
  const [Back, setBack] = useState(
    goBackBack == undefined ? false : goBackBack
  );
  const [Shoulder, setShoulder] = useState(
    goBackShoulder == undefined ? false : goBackShoulder
  );
  const [Arm, setArm] = useState(goBackArm == undefined ? false : goBackArm);
  const [Leg, setLeg] = useState(goBackLeg == undefined ? false : goBackLeg);
  const [Core, setCore] = useState(
    goBackCore == undefined ? false : goBackCore
  );

  const handleNavigateToSelectExerciseOfTimeAndWeightScreen = () => {
    navigation.navigate(MainRoutes.SELECT_EXERCISE_NUMBER_OF_TIME_AND_WEIGHT, {
      day,
      selectedDay,
      DayForUseEffects,
    });
  };

  const handleNavigateToMakeOwnHealthMovementScreen = () => {
    navigation.navigate(MainRoutes.MAKE_OWN_HEALTH_MOVEMENT);
  };

  {
    /*const handleNavigateToChooseFurnitureHealthScreen = () => {
    navigation.navigate(MainRoutes.CHOOSE_FURNITURE_HEALTH, {
      Chest,
      Back,
      Shoulder,
      Arm,
      Leg,
      Core,
    });
  };*/
  }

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
      {/**       <View style={styles.horizontalScrollViewStyle}>
        <Pressable onPress={handleNavigateToChooseFurnitureHealthScreen}>
          <View style={styles.selectBodyPartView2}>
            <AntDesign name="filter" size={20} color="black" />
            <Text>조건</Text>
          </View>
        </Pressable>
      </View>*/}

      <View style={styles.healthContainer}>
        {Chest && (
          <ChestList furniture={furniture == undefined ? 'All' : furniture} />
        )}
        {Back && (
          <BackList furniture={furniture == undefined ? 'All' : furniture} />
        )}
        {Shoulder && (
          <ShoulderList
            furniture={furniture == undefined ? 'All' : furniture}
          />
        )}
        {Arm && (
          <ArmList furniture={furniture == undefined ? 'All' : furniture} />
        )}
        {Leg && (
          <LegList furniture={furniture == undefined ? 'All' : furniture} />
        )}
        {Core && (
          <CoreList furniture={furniture == undefined ? 'All' : furniture} />
        )}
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

export default SelectDetailedHealthScreen;
