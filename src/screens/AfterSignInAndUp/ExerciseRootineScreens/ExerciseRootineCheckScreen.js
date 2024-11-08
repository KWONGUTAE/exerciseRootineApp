import React, { useState } from 'react';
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
import { AntDesign } from '@expo/vector-icons';
import FastImage from '../../../components/FastImage';
import { BLACK, GRAY, PRIMARY } from '../../../colors';

const ExerciseRootineCheckScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { selectedDay } = route.params;
  //const imageWidth = Dimensions.get('window').width;

  // 개별적인 상태를 관리할 useState 훅 추가

  // 셋트수에 맞게 버튼이 생성 되어야 하고, 운동 수에 맞게 버튼이 움직어야 한다. 지금은 운동 수가 고정이 되어있어서 아래 운동 버튼을 눌러도 가장 위의 버튼이 움직임.
  const successButtonStatesArray = [];
  const failButtonStatesArray = [];
  console.log(successButtonStatesArray, failButtonStatesArray);
  for (let i = 0; i < selectedDay.combinedExercises.length; i++) {
    successButtonStatesArray.push(
      useState(Array(selectedDay.combinedExercises[i].setCount).fill(false))
    );
    failButtonStatesArray.push(
      useState(Array(selectedDay.combinedExercises[i].setCount).fill(false))
    );
  }

  // 각 useState 훅을 개별적으로 추출하여 사용할 수 있도록 변형
  const successButtonStates = successButtonStatesArray.map(([state]) => state);
  const setSuccessButtonStatesArray = successButtonStatesArray.map(
    ([, setState]) => setState
  );
  const failButtonStates = failButtonStatesArray.map(([state]) => state);
  const setFailButtonStatesArray = failButtonStatesArray.map(
    ([, setState]) => setState
  );

  const handleNavigateToFinishExerciseScreen = () => {
    navigation.navigate(MainRoutes.FINISH_EXERCISE);
  };

  const renderButtons = (
    count,
    buttonStates,
    setButtonStates,
    iconName,
    iconAltName
  ) => {
    return Array.from({ length: count }, (_, index) => (
      <Pressable
        key={index}
        onPress={() => {
          setButtonStates((prevStates) => {
            const newStates = [...prevStates];
            newStates[index] = !newStates[index];
            return newStates;
          });
        }}
      >
        {buttonStates[index] ? (
          <AntDesign name={iconAltName} size={24} color={BLACK} />
        ) : (
          <AntDesign name={iconName} size={24} color={BLACK} />
        )}
      </Pressable>
    ));
  };

  return (
    <ScrollView style={{ flex: 1 }}>
      {selectedDay.combinedExercises.map((day, index) => (
        <View key={index} style={styles.pressable}>
          <View
            style={{
              backgroundColor: GRAY.MORE_LIGHT,
              marginTop: 10,
              marginHorizontal: 10,
              padding: 10,
              borderRadius: 15,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <View>
                <FastImage
                  source={{ uri: day.ExercisePhoto[0].uri }}
                  style={styles.ExercisePhoto}
                />
              </View>
              <View style={{ paddingLeft: 10 }}>
                <Text style={{ fontSize: 20, lineHeight: 25 }}>
                  {day.ExerciseTitle}
                </Text>
                <Text style={{ lineHeight: 20 }}>
                  {day.ExerciseExplanation}
                </Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <View style={{ flex: 2 }}>
                {day.weights.map((weight, weightIndex) => (
                  <Text key={weightIndex}>{weight}kg</Text>
                ))}
              </View>
              <View style={{ flex: 2 }}>
                {day.numbers.map((number, numberIndex) => (
                  <Text key={numberIndex}>{number}개</Text>
                ))}
              </View>
              <View style={{ flex: 1 }}>
                {renderButtons(
                  day.setCount,
                  successButtonStates[index].slice(
                    index * day.setCount,
                    index * day.setCount + day.setCount
                  ),
                  setSuccessButtonStates,
                  'checkcircleo',
                  'checkcircle'
                )}
              </View>
              <View style={{ flex: 1 }}>
                {renderButtons(
                  day.setCount,
                  failButtonStates.slice(
                    index * day.setCount,
                    index * day.setCount + day.setCount
                  ),
                  setFailButtonStates,
                  'closecircleo',
                  'closecircle'
                )}
              </View>
            </View>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const imageWidth = Dimensions.get('window').width;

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
  imageView: {
    flex: 1,
  },
  ExercisePhoto: {
    width: imageWidth / 5.5,
    borderRadius: 999,
    borderColor: PRIMARY.DEFAULT,
    height: imageWidth / 5.5,
  },
  pressable: {
    marginBottom: 10,
  },
});

export default ExerciseRootineCheckScreen;
