import { FlatList } from 'react-native';
import { useEffect } from 'react';
import event, { EventTypes } from '../../../event';
import { useUserState } from '../../../contexts/UserContext';
import PropTypes from 'prop-types';
import MachineItem from '../../PostItem/Running/MachineItem';
import useMachine from '../../../hooks/Running/useMachine';

const MachineList = ({ isMyPost }) => {
  const [user] = useUserState();
  const {
    dataMachine,
    fetchNextPageMachine,
    refetchMachine,
    refetchingMachine,
    deleteMachine,
    updateMachine,
  } = useMachine(isMyPost && user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchMachine);
    event.addListener(EventTypes.DELETE, deleteMachine);
    event.addListener(EventTypes.UPDATE, updateMachine);

    return () => event.removeAllListeners();
  }, [refetchMachine, deleteMachine, updateMachine]);

  return (
    <FlatList
      data={dataMachine}
      renderItem={({ item }) => <MachineItem RunningMachine={item} />}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageMachine}
      refreshing={refetchingMachine}
      onRefresh={refetchMachine}
    />
  );
};

MachineList.propTypes = {
  isMyPost: PropTypes.bool,
};

export default MachineList;
