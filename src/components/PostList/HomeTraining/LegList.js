import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import LegItem from '../../PostItem/HomeTraining/LegItem';
import useLeg from '../../../hooks/HomeTraining/useLeg';

const LegList = ({ isMyPost }) => {
  const [user] = useUserState();
  const {
    dataLeg,
    fetchNextPageLeg,
    refetchLeg,
    refetchingLeg,
    deleteLeg,
    updateLeg,
  } = useLeg(isMyPost && user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchLeg);
    event.addListener(EventTypes.DELETE, deleteLeg);
    event.addListener(EventTypes.UPDATE, updateLeg);

    return () => event.removeAllListeners();
  }, [refetchLeg, deleteLeg, updateLeg]);

  return (
    <FlatList
      data={dataLeg}
      renderItem={({ item }) => <LegItem HomeTrainingLeg={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageLeg}
      refreshing={refetchingLeg}
      onRefresh={refetchLeg}
    />
  );
};

LegList.propTypes = {
  isMyPost: PropTypes.bool,
};

export default LegList;
