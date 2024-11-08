import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import ShoulderItem from '../../PostItem/HomeTraining/ShoulderItem';
import useShoulder from '../../../hooks/HomeTraining/useShoulder';

const ShoulderList = ({ isMyPost }) => {
  const [user] = useUserState();
  const {
    dataShoulder,
    fetchNextPageShoulder,
    refetchShoulder,
    refetchingShoulder,
    deleteShoulder,
    updateShoulder,
  } = useShoulder(isMyPost && user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchShoulder);
    event.addListener(EventTypes.DELETE, deleteShoulder);
    event.addListener(EventTypes.UPDATE, updateShoulder);

    return () => event.removeAllListeners();
  }, [refetchShoulder, deleteShoulder, updateShoulder]);

  return (
    <FlatList
      data={dataShoulder}
      renderItem={({ item }) => <ShoulderItem HomeTrainingShoulder={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageShoulder}
      refreshing={refetchingShoulder}
      onRefresh={refetchShoulder}
    />
  );
};

ShoulderList.propTypes = {
  isMyPost: PropTypes.bool,
};

export default ShoulderList;
