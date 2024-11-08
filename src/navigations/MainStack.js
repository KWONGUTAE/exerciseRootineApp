import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { WHITE } from '../colors';
import { MainRoutes } from './routes';
import ContentTab from './ContentTab';
import SelectDetailedExerciseTopTabBar from './SelectDetailedExerciseTopTabBar';
import SelectPhotosScreen from '../screens/SelectPhotosScreen';
import UpdateProfileScreen from '../screens/UpdateProfileScreen';
import HeaderLeft from '../components/HeaderLeft';
import ImagePickerScreen from '../screens/ImagePickerScreen';
import WriteTextScreen from '../screens/WriteTextScreen';
import DataAndStatisticsScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/DataAndStatisticsScreen';
import ExerciseRootineCheckScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/ExerciseRootineCheckScreen';
import ExerciseRootineExplanationScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/ExerciseRootineExplanationScreen';
import ExerciseRootineExplanationFromRecommandation from '../screens/AfterSignInAndUp/ExerciseRootineScreens/ExerciseRootineExplanationFromRecommandationScreen';
import FinishExerciseScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/FinishExerciseScreen';
import GetRecommendationRootineScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/GetRecommendationRootineScreen';
import MakeExerciseRootineScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/MakeExerciseRootineScreen';
import MakeOwnHealthMovementScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/MakeOwnHealthMovementScreen';
import MakeOwnRunningMovementScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/MakeOwnRunningMovementScreen';
import MoreSeeMyExerciseRootineScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/MoreSeeMyExerciseRootineScreen';
import MyExerciseRootineHomeScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/MyExerciseRootineHomeScreen';
import NewExerciseRootineScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/NewExerciseRootineScreen';
import SelectBodyPartsScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectBodyPartsScreen';
import SelectDetailedExerciseScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedExerciseScreen';
import SelectDetailedHealthScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedHealthScreen';
import SelectDetailedCrossfitScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedCrossfitScreen';
import SelectDetailedHomeTrainingScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedHomeTrainingScreen';
import SelectDetailedRunningScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedRunningScreen';
import SelectDetailedPilatesScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedPilatesScreen';
import SelectDetailedYogaScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectDetailedYogaScreen';
import SelectExerciseNumerOfTimeAndWeightScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectExerciseNumerOfTimeAndWeightScreen';
import SelectExerciseScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/SelectExerciseScreen';
import MakeOwnCrossfitMovementScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/MakeOwnCrossfitMovementScreen';
import MakeOwnHomeTrainingMovementScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/MakeOwnHomeTrainingMovementScreen';
import MakeOwnPilatesMovementScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/MakeOwnPilatesMovementScreen';
import MakeOwnYogaMovementScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/MakeOwnYogaMovementScreen';
import ChooseFurnitureHealthScreen from '../screens/AfterSignInAndUp/ExerciseRootineScreens/ChooseFurnitureHealthScreen';

const Stack = createNativeStackNavigator();

const MainStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        contentStyle: { backgroundColor: WHITE },
        title: '',
        headerLeft: HeaderLeft,
      }}
    >
      <Stack.Screen
        name={MainRoutes.CONTENT_TAB}
        component={ContentTab}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_DETAILED_EXERCISE_TOP_TAB}
        component={SelectDetailedExerciseTopTabBar}
        options={{
          headerTitle: '세부 운동 선택',
        }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_PHOTOS}
        component={SelectPhotosScreen}
      />
      <Stack.Screen
        name={MainRoutes.UPDATE_PROFILE}
        component={UpdateProfileScreen}
      />
      <Stack.Screen
        name={MainRoutes.IMAGE_PICKER}
        component={ImagePickerScreen}
      />
      <Stack.Screen name={MainRoutes.WRITE_TEXT} component={WriteTextScreen} />
      <Stack.Screen
        name={MainRoutes.CHOOSE_FURNITURE_HEALTH}
        component={ChooseFurnitureHealthScreen}
      />
      <Stack.Screen
        name={MainRoutes.DATA_AND_STATISTICS}
        component={DataAndStatisticsScreen}
      />
      <Stack.Screen
        name={MainRoutes.EXERCISE_ROOTINE_CHECK}
        component={ExerciseRootineCheckScreen}
      />
      <Stack.Screen
        name={MainRoutes.EXERCISE_ROOTINE_EXPLANATION_FROM_RECOMMANDATION}
        component={ExerciseRootineExplanationFromRecommandation}
      />
      <Stack.Screen
        name={MainRoutes.EXERCISE_ROOTINE_EXPLANATION}
        component={ExerciseRootineExplanationScreen}
        options={{ headerTitle: '루틴 상세 보기' }}
      />
      <Stack.Screen
        name={MainRoutes.FINISH_EXERCISE}
        component={FinishExerciseScreen}
      />
      <Stack.Screen
        name={MainRoutes.GET_RECOMMENDATION_ROOTINE}
        component={GetRecommendationRootineScreen}
      />
      <Stack.Screen
        name={MainRoutes.MAKE_EXERCISE_ROOTINE}
        component={MakeExerciseRootineScreen}
        options={{ headerTitle: '루틴 만들기' }}
      />
      <Stack.Screen
        name={MainRoutes.MAKE_OWN_HEALTH_MOVEMENT}
        component={MakeOwnHealthMovementScreen}
        options={{ headerTitle: '나만의 운동 만들기' }}
      />
      <Stack.Screen
        name={MainRoutes.MAKE_OWN_RUNNING_MOVEMENT}
        component={MakeOwnRunningMovementScreen}
        options={{ headerTitle: '나만의 운동 만들기' }}
      />
      <Stack.Screen
        name={MainRoutes.MAKE_OWN_CROSSFIT_MOVEMENT}
        component={MakeOwnCrossfitMovementScreen}
        options={{ headerTitle: '나만의 운동 만들기' }}
      />
      <Stack.Screen
        name={MainRoutes.MAKE_OWN_HOME_TRAINING_MOVEMENT}
        component={MakeOwnHomeTrainingMovementScreen}
        options={{ headerTitle: '나만의 운동 만들기' }}
      />
      <Stack.Screen
        name={MainRoutes.MAKE_OWN_PILATES_MOVEMENT}
        component={MakeOwnPilatesMovementScreen}
        options={{ headerTitle: '나만의 운동 만들기' }}
      />
      <Stack.Screen
        name={MainRoutes.MAKE_OWN_YOGA_MOVEMENT}
        component={MakeOwnYogaMovementScreen}
        options={{ headerTitle: '나만의 운동 만들기' }}
      />
      <Stack.Screen
        name={MainRoutes.MORE_SEE_MY_EXERCISE_ROOTINE}
        component={MoreSeeMyExerciseRootineScreen}
        options={{ headerTitle: '나의 운동 루틴' }}
      />
      <Stack.Screen
        name={MainRoutes.MY_EXERCISE_ROOTINE_HOME}
        component={MyExerciseRootineHomeScreen}
      />
      <Stack.Screen
        name={MainRoutes.NEW_EXERCISE_ROOTINE}
        component={NewExerciseRootineScreen}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_BODY_PARTS}
        component={SelectBodyPartsScreen}
        options={{ headerTitle: '운동 부위 선택' }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_DETAILED_EXERCISE}
        component={SelectDetailedExerciseScreen}
        options={{ headerTitle: '세부 운동 선택' }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_DETAILED_HEALTH}
        component={SelectDetailedHealthScreen}
        options={{ headerTitle: '헬스 종목 선택' }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_DETAILED_CROSSFIT}
        component={SelectDetailedCrossfitScreen}
        options={{ headerTitle: '크로스핏 종목 선택' }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_DETAILED_HOME_TRAINING}
        component={SelectDetailedHomeTrainingScreen}
        options={{ headerTitle: '홈트레이닝 종목 선택' }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_DETAILED_RUNNING}
        component={SelectDetailedRunningScreen}
        options={{ headerTitle: '러닝 종목 선택' }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_DETAILED_PILATES}
        component={SelectDetailedPilatesScreen}
        options={{ headerTitle: '필라테스 자세 선택' }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_DETAILED_YOGA}
        component={SelectDetailedYogaScreen}
        options={{ headerTitle: '요가 자세 선택' }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_EXERCISE_NUMBER_OF_TIME_AND_WEIGHT}
        component={SelectExerciseNumerOfTimeAndWeightScreen}
        options={{ headerTitle: '세트 설정' }}
      />
      <Stack.Screen
        name={MainRoutes.SELECT_EXERCISE}
        component={SelectExerciseScreen}
        options={{ headerTitle: '운동 종목 선택' }}
      />
    </Stack.Navigator>
  );
};

export default MainStack;
