import { useNavigation, useRoute } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Platform,
  Dimensions,
} from 'react-native';
import Button from '../../../components/Button';
import { BlurView } from 'expo-blur';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { PRIMARY, WHITE } from '../../../colors';
import { useState } from 'react';

const SelectBodyPartsScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { day, health, crossFit, homeTraining, running, pilates, yoga } =
    route.params;
  const [healthChest, setHealthChest] = useState(false);
  const [healthBack, setHealthBack] = useState(false);
  const [healthArm, setHealthArm] = useState(false);
  const [healthShoulder, setHealthShoulder] = useState(false);
  const [healthLeg, setHealthLeg] = useState(false);
  const [healthCore, setHealthCore] = useState(false);
  const [crossFitChest, setCrossFitChest] = useState(false);
  const [crossFitBack, setCrossFitBack] = useState(false);
  const [crossFitArm, setCrossFitArm] = useState(false);
  const [crossFitShoulder, setCrossFitShoulder] = useState(false);
  const [crossFitLeg, setCrossFitLeg] = useState(false);
  const [crossFitCore, setCrossFitCore] = useState(false);
  const [homeTrainingChest, setHomeTrainingChest] = useState(false);
  const [homeTrainingBack, setHomeTrainingBack] = useState(false);
  const [homeTrainingArm, setHomeTrainingArm] = useState(false);
  const [homeTrainingShoulder, setHomeTrainingShoulder] = useState(false);
  const [homeTrainingLeg, setHomeTrainingLeg] = useState(false);
  const [homeTrainingCore, setHomeTrainingCore] = useState(false);
  const [runningRunningMachine, setRunningRunningMachine] = useState(false);
  const [runningTrack, setRunningTrack] = useState(false);
  const [runningRiversideOrBeach, setRunningRiversideOrBeach] = useState(false);
  const [runningEtc, setRunningEtc] = useState(false);
  const [pilatesChest, setPilatesChest] = useState(false);
  const [pilatesBack, setPilatesBack] = useState(false);
  const [pilatesArm, setPilatesArm] = useState(false);
  const [pilatesShoulder, setPilatesShoulder] = useState(false);
  const [pilatesLeg, setPilatesLeg] = useState(false);
  const [pilatesCore, setPilatesCore] = useState(false);
  const [yogaChest, setYogaChest] = useState(false);
  const [yogaBack, setYogaBack] = useState(false);
  const [yogaArm, setYogaArm] = useState(false);
  const [yogaShoulder, setYogaShoulder] = useState(false);
  const [yogaLeg, setYogaLeg] = useState(false);
  const [yogaCore, setYogaCore] = useState(false);

  const handleNavigateToSelectDetailedExerciseScreen = () => {
    navigation.navigate(MainRoutes.SELECT_DETAILED_EXERCISE_TOP_TAB, {
      day,
      health,
      crossFit,
      homeTraining,
      running,
      pilates,
      yoga,
    });
  };

  return (
    <ScrollView>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 20,
          paddingVertical: 20,
          backgroundColor: '#F3F3F3',
        }}
      >
        {health && (
          <View>
            <Text style={styles.exerciseTitle}>헬스</Text>
            <View style={styles.exerciseBodyPartGroupView}>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setHealthChest(!healthChest)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthChest.png')}
                      style={styles.imageStyle}
                    />
                    {healthChest && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>가슴</Text>
                </Pressable>
                <Pressable
                  onPress={() => setHealthBack(!healthBack)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthBack.png')}
                      style={styles.imageStyle}
                    />
                    {healthBack && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>등</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setHealthArm(!healthArm)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthArm.png')}
                      style={styles.imageStyle}
                    />
                    {healthArm && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>팔</Text>
                </Pressable>
                <Pressable
                  onPress={() => setHealthShoulder(!healthShoulder)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthShoulder.png')}
                      style={styles.imageStyle}
                    />
                    {healthShoulder && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>어깨</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setHealthLeg(!healthLeg)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthLeg.png')}
                      style={styles.imageStyle}
                    />
                    {healthLeg && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>하체</Text>
                </Pressable>
                <Pressable
                  onPress={() => setHealthCore(!healthCore)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthCore.png')}
                      style={styles.imageStyle}
                    />
                    {healthCore && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>복근</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
        {crossFit && (
          <View>
            <Text style={styles.exerciseTitle}>크로스핏</Text>
            <View style={styles.exerciseBodyPartGroupView}>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setCrossFitChest(!crossFitChest)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthChest.png')}
                      style={styles.imageStyle}
                    />
                    {crossFitChest && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>가슴</Text>
                </Pressable>
                <Pressable
                  onPress={() => setCrossFitBack(!crossFitBack)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthBack.png')}
                      style={styles.imageStyle}
                    />
                    {crossFitBack && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>등</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setCrossFitArm(!crossFitArm)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthArm.png')}
                      style={styles.imageStyle}
                    />
                    {crossFitArm && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>팔</Text>
                </Pressable>
                <Pressable
                  onPress={() => setCrossFitShoulder(!crossFitShoulder)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthShoulder.png')}
                      style={styles.imageStyle}
                    />
                    {crossFitShoulder && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>어깨</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setCrossFitLeg(!crossFitLeg)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthLeg.png')}
                      style={styles.imageStyle}
                    />
                    {crossFitLeg && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>하체</Text>
                </Pressable>
                <Pressable
                  onPress={() => setCrossFitCore(!crossFitCore)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthCore.png')}
                      style={styles.imageStyle}
                    />
                    {crossFitCore && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>복근</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
        {homeTraining && (
          <View>
            <Text style={styles.exerciseTitle}>홈트레이닝</Text>
            <View style={styles.exerciseBodyPartGroupView}>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setHomeTrainingChest(!homeTrainingChest)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthChest.png')}
                      style={styles.imageStyle}
                    />
                    {homeTrainingChest && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>가슴</Text>
                </Pressable>
                <Pressable
                  onPress={() => setHomeTrainingBack(!homeTrainingBack)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthBack.png')}
                      style={styles.imageStyle}
                    />
                    {homeTrainingBack && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>등</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setHomeTrainingArm(!homeTrainingArm)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthArm.png')}
                      style={styles.imageStyle}
                    />
                    {homeTrainingArm && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>팔</Text>
                </Pressable>
                <Pressable
                  onPress={() => setHomeTrainingShoulder(!homeTrainingShoulder)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthShoulder.png')}
                      style={styles.imageStyle}
                    />
                    {homeTrainingShoulder && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>어깨</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setHomeTrainingLeg(!homeTrainingLeg)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthLeg.png')}
                      style={styles.imageStyle}
                    />
                    {homeTrainingLeg && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>하체</Text>
                </Pressable>
                <Pressable
                  onPress={() => setHomeTrainingCore(!homeTrainingCore)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthCore.png')}
                      style={styles.imageStyle}
                    />
                    {homeTrainingCore && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>복근</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
        {running && (
          <View>
            <Text style={styles.exerciseTitle}>러닝</Text>
            <View style={styles.exerciseBodyPartGroupView}>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() =>
                    setRunningRunningMachine(!runningRunningMachine)
                  }
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthChest.png')}
                      style={styles.imageStyle}
                    />
                    {runningRunningMachine && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>러닝 머신</Text>
                </Pressable>
                <Pressable
                  onPress={() => setRunningTrack(!runningTrack)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthBack.png')}
                      style={styles.imageStyle}
                    />
                    {runningTrack && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>트랙</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() =>
                    setRunningRiversideOrBeach(!runningRiversideOrBeach)
                  }
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthArm.png')}
                      style={styles.imageStyle}
                    />
                    {runningRiversideOrBeach && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>강변 및 해변</Text>
                </Pressable>
                <Pressable
                  onPress={() => setRunningEtc(!runningEtc)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthShoulder.png')}
                      style={styles.imageStyle}
                    />
                    {runningEtc && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>기타</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
        {pilates && (
          <View>
            <Text style={styles.exerciseTitle}>필라테스</Text>
            <View style={styles.exerciseBodyPartGroupView}>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setPilatesChest(!pilatesChest)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthChest.png')}
                      style={styles.imageStyle}
                    />
                    {pilatesChest && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>가슴</Text>
                </Pressable>
                <Pressable
                  onPress={() => setPilatesBack(!pilatesBack)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthBack.png')}
                      style={styles.imageStyle}
                    />
                    {pilatesBack && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>등</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setPilatesArm(!pilatesArm)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthArm.png')}
                      style={styles.imageStyle}
                    />
                    {pilatesArm && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>팔</Text>
                </Pressable>
                <Pressable
                  onPress={() => setPilatesShoulder(!pilatesShoulder)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthShoulder.png')}
                      style={styles.imageStyle}
                    />
                    {pilatesShoulder && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>어깨</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setPilatesLeg(!pilatesLeg)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthLeg.png')}
                      style={styles.imageStyle}
                    />
                    {pilatesLeg && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>하체</Text>
                </Pressable>
                <Pressable
                  onPress={() => setPilatesCore(!pilatesCore)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthCore.png')}
                      style={styles.imageStyle}
                    />
                    {pilatesCore && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>복근</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
        {yoga && (
          <View>
            <Text style={styles.exerciseTitle}>요가</Text>
            <View style={styles.exerciseBodyPartGroupView}>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setYogaChest(!yogaChest)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthChest.png')}
                      style={styles.imageStyle}
                    />
                    {yogaChest && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>가슴</Text>
                </Pressable>
                <Pressable
                  onPress={() => setYogaBack(!yogaBack)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthBack.png')}
                      style={styles.imageStyle}
                    />
                    {yogaBack && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>등</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setYogaArm(!yogaArm)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthArm.png')}
                      style={styles.imageStyle}
                    />
                    {yogaArm && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>팔</Text>
                </Pressable>
                <Pressable
                  onPress={() => setYogaShoulder(!yogaShoulder)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthShoulder.png')}
                      style={styles.imageStyle}
                    />
                    {yogaShoulder && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>어깨</Text>
                </Pressable>
              </View>
              <View style={styles.flexDirectionTwoParts}>
                <Pressable
                  onPress={() => setYogaLeg(!yogaLeg)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthLeg.png')}
                      style={styles.imageStyle}
                    />
                    {yogaLeg && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>하체</Text>
                </Pressable>
                <Pressable
                  onPress={() => setYogaCore(!yogaCore)}
                  style={styles.imageContainerStyle}
                >
                  <View style={styles.imageView}>
                    <Image
                      source={require('../../../../assets/healthCore.png')}
                      style={styles.imageStyle}
                    />
                    {yogaCore && (
                      <BlurView
                        style={[StyleSheet.absoluteFill, styles.checkIcon]}
                        intensity={Platform.select({ ios: 10, android: 50 })}
                      >
                        <MaterialCommunityIcons
                          name="check-circle"
                          size={50}
                          color={PRIMARY.DEFAULT}
                        />
                      </BlurView>
                    )}
                  </View>
                  <Text style={styles.text}>복근</Text>
                </Pressable>
              </View>
            </View>
          </View>
        )}
        <Button
          styles={{
            container: styles.customButtonContainer,
            button: styles.customButton,
            title: styles.customButtonTitle,
          }}
          title="다음"
          onPress={handleNavigateToSelectDetailedExerciseScreen}
        ></Button>
      </View>
    </ScrollView>
  );
};

const imageWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#EAEAEA',
  },
  customButtonContainer: {
    // custom container style
    marginTop: 40,
    marginBottom: 80,
  },
  customButton: {
    // custom button style
    backgroundColor: '#006400',
    borderRadius: 15,
  },
  customButtonTitle: {
    // custom title style
    color: 'white',
  },
  imageContainerStyle: {
    width: imageWidth / 2 - 20,
    height: imageWidth / 2 - 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  imageView: {
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
    borderRadius: 15, // 이 부분이 중요합니다.
    width: imageWidth / 2 - 42.5,
    height: imageWidth / 2 - 42.5,
    borderColor: PRIMARY.DEFAULT,
    borderWidth: 2.5,
  },
  checkIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    lineHeight: 25,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 16,
  },
  exerciseTitle: {
    fontSize: 20,
    fontWeight: '500',
    marginBottom: 10,
    marginLeft: 10,
  },
  exerciseBodyPartGroupView: {
    backgroundColor: WHITE,
    borderRadius: 15,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: '#EAEAEA',
    marginBottom: 50,
  },
  flexDirectionTwoParts: {
    flexDirection: 'row',
  },
});

export default SelectBodyPartsScreen;
