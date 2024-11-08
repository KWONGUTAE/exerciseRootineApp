import { Alert } from 'react-native';
import PropTypes from 'prop-types';
import { memo, useEffect, useState } from 'react';
import { useUserState } from '../../../contexts/UserContext';
import {
  checkMatchingSelectDetailedHealth,
  createSelectDetailedExercise,
  deleteSelectDetailedExercise,
  findMatchingSelectDetailedExercise,
  getSelectDetailedExerciseCount,
  updateSelectDetailedExerciseWithCount,
} from '../../../api/post';
import PostItem from '../PostItem';

const RiversideOrBeachItem = memo(({ RunningRiversideOrBeachItem }) => {
  const [Check, setCheck] = useState(false);
  const [user] = useUserState();

  const [setCount, setSetCount] = useState(0);
  const ExerciseTitle = RunningRiversideOrBeachItem.ExerciseTitle;
  const ExerciseExplanation = RunningRiversideOrBeachItem.ExerciseExplanation;
  const ExercisePhoto = RunningRiversideOrBeachItem.ExercisePhoto;
  const ExerciseItemsId = RunningRiversideOrBeachItem.id;
  const ExerciseEvent = 'Running';

  useEffect(() => {
    const fetchData = async () => {
      try {
        const isMatching = await checkMatchingSelectDetailedHealth(
          user.uid,
          ExerciseItemsId
        );
        setCheck(isMatching);
        const changeCount = await getSelectDetailedExerciseCount(
          user.uid,
          ExerciseItemsId
        );
        setSetCount(changeCount);
      } catch (error) {
        Alert.alert('Error', error.message);
      }
    };

    fetchData();

    // Cleanup function
    return () => {
      // Any cleanup code goes here if needed
    };
  }, [user.uid, ExerciseItemsId, setSetCount]);

  useEffect(() => {
    // 여기에서 NumberCounter에 setCount 값을 전달합니다.
    // 이렇게 하면 NumberCounter는 항상 최신의 setCount 값을 가지게 됩니다.
    return () => {
      // cleanup 함수
    };
  }, [setCount]);

  const onSubmitUpload = async () => {
    setCheck(true);
    setSetCount(0);
    try {
      await createSelectDetailedExercise({
        ExerciseTitle,
        ExerciseExplanation,
        ExercisePhoto,
        user,
        ExerciseItemsId,
        setCount,
        ExerciseEvent,
      });
    } catch (e) {
      Alert.alert('세부 운동 선택 실패', e.message);
    }
  };

  const handleCountChange = async (newCount) => {
    setSetCount(newCount);
    try {
      await updateSelectDetailedExerciseWithCount(
        user.uid,
        ExerciseItemsId,
        newCount
      );
    } catch (e) {
      Alert.alert('세부 운동 업데이트 실패', e.message);
    }
  };

  const onSubmitDelete = async () => {
    setCheck(false);
    try {
      const Id = await findMatchingSelectDetailedExercise(
        user.uid,
        ExerciseItemsId
      );
      await deleteSelectDetailedExercise(Id);
    } catch (e) {
      Alert.alert('세부 운동 선택 취소 실패');
    }
  };
  return (
    <PostItem
      item={RunningRiversideOrBeachItem}
      check={Check}
      onPressUpload={onSubmitUpload}
      onPressDelete={onSubmitDelete}
      onCountChange={handleCountChange}
      count={setCount}
    />
  );
});

RiversideOrBeachItem.displayName = 'RiversideOrBeachItem';

RiversideOrBeachItem.propTypes = {
  RunningRiversideOrBeachItem: PropTypes.object,
};

export default RiversideOrBeachItem;
