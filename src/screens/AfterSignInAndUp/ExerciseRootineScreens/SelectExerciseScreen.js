import {
  Pressable,
  StyleSheet,
  View,
  Text,
  Dimensions,
  Image,
  Platform,
} from 'react-native';
import Button from '../../../components/Button';
import { MainRoutes } from '../../../navigations/routes';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useState } from 'react';
import { PRIMARY } from '../../../colors';
import { BlurView } from 'expo-blur';
import { MaterialCommunityIcons } from '@expo/vector-icons';

const SelectExerciseScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { day, selectedDay, DayForUseEffects } = route.params;
  const [health, setHealth] = useState(false);
  const [crossFit, setCrossFit] = useState(false);
  const [homeTraining, setHomeTraining] = useState(false);
  const [running, setRunnign] = useState(false);
  const [pilates, setPilates] = useState(false);
  const [yoga, setYoga] = useState(false);

  const handleNavigateToSelectDetailedExerciseTobTab = () => {
    navigation.navigate(MainRoutes.SELECT_DETAILED_EXERCISE_TOP_TAB, {
      day,
      selectedDay,
      DayForUseEffects,
      health,
      crossFit,
      homeTraining,
      running,
      pilates,
      yoga,
    });
  };

  const [, setViewHeight] = useState(0);

  const handleLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    setViewHeight(height);
  };

  return (
    <View
      onLayout={handleLayout}
      style={{
        flex: 1,
        paddingHorizontal: 20,
      }}
    >
      <View style={{ flexDirection: 'row', marginTop: 20 }}>
        <Pressable
          onPress={() => setHealth(!health)}
          style={styles.imageContainerStyle}
        >
          <View style={styles.imageView}>
            <Image
              source={require('../../../../assets/health.png')}
              style={styles.imageStyle}
            />
            {health && (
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
          <View>
            <Text style={styles.text}>헬스</Text>
          </View>
        </Pressable>
        <Pressable
          onPress={() => setCrossFit(!crossFit)}
          style={styles.imageContainerStyle}
        >
          <View style={styles.imageView}>
            <Image
              source={require('../../../../assets/crossFit.png')}
              style={styles.imageStyle}
            />
            {crossFit && (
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
          <View>
            <Text style={styles.text}>크로스핏</Text>
          </View>
        </Pressable>
      </View>
      <View style={{ flexDirection: 'row', marginTop: 20 }}>
        <Pressable
          onPress={() => setHomeTraining(!homeTraining)}
          style={styles.imageContainerStyle}
        >
          <View style={styles.imageView}>
            <Image
              source={require('../../../../assets/homeTraining.png')}
              style={styles.imageStyle}
            />
            {homeTraining && (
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
          <View>
            <Text style={styles.text}>홈트레이닝</Text>
          </View>
        </Pressable>
        <Pressable
          onPress={() => setRunnign(!running)}
          style={styles.imageContainerStyle}
        >
          <View style={styles.imageView}>
            <Image
              source={require('../../../../assets/running.png')}
              style={styles.imageStyle}
            />
            {running && (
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
          <View>
            <Text style={styles.text}>러닝</Text>
          </View>
        </Pressable>
      </View>
      <View style={{ flexDirection: 'row', marginTop: 20 }}>
        <Pressable
          onPress={() => setPilates(!pilates)}
          style={styles.imageContainerStyle}
        >
          <View style={styles.imageView}>
            <Image
              source={require('../../../../assets/pilates.png')}
              style={styles.imageStyle}
            />
            {pilates && (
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
          <View>
            <Text style={styles.text}>필라테스</Text>
          </View>
        </Pressable>
        <Pressable
          onPress={() => setYoga(!yoga)}
          style={styles.imageContainerStyle}
        >
          <View style={styles.imageView}>
            <Image
              source={require('../../../../assets/yoga.png')}
              style={styles.imageStyle}
            />
            {yoga && (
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
          <View>
            <Text style={styles.text}>요가</Text>
          </View>
        </Pressable>
      </View>

      <Button
        styles={{
          container: styles.saveButtonContainer,
          button: styles.saveButton,
          title: styles.saveButtonTitle,
        }}
        title="다음"
        onPress={handleNavigateToSelectDetailedExerciseTobTab}
      ></Button>
    </View>
  );
};
const imageWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveButtonContainer: {
    // custom container style
    marginTop: 40,
    marginBottom: 80,
  },
  saveButton: {
    // custom button style
    backgroundColor: '#006400',
    borderRadius: 15,
  },
  saveButtonTitle: {
    // custom title style
    color: 'white',
  },
  imageStyle: {
    width: imageWidth / 2 - 50,
    borderRadius: 999,
    borderColor: PRIMARY.DEFAULT,
    height: imageWidth / 2 - 50,
  },
  text: {
    lineHeight: 25,
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: 16,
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
    borderRadius: 999, // 이 부분이 중요합니다.
    width: imageWidth / 2 - 45,
    height: imageWidth / 2 - 45,
    borderColor: PRIMARY.DEFAULT,
    borderWidth: 5,
  },
  checkIcon: {
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default SelectExerciseScreen;
