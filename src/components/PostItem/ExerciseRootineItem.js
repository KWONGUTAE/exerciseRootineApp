import { View, Text, Pressable, StyleSheet } from 'react-native';
import { GRAY, WHITE } from '../../colors';
import PropTypes from 'prop-types';
import { MainRoutes } from '../../navigations/routes';
import { useNavigation } from '@react-navigation/native';

const ExerciseRootineItem = ({ item }) => {
  const navigation = useNavigation();

  const handleNavigateToMakeExerciseRootineScreen = () => {
    navigation.navigate(MainRoutes.MAKE_EXERCISE_ROOTINE);
  };
  const handleNavigateToExerciseRootineExplanationScreen = () => {
    navigation.navigate(MainRoutes.EXERCISE_ROOTINE_EXPLANATION, { item });
  };
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: GRAY.MORE_LIGHT,
        },
      ]}
    >
      <Pressable
        onPress={handleNavigateToExerciseRootineExplanationScreen}
        style={styles.pressableView}
      >
        <View style={styles.textsView}>
          <Text style={styles.ExerciseTitle}>루틴{item.createdTs}</Text>
        </View>
      </Pressable>
    </View>
  );
};

ExerciseRootineItem.propTypes = {
  item: PropTypes.object.isRequired,
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: WHITE,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    alignItems: 'center',
    flex: 1,
    paddingVertical: 30,
    borderRadius: 15,
    marginHorizontal: 10,
    marginTop: 10,
  },
  ExerciseTitle: {
    fontSize: 18,
    fontWeight: '500',
    paddingHorizontal: 15,
  },
  pressableView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 2,
  },
});

export default ExerciseRootineItem;
