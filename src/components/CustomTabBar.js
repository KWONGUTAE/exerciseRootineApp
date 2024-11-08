import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Dimensions,
} from 'react-native';
import { PRIMARY, GRAY } from '../colors';
import { useRoute } from '@react-navigation/native';

const imageWidth = Dimensions.get('window').width;

const countTrueValues = (values) => {
  return values.filter((value) => value).length;
};

const CustomTabBar = ({ state, descriptors, navigation, customStyles }) => {
  const route = useRoute();
  const { health, crossFit, homeTraining, running, pilates, yoga } =
    route.params;

  // Count the number of true values among health, crossFit, homeTraining, running, pilates, yoga
  const trueCount = countTrueValues([
    health,
    crossFit,
    homeTraining,
    running,
    pilates,
    yoga,
  ]);

  const getIndicatorWidth = () => {
    switch (trueCount) {
      case 1:
        return imageWidth / 1;
      case 2:
        return imageWidth / 2;
      case 3:
        return imageWidth / 3;
      case 4:
        return imageWidth / 4;
      case 5:
        return imageWidth / 5;
      case 6:
        return imageWidth / 6;
      default:
        return imageWidth / 6;
    }
  };

  return (
    <View style={[styles.tabBarContainer, customStyles.tabBarContainer]}>
      {state.routes.map((route, index) => {
        const { options } = descriptors[route.key];
        const label = options.tabBarLabel || route.name;

        const isFocused = state.index === index;

        const onPress = () => {
          const event = navigation.emit({
            type: 'tabPress',
            target: route.key,
            canPreventDefault: true,
          });

          if (!isFocused && !event.defaultPrevented) {
            navigation.navigate(route.name);
          }
        };

        return (
          <TouchableOpacity
            key={route.key}
            onPress={onPress}
            style={[
              styles.tabBarButton,
              { width: getIndicatorWidth(label) },
              isFocused && styles.tabBarButtonFocused,
              !isFocused && styles.tabBarButtonUnfocused,
              !isFocused && { borderBottomWidth: 0 }, // 포커스 되지 않았을 때 indicator 숨김
              index !== state.routes.length - 1 && {
                marginRight: (imageWidth / 400) * 15,
              }, // 라벨 사이 간격 설정
              customStyles.tabBarButton, // Apply custom button styles
            ]}
          >
            <Text
              style={[
                styles.tabBarButtonText,
                isFocused && styles.tabBarButtonTextFocused,
                !isFocused && styles.tabBarButtonTextUnfocused,
                customStyles.tabBarButtonText, // Apply custom text styles
              ]}
            >
              {label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBarContainer: {
    flexDirection: 'row',
    height: 30,
    backgroundColor: '#FFFFFF',
    paddingLeft: imageWidth / 20,
  },
  tabBarButton: {
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 4,
    borderBottomColor: 'transparent',
  },
  tabBarButtonFocused: {
    borderBottomColor: PRIMARY.DEFAULT,
  },
  tabBarButtonUnfocused: {
    borderBottomColor: 'transparent',
  },
  tabBarButtonText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: GRAY.LIGHT,
  },
  tabBarButtonTextFocused: {
    color: PRIMARY.DEFAULT,
  },
  tabBarButtonTextUnfocused: {
    color: GRAY.LIGHT,
  },
});

export default CustomTabBar;
