import { useEffect } from 'react';
import { FlatList } from 'react-native';
import event, { EventTypes } from '../../event';
import { useUserState } from '../../contexts/UserContext';
import NumberAndWeightItem from '../PostItem/NumberAndWeightItem';
import useNumberAndWeight from '../../hooks/useNumberAndWeight';
import PropTypes from 'prop-types';

const NumberAndWeightList = ({ day, save }) => {
  const [user] = useUserState();
  const {
    dataNumberAndWeight,
    fetchNextPageNumberAndWeight,
    refetchNumberAndWeight,
    refetchingNumberAndWeight,
    deleteNumberAndWeight,
    updateNumberAndWeight,
  } = useNumberAndWeight(user.uid);

  useEffect(() => {
    event.addListener(EventTypes.REFRESH, refetchNumberAndWeight);
    event.addListener(EventTypes.DELETE, deleteNumberAndWeight);
    event.addListener(EventTypes.UPDATE, updateNumberAndWeight);

    return () => event.removeAllListeners();
  }, [refetchNumberAndWeight, deleteNumberAndWeight, updateNumberAndWeight]);

  return (
    <FlatList
      data={dataNumberAndWeight}
      renderItem={({ item }) => (
        <NumberAndWeightItem NumberAndWeight={item} day={day} save={save} />
      )}
      ItemSeparatorComponent={() => {}}
      onEndReached={fetchNextPageNumberAndWeight}
      refreshing={refetchingNumberAndWeight}
      onRefresh={refetchNumberAndWeight}
    />
  );
};

NumberAndWeightList.propTypes = {
  day: PropTypes.number.isRequired,
  save: PropTypes.bool.isRequired,
};

export default NumberAndWeightList;
