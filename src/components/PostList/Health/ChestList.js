import { useEffect } from 'react';
import { FlatList } from 'react-native';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import ChestItem from '../../PostItem/Health/ChestItem';
import useChest from '../../../hooks/Health/useChest';

const ChestList = ({ isMyPost, furniture }) => {
  const [user] = useUserState();
  const {
    dataChest,
    fetchNextPageChest,
    refetchChest,
    refetchingChest,
    deleteChest,
    updateChest,
  } = useChest(isMyPost && user.uid, furniture);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchChest);
    event.addListener(EventTypes.DELETE, deleteChest);
    event.addListener(EventTypes.UPDATE, updateChest);

    return () => event.removeAllListeners();
  }, [refetchChest, deleteChest, updateChest]);

  return (
    <FlatList
      data={dataChest}
      renderItem={({ item }) => <ChestItem HealthChest={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageChest}
      refreshing={refetchingChest}
      onRefresh={refetchChest}
      keyExtractor={(item, index) => index.toString()} // 추가된 부분
    />
  );
};

ChestList.propTypes = {
  isMyPost: PropTypes.bool,
  furniture: PropTypes.string,
};

export default ChestList;
