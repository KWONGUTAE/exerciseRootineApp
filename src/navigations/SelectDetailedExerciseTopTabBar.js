import { createMaterialTopTabNavigator } from '@react-navigation/material-top-tabs';
import SelectDetailedHealthScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedHealthScreen';
import SelectDetailedCrossfitScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedCrossfitScreen';
import SelectDetailedHomeTrainingScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedHomeTrainingScreen';
import SelectDetailedRunningScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedRunningScreen';
import SelectDetailedPilatesScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedPilatesScreen';
import SelectDetailedYogaScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedYogaScreen';
import { View, Dimensions } from 'react-native';
import CustomTabBar from '../components/CustomTabBar';
import { WHITE, BLACK } from '../colors';
import { useRoute } from '@react-navigation/native';

const TopTab = createMaterialTopTabNavigator();

const imageWidth = Dimensions.get('window').width;
const imageHeight = Dimensions.get('window').height;

const SelectDetailedExerciseTopTabBar = () => {
  const route = useRoute();
  const {
    day,
    selectedDay,
    DayForUseEffects,
    health,
    crossFit,
    homeTraining,
    running,
    pilates,
    yoga,
  } = route.params;
  const customStyles = {
    tabBarContainer: {
      backgroundColor: WHITE,
      paddingLeft: 0,
      height: imageHeight / 20,

      color: BLACK,
    },
    tabBarButton: {
      color: BLACK,
      marginRight: 0,
    },
    tabBarButtonText: {
      color: BLACK,
    },
  };

  return (
    <View style={{ flex: 1 }}>
      <View
        style={{
          alignItems: 'flex-end',
          paddingHorizontal: imageWidth / 20,
        }}
      ></View>

      <TopTab.Navigator
        tabBar={(props) => (
          <CustomTabBar {...props} customStyles={customStyles} />
        )}
      >
        {health && (
          <TopTab.Screen
            name="SelectDetailedHealth"
            component={SelectDetailedHealthScreen}
            initialParams={{ day, selectedDay, DayForUseEffects }}
            options={{
              tabBarLabel: '헬스',
              // 다른 탭 옵션 설정
            }}
          />
        )}

        {crossFit && (
          <TopTab.Screen
            name="SelectDetailedCrossfit"
            component={SelectDetailedCrossfitScreen}
            initialParams={{ day, selectedDay, DayForUseEffects }}
            options={{
              tabBarLabel: '크로스핏',
              // 다른 탭 옵션 설정
            }}
          />
        )}

        {homeTraining && (
          <TopTab.Screen
            name="SelectDetailedHomeTraining"
            component={SelectDetailedHomeTrainingScreen}
            initialParams={{ day, selectedDay, DayForUseEffects }}
            options={{
              tabBarLabel: '홈트레이닝',
              // 다른 탭 옵션 설정
            }}
          />
        )}

        {running && (
          <TopTab.Screen
            name="SelectDetailedRunning"
            component={SelectDetailedRunningScreen}
            initialParams={{ day, selectedDay, DayForUseEffects }}
            options={{
              tabBarLabel: '러닝',
              // 다른 탭 옵션 설정
            }}
          />
        )}

        {pilates && (
          <TopTab.Screen
            name="SelectDetailedPilates"
            component={SelectDetailedPilatesScreen}
            initialParams={{ day, selectedDay, DayForUseEffects }}
            options={{
              tabBarLabel: '필라테스',
              // 다른 탭 옵션 설정
            }}
          />
        )}

        {yoga && (
          <TopTab.Screen
            name="SelectDetailedYoga"
            component={SelectDetailedYogaScreen}
            initialParams={{ day, selectedDay, DayForUseEffects }}
            options={{
              tabBarLabel: '요가',
              // 다른 탭 옵션 설정
            }}
          />
        )}
        {/* 추가적인 탭 설정 */}
      </TopTab.Navigator>
    </View>
  );
};

export default SelectDetailedExerciseTopTabBar;
