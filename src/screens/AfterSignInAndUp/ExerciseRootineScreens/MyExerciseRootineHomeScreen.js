import {
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  Pressable,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { MainRoutes } from '../../../navigations/routes';
import SafeInputView from '../../../components/SafeInputView';
import { GRAY, PRIMARY, WHITE } from '../../../colors';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import TextButton from '../../../components/TextButton';
import AntDesignIcon from 'react-native-vector-icons/AntDesign';
import { useState } from 'react';
import { LinearGradient } from 'expo-linear-gradient';

const MyExerciseRootineHomeScreen = () => {
  const navigation = useNavigation();
  const { top } = useSafeAreaInsets();
  //const height = useWindowDimensions().height;
  const width = useWindowDimensions().width;

  const handleNavigateToMoreSeeMyExerciseRootineScreen = () => {
    navigation.navigate(MainRoutes.MORE_SEE_MY_EXERCISE_ROOTINE);
  };
  const handleNavigateToGetRecommendationRootineScreen = () => {
    navigation.navigate(MainRoutes.GET_RECOMMENDATION_ROOTINE);
  };
  const handleNavigateToMakeExerciseRootineScreen = () => {
    navigation.navigate(MainRoutes.MAKE_EXERCISE_ROOTINE);
  };

  const [tabBarHeight, setTabBarHeight] = useState(0);

  const handleLayout = (event) => {
    const { height } = event.nativeEvent.layout;
    setTabBarHeight(height);
  };

  return (
    <SafeInputView>
      <LinearGradient
        style={styles.linearGradientContainer}
        colors={['#FFFFFF', '#EAEAEA']}
        onLayout={handleLayout}
      >
        <View style={[styles.container, { paddingTop: top * 1.5 }]}>
          <View
            style={{
              height: ((tabBarHeight - 1.5 * top) / 29) * 15,
            }}
          >
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                paddingHorizontal: 7.5,
              }}
            >
              <Text style={styles.text}>나의 운동 루틴</Text>
              <View style={{ flexDirection: 'row', alignItems: 'baseline' }}>
                <TextButton
                  title="더보기 "
                  onPress={handleNavigateToMoreSeeMyExerciseRootineScreen}
                  styles={{
                    button: styles.textButton, // custom style for the button
                    title: styles.textButtonTitle, // custom style for the title
                  }}
                  hitSlop={20} // custom hitSlop
                />
                <AntDesignIcon name="right" size={15} color={PRIMARY.DEFAULT} />
              </View>
            </View>
            <View
              style={{
                borderRadius: 15,
                marginTop: 10,
                backgroundColor: '#EAEAEA',
                height: ((tabBarHeight - 1.5 * top) / 29) * 15 - 37,
              }}
            />
          </View>
          <View
            style={{
              borderRadius: 15,
              height: ((tabBarHeight - 1.5 * top) / 29) * 7,
              justifyContent: 'center',
            }}
          >
            <View
              style={{
                backgroundColor: '#006400',
                borderRadius: 15,
                height: ((tabBarHeight - 1.5 * top) / 29) * 4,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Text style={{ color: WHITE }}>광고자리</Text>
            </View>
          </View>

          <View
            style={{
              paddingBottom: 20,
              height: ((tabBarHeight - 1.5 * top) / 29) * 7,
            }}
          >
            <View style={{ paddingHorizontal: 7.5, marginBottom: 10 }}>
              <Text style={styles.text}>새로운 운동루틴 추가하기</Text>
            </View>
            <View style={{ flexDirection: 'row' }}>
              <Pressable
                style={[
                  styles.newRootinePlus,
                  {
                    width: width / 2 - 20 - 1,
                    borderTopLeftRadius: 15,
                    borderBottomLeftRadius: 15,
                    height: ((tabBarHeight - 1.5 * top) / 29) * 4.2,
                  },
                ]}
                onPress={handleNavigateToMakeExerciseRootineScreen}
              >
                <AntDesignIcon
                  name="questioncircleo"
                  size={50}
                  color={PRIMARY.DEFAULT}
                  style={{ paddingHorizontal: 5 }}
                />
                <View>
                  <Text style={{ fontSize: 17.5, lineHeight: 25 }}>
                    직접제작
                  </Text>
                  <Text
                    style={{ fontSize: 12.5, lineHeight: 15, color: GRAY.DARK }}
                  >
                    취향에 맞게 루틴을{'\n'}만들어 보세요!
                  </Text>
                </View>
              </Pressable>
              <Pressable
                style={[
                  styles.newRootinePlus,
                  {
                    width: width / 2 - 20 - 1,
                    borderBottomRightRadius: 15,
                    borderTopRightRadius: 15,
                    height: ((tabBarHeight - 1.5 * top) / 29) * 4.2,
                  },
                ]}
                onPress={handleNavigateToGetRecommendationRootineScreen}
              >
                <AntDesignIcon
                  name="questioncircleo"
                  size={50}
                  color={PRIMARY.DEFAULT}
                  style={{ paddingHorizontal: 5 }}
                />
                <View>
                  <Text style={{ fontSize: 17.5, lineHeight: 25 }}>
                    추천받기
                  </Text>
                  <Text
                    style={{ fontSize: 12.5, lineHeight: 15, color: GRAY.DARK }}
                  >
                    다른 사람들이 만든{'\n'}루틴을 실천해보세요!
                  </Text>
                </View>
              </Pressable>
            </View>
          </View>
        </View>
      </LinearGradient>
    </SafeInputView>
  );
};

const styles = StyleSheet.create({
  linearGradientContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },

  newRootinePlus: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: WHITE,
  },
  text: {
    fontSize: 22.5,
    lineHeight: 25,
    fontWeight: '700',
  },
  textButtonTitle: {
    fontSize: 15,
  },
});

export default MyExerciseRootineHomeScreen;
