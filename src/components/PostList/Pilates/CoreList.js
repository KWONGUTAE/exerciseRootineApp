import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import CoreItem from '../../PostItem/Pilates/CoreItem';
import useCore from '../../../hooks/Pilates/useCore';

const CoreList = ({ isMyPost }) => {
  const [user] = useUserState();
  const {
    dataCore,
    fetchNextPageCore,
    refetchCore,
    refetchingCore,
    deleteCore,
    updateCore,
  } = useCore(isMyPost && user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchCore);
    event.addListener(EventTypes.DELETE, deleteCore);
    event.addListener(EventTypes.UPDATE, updateCore);

    return () => event.removeAllListeners();
  }, [refetchCore, deleteCore, updateCore]);

  return (
    <FlatList
      data={dataCore}
      renderItem={({ item }) => <CoreItem PilatesCore={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageCore}
      refreshing={refetchingCore}
      onRefresh={refetchCore}
    />
  );
};

CoreList.propTypes = {
  isMyPost: PropTypes.bool,
};

export default CoreList;
