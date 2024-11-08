import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import BackItem from '../../PostItem/HomeTraining/BackItem';
import useBack from '../../../hooks/HomeTraining/useBack';

const BackList = ({ isMyPost }) => {
  const [user] = useUserState();
  const {
    dataBack,
    fetchNextPageBack,
    refetchBack,
    refetchingBack,
    deleteBack,
    updateBack,
  } = useBack(isMyPost && user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchBack);
    event.addListener(EventTypes.DELETE, deleteBack);
    event.addListener(EventTypes.UPDATE, updateBack);

    return () => event.removeAllListeners();
  }, [refetchBack, deleteBack, updateBack]);

  return (
    <FlatList
      data={dataBack}
      renderItem={({ item }) => <BackItem HomeTrainingBack={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageBack}
      refreshing={refetchingBack}
      onRefresh={refetchBack}
    />
  );
};

BackList.propTypes = {
  isMyPost: PropTypes.bool,
};

export default BackList;
