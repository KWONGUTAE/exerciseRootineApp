import { useNavigation, useRoute } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import { Dimensions, Pressable, StyleSheet, View } from 'react-native';
import { PRIMARY, WHITE } from '../../../colors';
import { Text } from 'react-native';
import { useState } from 'react';
import TrackList from '../../../components/PostList/Running/TrackList';
import MachineList from '../../../components/PostList/Running/MachineList';
import RiversideOrBeachList from '../../../components/PostList/Running/RiversideOrBeachList';
import EctList from '../../../components/PostList/Running/EctList';

const SelectDetailedRunningScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { day, selectedDay, DayForUseEffects } = route.params;

  const [Track, setTrack] = useState(true);
  const [Machine, setMachine] = useState(false);
  const [RiversideOrBeach, setRiversideOrBeach] = useState(false);
  const [Ect, setEct] = useState(false);

  const handleNavigateToSelectExerciseOfTimeAndWeightScreen = () => {
    navigation.navigate(MainRoutes.SELECT_EXERCISE_NUMBER_OF_TIME_AND_WEIGHT, {
      day,
      selectedDay,
      DayForUseEffects,
    });
  };

  const handleNavigateToMakeOwnHealthMovementScreen = () => {
    navigation.navigate(MainRoutes.MAKE_OWN_RUNNING_MOVEMENT);
  };

  const handleTrackTrueRestFalse = () => {
    setTrack(true);
    setMachine(false);
    setRiversideOrBeach(false);
    setEct(false);
  };
  const handleMachineTrueRestFalse = () => {
    setTrack(false);
    setMachine(true);
    setRiversideOrBeach(false);
    setEct(false);
  };
  const handleRiversideOrBeachTrueRestFalse = () => {
    setTrack(false);
    setMachine(false);
    setRiversideOrBeach(true);
    setEct(false);
  };
  const handleEctTrueRestFalse = () => {
    setTrack(false);
    setMachine(false);
    setRiversideOrBeach(false);
    setEct(true);
  };

  return (
    <View style={styles.container}>
      <View style={styles.selectBodyPartContainer}>
        <Pressable onPress={handleTrackTrueRestFalse}>
          {Track ? (
            <View
              style={[styles.selectBodyPartView, styles.selectBodyPartViewTrue]}
            >
              <Text style={styles.selectBodyPartText}>트랙</Text>
            </View>
          ) : (
            <View style={styles.selectBodyPartView}>
              <Text>트랙</Text>
            </View>
          )}
        </Pressable>
        <Pressable onPress={handleMachineTrueRestFalse}>
          {Machine ? (
            <View
              style={[styles.selectBodyPartView, styles.selectBodyPartViewTrue]}
            >
              <Text style={styles.selectBodyPartText}>러닝머신</Text>
            </View>
          ) : (
            <View style={styles.selectBodyPartView}>
              <Text>러닝머신</Text>
            </View>
          )}
        </Pressable>
        <Pressable onPress={handleRiversideOrBeachTrueRestFalse}>
          {RiversideOrBeach ? (
            <View
              style={[styles.selectBodyPartView, styles.selectBodyPartViewTrue]}
            >
              <Text style={styles.selectBodyPartText}>강변 및 해변</Text>
            </View>
          ) : (
            <View style={styles.selectBodyPartView}>
              <Text>강변 및 해변</Text>
            </View>
          )}
        </Pressable>
        <Pressable onPress={handleEctTrueRestFalse}>
          {Ect ? (
            <View
              style={[styles.selectBodyPartView, styles.selectBodyPartViewTrue]}
            >
              <Text style={styles.selectBodyPartText}>기타</Text>
            </View>
          ) : (
            <View style={styles.selectBodyPartView}>
              <Text>기타</Text>
            </View>
          )}
        </Pressable>
      </View>
      <View style={styles.healthContainer}>
        {Track && <TrackList />}
        {Machine && <MachineList />}
        {RiversideOrBeach && <RiversideOrBeachList />}
        {Ect && <EctList />}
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
    width: (imageWidth - 40) / 4.5,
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

export default SelectDetailedRunningScreen;
