import { useNavigation, useRoute } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import { Pressable, StyleSheet, View, Text, ScrollView } from 'react-native';

const ExerciseRootineExplanationScreen = () => {
  const navigation = useNavigation();
  const route = useRoute();
  const { item } = route.params;

  const handleNavigateToExerciseRootineCheckScreen = (day) => {
    navigation.navigate(MainRoutes.EXERCISE_ROOTINE_CHECK, {
      selectedDay: day,
    });
  };

  return (
    <ScrollView>
      <View style={styles.container}>
        {item.combinedDays.map((day, index) => (
          <Pressable
            key={index}
            style={styles.pressable}
            onPress={() => handleNavigateToExerciseRootineCheckScreen(day)}
          >
            <Text style={{ fontSize: 18 }}>{index + 1}일차</Text>
          </Pressable>
        ))}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  pressable: {
    marginTop: 10,
    marginHorizontal: 10,
    padding: 20,
    paddingVertical: 30,
    borderRadius: 15,
    backgroundColor: 'lightblue',
  },
});

export default ExerciseRootineExplanationScreen;
