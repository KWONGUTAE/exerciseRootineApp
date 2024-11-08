import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import ShoulderItem from '../../PostItem/Health/ShoulderItem';
import useShoulder from '../../../hooks/Health/useShoulder';

const ShoulderList = ({ isMyPost, furniture }) => {
  const [user] = useUserState();
  const {
    dataShoulder,
    fetchNextPageShoulder,
    refetchShoulder,
    refetchingShoulder,
    deleteShoulder,
    updateShoulder,
  } = useShoulder(isMyPost && user.uid, furniture);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchShoulder);
    event.addListener(EventTypes.DELETE, deleteShoulder);
    event.addListener(EventTypes.UPDATE, updateShoulder);

    return () => event.removeAllListeners();
  }, [refetchShoulder, deleteShoulder, updateShoulder]);

  return (
    <FlatList
      data={dataShoulder}
      renderItem={({ item }) => <ShoulderItem HealthShoulder={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageShoulder}
      refreshing={refetchingShoulder}
      onRefresh={refetchShoulder}
    />
  );
};

ShoulderList.propTypes = {
  isMyPost: PropTypes.bool,
  furniture: PropTypes.string,
};

export default ShoulderList;
