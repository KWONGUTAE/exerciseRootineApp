import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import RiversideOrBeachItem from '../../PostItem/Running/RiversideOrBeachItem';
import useRiversideOrBeach from '../../../hooks/Running/useRiversideOrBeach';

const RiversideOrBeachList = ({ isMyPost }) => {
  const [user] = useUserState();
  const {
    dataRiversideOrBeach,
    fetchNextPageRiversideOrBeach,
    refetchRiversideOrBeach,
    refetchingRiversideOrBeach,
    deleteRiversideOrBeach,
    updateRiversideOrBeach,
  } = useRiversideOrBeach(isMyPost && user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchRiversideOrBeach);
    event.addListener(EventTypes.DELETE, deleteRiversideOrBeach);
    event.addListener(EventTypes.UPDATE, updateRiversideOrBeach);

    return () => event.removeAllListeners();
  }, [refetchRiversideOrBeach, deleteRiversideOrBeach, updateRiversideOrBeach]);

  return (
    <FlatList
      data={dataRiversideOrBeach}
      renderItem={({ item }) => (
        <RiversideOrBeachItem RunningRiversideOrBeach={item} />
      )}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageRiversideOrBeach}
      refreshing={refetchingRiversideOrBeach}
      onRefresh={refetchRiversideOrBeach}
    />
  );
};

RiversideOrBeachList.propTypes = {
  isMyPost: PropTypes.bool,
};

export default RiversideOrBeachList;
