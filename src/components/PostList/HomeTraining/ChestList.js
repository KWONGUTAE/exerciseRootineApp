import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import ChestItem from '../../PostItem/HomeTraining/ChestItem';
import useChest from '../../../hooks/HomeTraining/useChest';

const ChestList = ({ isMyPost }) => {
  const [user] = useUserState();
  const {
    dataChest,
    fetchNextPageChest,
    refetchChest,
    refetchingChest,
    deleteChest,
    updateChest,
  } = useChest(isMyPost && user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchChest);
    event.addListener(EventTypes.DELETE, deleteChest);
    event.addListener(EventTypes.UPDATE, updateChest);

    return () => event.removeAllListeners();
  }, [refetchChest, deleteChest, updateChest]);

  return (
    <FlatList
      data={dataChest}
      renderItem={({ item }) => <ChestItem HomeTrainingChest={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageChest}
      refreshing={refetchingChest}
      onRefresh={refetchChest}
    />
  );
};

ChestList.propTypes = {
  isMyPost: PropTypes.bool,
};

export default ChestList;
