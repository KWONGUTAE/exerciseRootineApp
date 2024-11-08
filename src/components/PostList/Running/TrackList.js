import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import TrackItem from '../../PostItem/Running/TrackItem';
import useTrack from '../../../hooks/Running/useTrack';

const TrackList = ({ isMyPost }) => {
  const [user] = useUserState();
  const {
    dataTrack,
    fetchNextPageTrack,
    refetchTrack,
    refetchingTrack,
    deleteTrack,
    updateTrack,
  } = useTrack(isMyPost && user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchTrack);
    event.addListener(EventTypes.DELETE, deleteTrack);
    event.addListener(EventTypes.UPDATE, updateTrack);

    return () => event.removeAllListeners();
  }, [refetchTrack, deleteTrack, updateTrack]);

  return (
    <FlatList
      data={dataTrack}
      renderItem={({ item }) => <TrackItem HealthChest={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageTrack}
      refreshing={refetchingTrack}
      onRefresh={refetchTrack}
    />
  );
};

TrackList.propTypes = {
  isMyPost: PropTypes.bool,
};

export default TrackList;
