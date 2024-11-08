import { useEffect } from 'react';
import { FlatList } from 'react-native';
import event, { EventTypes } from '../../event';
import { useUserState } from '../../contexts/UserContext';
import useExerciseRootine from '../../hooks/useExerciseRootine';
import ExerciseRootineItem from '../PostItem/ExerciseRootineItem';

const ExerciseRootineList = () => {
  const [user] = useUserState();
  const {
    dataExerciseRootine,
    fetchNextPageExerciseRootine,
    refetchExerciseRootine,
    refetchingExerciseRootine,
    deleteExerciseRootine,
    updateExerciseRootine,
  } = useExerciseRootine(user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchExerciseRootine);
    event.addListener(EventTypes.DELETE, deleteExerciseRootine);
    event.addListener(EventTypes.UPDATE, updateExerciseRootine);

    return () => event.removeAllListeners();
  }, [refetchExerciseRootine, deleteExerciseRootine, updateExerciseRootine]);

  return (
    <FlatList
      data={dataExerciseRootine}
      renderItem={({ item }) => <ExerciseRootineItem item={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageExerciseRootine}
      refreshing={refetchingExerciseRootine}
      onRefresh={refetchExerciseRootine}
    />
  );
};

export default ExerciseRootineList;
