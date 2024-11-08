import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import useArm from '../../../hooks/HomeTraining/useArm';
import ArmItem from '../../PostItem/HomeTraining/ArmItem';

const ArmList = ({ isMyPost }) => {
  const [user] = useUserState();
  const {
    dataArm,
    fetchNextPageArm,
    refetchArm,
    refetchingArm,
    deleteArm,
    updateArm,
  } = useArm(isMyPost && user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchArm);
    event.addListener(EventTypes.DELETE, deleteArm);
    event.addListener(EventTypes.UPDATE, updateArm);

    return () => event.removeAllListeners();
  }, [refetchArm, deleteArm, updateArm]);

  return (
    <FlatList
      data={dataArm}
      renderItem={({ item }) => <ArmItem HomeTrainingArm={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageArm}
      refreshing={refetchingArm}
      onRefresh={refetchArm}
    />
  );
};

ArmList.propTypes = {
  isMyPost: PropTypes.bool,
};

export default ArmList;
