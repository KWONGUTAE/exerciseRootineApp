import { useNavigation, useRoute } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import {
  Dimensions,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Button from '../../../components/Button';
import { useState } from 'react';
import { GRAY, PRIMARY } from '../../../colors';

const ChooseFurnitureHealthScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { Chest, Back, Shoulder, Arm, Leg, Core } = route.params;

  const goBackChest = Chest;
  const goBackBack = Back;
  const goBackShoulder = Shoulder;
  const goBackArm = Arm;
  const goBackLeg = Leg;
  const goBackCore = Core;

  const [All, setAll] = useState(true);
  const [Dumbbell, setDumbbell] = useState(false);
  const [Barbbell, setBarbbell] = useState(false);
  const [Cable, setCable] = useState(false);
  const [CableMachine, setCableMachine] = useState(false);
  const [DiskMachine, setDiskMachine] = useState(false);
  const [ect, setEct] = useState(false);
  const [furniture, setFurniture] = useState('All');

  const handleAllTrueRestFalse = () => {
    setAll(true);
    setDumbbell(false);
    setBarbbell(false);
    setCable(false);
    setCableMachine(false);
    setDiskMachine(false);
    setEct(false);
    setFurniture('All');
  };
  const handleDumbbellTrueRestFalse = () => {
    setAll(false);
    setDumbbell(true);
    setBarbbell(false);
    setCable(false);
    setCableMachine(false);
    setDiskMachine(false);
    setEct(false);
    setFurniture('Dumbbell');
  };
  const handleBarbbellTrueRestFalse = () => {
    setAll(false);
    setDumbbell(false);
    setBarbbell(true);
    setCable(false);
    setCableMachine(false);
    setDiskMachine(false);
    setEct(false);
    setFurniture('Barbbell');
  };
  const handleCableTrueRestFalse = () => {
    setAll(false);
    setDumbbell(false);
    setBarbbell(false);
    setCable(true);
    setCableMachine(false);
    setDiskMachine(false);
    setEct(false);
    setFurniture('Cable');
  };
  const handleCableMachineTrueRestFalse = () => {
    setAll(false);
    setDumbbell(false);
    setBarbbell(false);
    setCable(false);
    setCableMachine(true);
    setDiskMachine(false);
    setEct(false);
    setFurniture('CableMachine');
  };
  const handleDiskMachineTrueRestFalse = () => {
    setAll(false);
    setDumbbell(false);
    setBarbbell(false);
    setCable(false);
    setCableMachine(false);
    setDiskMachine(true);
    setEct(false);
    setFurniture('DiskMachine');
  };
  const handleEctTrueRestFalse = () => {
    setAll(false);
    setDumbbell(false);
    setBarbbell(false);
    setCable(false);
    setCableMachine(false);
    setDiskMachine(false);
    setEct(true);
    setFurniture('Ect');
  };

  const handleNavigateToSelectDetailedHealthScreen = () => {
    navigation.navigate(MainRoutes.SELECT_DETAILED_EXERCISE_TOP_TAB, {
      furniture,
      goBackChest,
      goBackBack,
      goBackShoulder,
      goBackArm,
      goBackLeg,
      goBackCore,
    });
  };

  return (
    <View style={{ flex: 1 }}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        style={{ flex: 1 }}
      >
        <View style={styles.horizontalScrollViewStyle}>
          <Pressable
            style={styles.furniturePressableStyle}
            onPress={handleAllTrueRestFalse}
          >
            {All ? (
              <View
                style={[
                  styles.selectBodyPartView2,
                  styles.selectBodyPartViewTrue,
                ]}
              >
                <Text style={styles.selectBodyPartText}>All</Text>
              </View>
            ) : (
              <View style={styles.selectBodyPartView2}>
                <Text style={styles.selectBodyPartTextFalse}>All</Text>
              </View>
            )}
          </Pressable>

          <Pressable
            style={styles.furniturePressableStyle}
            onPress={handleDumbbellTrueRestFalse}
          >
            {Dumbbell ? (
              <View
                style={[
                  styles.selectBodyPartView2,
                  styles.selectBodyPartViewTrue,
                ]}
              >
                <Text style={styles.selectBodyPartText}>덤벨</Text>
              </View>
            ) : (
              <View style={styles.selectBodyPartView2}>
                <Text style={styles.selectBodyPartTextFalse}>덤벨</Text>
              </View>
            )}
          </Pressable>
          <Pressable
            style={styles.furniturePressableStyle}
            onPress={handleBarbbellTrueRestFalse}
          >
            {Barbbell ? (
              <View
                style={[
                  styles.selectBodyPartView2,
                  styles.selectBodyPartViewTrue,
                ]}
              >
                <Text style={styles.selectBodyPartText}>바벨</Text>
              </View>
            ) : (
              <View style={styles.selectBodyPartView2}>
                <Text style={styles.selectBodyPartTextFalse}>바벨</Text>
              </View>
            )}
          </Pressable>
          <Pressable
            style={styles.furniturePressableStyle}
            onPress={handleCableTrueRestFalse}
          >
            {Cable ? (
              <View
                style={[
                  styles.selectBodyPartView2,
                  styles.selectBodyPartViewTrue,
                ]}
              >
                <Text style={styles.selectBodyPartText}>케이블</Text>
              </View>
            ) : (
              <View style={styles.selectBodyPartView2}>
                <Text style={styles.selectBodyPartTextFalse}>케이블</Text>
              </View>
            )}
          </Pressable>
          <Pressable
            style={styles.furniturePressableStyle}
            onPress={handleCableMachineTrueRestFalse}
          >
            {CableMachine ? (
              <View
                style={[
                  styles.selectBodyPartView2,
                  styles.selectBodyPartViewTrue,
                ]}
              >
                <Text style={styles.selectBodyPartText}>케이블 머신</Text>
              </View>
            ) : (
              <View style={styles.selectBodyPartView2}>
                <Text style={styles.selectBodyPartTextFalse}>케이블 머신</Text>
              </View>
            )}
          </Pressable>
          <Pressable
            style={styles.furniturePressableStyle}
            onPress={handleDiskMachineTrueRestFalse}
          >
            {DiskMachine ? (
              <View
                style={[
                  styles.selectBodyPartView2,
                  styles.selectBodyPartViewTrue,
                ]}
              >
                <Text style={styles.selectBodyPartText}>원판 머신</Text>
              </View>
            ) : (
              <View style={styles.selectBodyPartView2}>
                <Text style={styles.selectBodyPartTextFalse}>원판 머신</Text>
              </View>
            )}
          </Pressable>
          <Pressable onPress={handleEctTrueRestFalse}>
            {ect ? (
              <View
                style={[
                  styles.selectBodyPartView2,
                  styles.selectBodyPartViewTrue,
                ]}
              >
                <Text style={styles.selectBodyPartText}>기타</Text>
              </View>
            ) : (
              <View style={styles.selectBodyPartView2}>
                <Text style={styles.selectBodyPartTextFalse}>기타</Text>
              </View>
            )}
          </Pressable>
        </View>
      </ScrollView>
      <View style={{ flex: 0.15, paddingHorizontal: 20, marginTop: 20 }}>
        <Button
          styles={{
            container: styles.customButtonContainer,
            button: styles.customButton,
            title: styles.customButtonTitle,
          }}
          title="운동 찾기"
          onPress={handleNavigateToSelectDetailedHealthScreen}
        ></Button>
      </View>
    </View>
  );
};

//const imageWidth = Dimensions.get('window').width;
const imageHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  customButtonContainer: {},
  customButton: {
    // custom button style
    backgroundColor: PRIMARY.DEFAULT,
    borderRadius: 20,
  },
  customButtonTitle: {
    // custom title style
    color: 'white',
    paddingVertical: 0,
  },
  furniturePressableStyle: {},
  horizontalScrollViewStyle: { padding: 20 },
  selectBodyPartView2: {
    justifyContent: 'center',
    height: imageHeight / 10,
    borderRadius: 20,
    marginBottom: 20,
    backgroundColor: GRAY.MORE_LIGHT,
  },
  selectBodyPartViewTrue: {
    backgroundColor: GRAY.MORE_LIGHT,
    borderWidth: 3,
    borderColor: PRIMARY.DEFAULT,
  },
  selectBodyPartText: {
    paddingHorizontal: 20,
    fontSize: 18,
  },
  selectBodyPartTextFalse: {
    paddingHorizontal: 20,
    fontSize: 18,
  },
});

export default ChooseFurnitureHealthScreen;
