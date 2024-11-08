import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import ArmItem from '../../PostItem/Health/ArmItem';
import useArm from '../../../hooks/Health/useArm';

const ArmList = ({ isMyPost, furniture }) => {
  const [user] = useUserState();
  const {
    dataArm,
    fetchNextPageArm,
    refetchArm,
    refetchingArm,
    deleteArm,
    updateArm,
  } = useArm(isMyPost && user.uid, furniture);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchArm);
    event.addListener(EventTypes.DELETE, deleteArm);
    event.addListener(EventTypes.UPDATE, updateArm);

    return () => event.removeAllListeners();
  }, [refetchArm, deleteArm, updateArm]);

  return (
    <FlatList
      data={dataArm}
      renderItem={({ item }) => <ArmItem HealthArm={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageArm}
      refreshing={refetchingArm}
      onRefresh={refetchArm}
    />
  );
};

ArmList.propTypes = {
  isMyPost: PropTypes.bool,
  furniture: PropTypes.string,
};

export default ArmList;
