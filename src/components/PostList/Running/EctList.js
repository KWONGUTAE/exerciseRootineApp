import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import useEct from '../../../hooks/Running/useEct';
import EctItem from '../../PostItem/Running/EctItem';

const EctList = ({ isMyPost }) => {
  const [user] = useUserState();
  const {
    dataEct,
    fetchNextPageEct,
    refetchEct,
    refetchingEct,
    deleteEct,
    updateEct,
  } = useEct(isMyPost && user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchEct);
    event.addListener(EventTypes.DELETE, deleteEct);
    event.addListener(EventTypes.UPDATE, updateEct);

    return () => event.removeAllListeners();
  }, [refetchEct, deleteEct, updateEct]);

  return (
    <FlatList
      data={dataEct}
      renderItem={({ item }) => <EctItem RunningEct={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageEct}
      refreshing={refetchingEct}
      onRefresh={refetchEct}
    />
  );
};

EctList.propTypes = {
  isMyPost: PropTypes.bool,
};

export default EctList;
