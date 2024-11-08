import { useNavigation, useRoute } from '@react-navigation/native';
import { Alert, ScrollView, StyleSheet, View } from 'react-native';
import { MainRoutes } from '../../../navigations/routes';
import Button from '../../../components/Button';
import CustomDropdown from '../../../components/CustomDropdown';
import { useState, useEffect } from 'react';
import { BLACK, WHITE } from '../../../colors';
import { useUserState } from '../../../contexts/UserContext';
import {
  checkDaysExistence,
  copyDocumentsToSaveExerciseRootine,
  deleteSaveDaysExerciseByUserUID,
} from '../../../api/post';

const MakeExerciseRootineScreen = () => {
  const route = useRoute();
  const { selectedDay, DayForUseEffects } = route.params ? route.params : false;
  const [user] = useUserState();
  const navigation = useNavigation();
  const [selectedDays, setSelectedDays] = useState([]);
  const [existingDays, setExistingDays] = useState([]);
  const [DayForUseEffect, setDayForUseEffect] = useState(DayForUseEffects);

  const categoryOptions = [
    { label: '1일', value: '1일' },
    { label: '2일', value: '2일' },
    { label: '3일', value: '3일' },
    { label: '4일', value: '4일' },
    { label: '5일', value: '5일' },
    { label: '6일', value: '6일' },
    { label: '7일', value: '7일' },
    { label: '8일', value: '8일' },
    { label: '9일', value: '9일' },
    { label: '10일', value: '10일' },
    { label: '11일', value: '11일' },
    { label: '12일', value: '12일' },
    { label: '13일', value: '13일' },
    { label: '14일', value: '14일' },
    { label: '15일', value: '15일' },
    { label: '16일', value: '16일' },
    { label: '17일', value: '17일' },
    { label: '18일', value: '18일' },
    { label: '19일', value: '19일' },
    { label: '20일', value: '20일' },
    { label: '21일', value: '21일' },
    { label: '22일', value: '22일' },
    { label: '23일', value: '23일' },
    { label: '24일', value: '24일' },
    { label: '25일', value: '25일' },
    { label: '26일', value: '26일' },
    { label: '27일', value: '27일' },
    { label: '28일', value: '28일' },
    { label: '29일', value: '29일' },
    { label: '30일', value: '30일' },
    { label: '31일', value: '31일' },
  ];

  useEffect(() => {
    const delay = setTimeout(() => {
      const fetchExistingDays = async () => {
        const daysExistence = await checkDaysExistence(user.uid);
        setExistingDays(daysExistence);
        {
          selectedDay && setSelectedDays(selectedDay);
        }
      };
      fetchExistingDays();
    }, 250); // 1초 지연

    return () => clearTimeout(delay); // 컴포넌트가 언마운트되거나 `DayForUseEffects`가 변경될 때 타이머를 정리
  }, [DayForUseEffects]);

  const onSubmit = async () => {
    try {
      await copyDocumentsToSaveExerciseRootine(user.uid);
      navigation.navigate(MainRoutes.MORE_SEE_MY_EXERCISE_ROOTINE);
      await deleteSaveDaysExerciseByUserUID(user.uid);
    } catch (e) {
      Alert.alert('운동 루틴 등록 실패', e.message);
    }
  };

  const handleCategorySelection = (index, value) => {
    const updatedDays = [...selectedDays];
    updatedDays[index] = value;
    setSelectedDays(updatedDays);
    setDayForUseEffect(parseInt(updatedDays[0]));
  };

  // 버튼을 렌더링 하는 함수. 루틴 n일에 맞는 n개의 버튼을 생성함.
  const renderDynamicButtons = () => {
    if (selectedDays[0] || selectedDay) {
      const numButtons = selectedDay
        ? parseInt(selectedDay)
        : parseInt(selectedDays[0]); // 날짜를 선택하면 이를 정수로 변환
      const buttons = []; // 버튼 배열 생성
      for (let i = 1; i <= numButtons; i++) {
        const customStyle = existingDays[i]
          ? styles.customButtonWithDayData
          : styles.customButton;

        buttons.push(
          <Button
            key={i}
            styles={{
              container: styles.customButtonContainer,
              button: customStyle,
              title: styles.customButtonTitle,
            }}
            title={`${i}일차`}
            onPress={() => {
              navigation.navigate(MainRoutes.SELECT_EXERCISE, {
                day: i,
                selectedDay: selectedDays[0],
                DayForUseEffects: DayForUseEffect,
              });
            }}
          />
        );
      }
      return buttons;
    }
    return null;
  };

  return (
    <ScrollView showsVerticalScrollIndicator={false}>
      <View
        style={{
          flex: 1,
          alignItems: 'center',
          justifyContent: 'center',
          paddingHorizontal: 20,
        }}
      >
        <CustomDropdown
          options={categoryOptions}
          selectedValue={selectedDays[0]}
          selectedCategoryStyle={styles.customSelectedStyle}
          onSelect={(value) => handleCategorySelection(0, value)}
          placeholderText="루틴의 주기를 선택해주세요. (필수)"
        />
        {renderDynamicButtons()}
        <Button
          styles={{
            container: styles.saveButtonContainer,
            button: styles.saveButton,
            title: styles.saveButtonTitle,
          }}
          title="저장"
          onPress={onSubmit}
        />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  customButtonContainer: {
    // custom container style
    marginTop: 20,
  },
  customButton: {
    // custom button style
    backgroundColor: WHITE,
    borderRadius: 999,
    borderWidth: 3,
    borderColor: BLACK,
  },
  customButtonWithDayData: {
    backgroundColor: WHITE,
    borderRadius: 999,
    borderWidth: 3,
    borderColor: BLACK,
    opacity: 0.3,
  },
  customButtonTitle: {
    // custom title style
    color: BLACK,
    fontSize: 18,
  },
  saveButtonContainer: {
    // custom container style
    marginTop: 20,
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
  customSelectedStyle: {
    paddingHorizontal: 15,
    borderWidth: 1,
    borderRadius: 5,
    justifyContent: 'center',
    height: 50,
    marginTop: 10,
  },
});
export default MakeExerciseRootineScreen;
