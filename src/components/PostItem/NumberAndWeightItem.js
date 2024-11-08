import { useEffect, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Dimensions,
  TextInput,
  Alert,
} from 'react-native';
import { GRAY, WHITE, PRIMARY } from '../../colors';
import FastImage from '../FastImage';
import PropTypes from 'prop-types';
import { updateSelectDetailedExerciseWithWeightEctAndDay } from '../../api/post';
import { useUserState } from '../../contexts/UserContext';

const NumberAndWeightItem = ({ NumberAndWeight, day, save }) => {
  const [user] = useUserState();
  const ExerciseItemsId = NumberAndWeight.id;
  const [weights, setWeights] = useState(
    Array(NumberAndWeight.setCount).fill(0)
  );
  const [numbers, setNumbers] = useState(
    Array(NumberAndWeight.setCount).fill(0)
  );
  const [seconds, setSeconds] = useState(
    Array(NumberAndWeight.setCount).fill(0)
  );
  const [km, setKm] = useState(Array(NumberAndWeight.setCount).fill(0));

  useEffect(() => {
    if (save) {
      const updateData = async () => {
        try {
          await updateSelectDetailedExerciseWithWeightEctAndDay(
            user.uid,
            ExerciseItemsId,
            day,
            weights,
            numbers,
            seconds,
            km
          );
          // 업데이트가 완료되면 moveData() 호출
        } catch (e) {
          Alert.alert('세부 운동 업데이트 실패', e.message);
        }
      };
      updateData();
    }
  }, [save]);

  const handleWeightChange = (index, value) => {
    const newWeights = [...weights];
    newWeights[index] = value;
    setWeights(newWeights);
  };

  const handleNumberChange = (index, value) => {
    const newNumbers = [...numbers];
    newNumbers[index] = value;
    setNumbers(newNumbers);
  };

  const handleSecondChange = (index, value) => {
    const newSeconds = [...seconds];
    newSeconds[index] = value;
    setSeconds(newSeconds);
  };

  const handleKmChange = (index, value) => {
    const newKms = [...km];
    newKms[index] = value;
    setKm(newKms);
  };

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: GRAY.MORE_LIGHT,
        },
      ]}
    >
      <>
        <Pressable style={styles.pressableView}>
          <View style={styles.imageView}>
            <FastImage
              source={{ uri: NumberAndWeight.ExercisePhoto[0].uri }}
              style={styles.ExercisePhoto}
            />
          </View>

          <View style={styles.textsView}>
            <Text style={styles.ExerciseTitle}>
              {NumberAndWeight.ExerciseTitle}
            </Text>
            <Text style={styles.ExerciseExplanation}>
              {NumberAndWeight.ExerciseExplanation}
            </Text>
          </View>
        </Pressable>
        <View style={styles.buttonsView}>
          {['Health', 'Crossfit', 'HomeTraining'].includes(
            NumberAndWeight.ExerciseEvent
          ) && (
            <>
              {Array.from({ length: NumberAndWeight.setCount }).map(
                (_, index) => (
                  <>
                    <Text>{index + 1}세트</Text>
                    <View key={index} style={styles.inputContainer}>
                      <View style={{ flexDirection: 'row' }}>
                        <TextInput
                          keyboardType="numeric"
                          value={numbers[index].toString()}
                          onChangeText={(text) =>
                            handleNumberChange(index, text)
                          }
                          maxLength={3}
                          style={styles.input}
                          returnKeyType="done"
                          autoCapitalize="none"
                          autoCorrect={false}
                          textContentType="none"
                        />
                        <Text>회</Text>
                      </View>
                      <View style={{ flexDirection: 'row' }}>
                        <TextInput
                          keyboardType="numeric"
                          value={weights[index].toString()}
                          onChangeText={(text) =>
                            handleWeightChange(index, text)
                          }
                          maxLength={3}
                          style={styles.input}
                          returnKeyType="done"
                          autoCapitalize="none"
                          autoCorrect={false}
                          textContentType="none"
                        />
                        <Text>kg</Text>
                      </View>
                    </View>
                  </>
                )
              )}
            </>
          )}
          {['Pilates', 'Yoga'].includes(NumberAndWeight.ExerciseEvent) && (
            <>
              {Array.from({ length: NumberAndWeight.setCount }).map(
                (_, index) => (
                  <>
                    <Text>{index + 1}세트</Text>
                    <View key={index} style={styles.inputContainer}>
                      <View style={{ flexDirection: 'row' }}>
                        <TextInput
                          keyboardType="numeric"
                          value={numbers[index].toString()}
                          onChangeText={(text) =>
                            handleNumberChange(index, text)
                          }
                          maxLength={3}
                          style={styles.input}
                          returnKeyType="done"
                          autoCapitalize="none"
                          autoCorrect={false}
                          textContentType="none"
                        />
                        <Text>회</Text>
                      </View>
                      <View style={{ flexDirection: 'row' }}>
                        <TextInput
                          keyboardType="numeric"
                          value={seconds[index].toString()}
                          onChangeText={(text) =>
                            handleSecondChange(index, text)
                          }
                          maxLength={3}
                          style={styles.input}
                          returnKeyType="done"
                          autoCapitalize="none"
                          autoCorrect={false}
                          textContentType="none"
                        />
                        <Text>초</Text>
                      </View>
                    </View>
                  </>
                )
              )}
            </>
          )}
          {NumberAndWeight.ExerciseEvent === 'Running' && (
            <>
              {Array.from({ length: NumberAndWeight.setCount }).map(
                (_, index) => (
                  <>
                    <Text>{index + 1}세트</Text>
                    <View key={index} style={styles.inputContainer}>
                      <View style={{ flexDirection: 'row' }}>
                        <TextInput
                          keyboardType="numeric"
                          value={km[index].toString()}
                          onChangeText={(text) => handleKmChange(index, text)}
                          maxLength={3}
                          style={styles.input}
                          returnKeyType="done"
                          autoCapitalize="none"
                          autoCorrect={false}
                          textContentType="none"
                        />
                        <Text>km</Text>
                      </View>
                    </View>
                  </>
                )
              )}
            </>
          )}
        </View>
      </>
    </View>
  );
};

NumberAndWeightItem.propTypes = {
  NumberAndWeight: PropTypes.object.isRequired,
  day: PropTypes.number.isRequired,
  save: PropTypes.bool.isRequired,
};

const imageWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    backgroundColor: WHITE,
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    flex: 1,
    paddingVertical: 10,
    borderRadius: 15,
    margin: 10,
    marginVertical: 5,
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
  textsView: {
    justifyContent: 'space-evenly',
    flex: 2.3,
  },
  buttonsView: {
    justifyContent: 'space-evenly',
    flex: 1,
  },
  ExerciseTitle: {
    fontSize: 18,
    fontWeight: '500',
    paddingHorizontal: 15,
  },
  ExerciseExplanation: {
    fontSize: 12,
    paddingHorizontal: 15,
  },
  pressableView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 2,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  input: {
    paddingHorizontal: 10,
    paddingBottom: 10,
    paddingTop: 10,
    borderWidth: 1,
    borderRadius: 5,
    marginRight: 5,
  },
});

export default NumberAndWeightItem;
