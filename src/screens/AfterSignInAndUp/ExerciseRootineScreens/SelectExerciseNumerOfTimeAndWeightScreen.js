import { useNavigation, useRoute } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import { Alert, StyleSheet, View } from 'react-native';
import Button from '../../../components/Button';
import NumberAndWeightList from '../../../components/PostList/NumberAndWeightList';
import { useEffect, useState } from 'react';
import {
  copyDocumentsToSaveDaysExercise,
  deleteSelectDetailedExerciseByUserUID,
} from '../../../api/post';
import { useUserState } from '../../../contexts/UserContext';

const SelectExerciseNumerOfTimeAndWeightScreen = () => {
  const [user] = useUserState();
  const navigation = useNavigation();
  const route = useRoute();
  const { day, selectedDay, DayForUseEffects } = route.params;
  const [save, setSave] = useState(false);

  useEffect(() => {
    if (save) {
      navigation.replace(MainRoutes.MAKE_EXERCISE_ROOTINE, {
        selectedDay,
        DayForUseEffects: DayForUseEffects - 1,
      });
    }
  }, [save]);

  const moveData = async () => {
    try {
      await copyDocumentsToSaveDaysExercise(user.uid, day);
      // 데이터 옮기기가 완료되면 removeData() 호출
    } catch (e) {
      Alert.alert('데이터 옮기기 실패', e.message);
    }
  };

  const removeData = async () => {
    try {
      await deleteSelectDetailedExerciseByUserUID(user.uid);
    } catch (e) {
      Alert.alert('데이터 삭제 실패', e.message);
    }
  };

  return (
    <View style={{ flex: 1 }}>
      <NumberAndWeightList day={day} save={save} />
      <Button
        styles={{
          container: styles.customButtonContainer,
          button: styles.customButton,
          title: styles.customButtonTitle,
        }}
        title="저장"
        onPress={() => {
          setSave(true);
          setTimeout(() => {
            moveData();
          }, 250);
          setTimeout(() => {
            removeData();
          }, 700); // 2000 밀리초 (2초) 후에 setSave(true) 실행
        }}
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

export default SelectExerciseNumerOfTimeAndWeightScreen;
