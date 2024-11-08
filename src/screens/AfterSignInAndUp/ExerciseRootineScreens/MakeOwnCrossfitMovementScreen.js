import { useNavigation, useRoute } from '@react-navigation/native';
import {
  Alert,
  Dimensions,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';
import { MainRoutes } from '../../../navigations/routes';
import { Text } from 'react-native';
import { BLACK, DANGER, GRAY, PRIMARY, WHITE } from '../../../colors';
import { TextInput } from 'react-native';
import { TouchableWithoutFeedback } from 'react-native';
import { useLayoutEffect, useState } from 'react';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import FastImage from '../../../components/FastImage';
import { Feather } from '@expo/vector-icons';
import { useEffect } from 'react';
import { useCallback } from 'react';
import { useUserState } from '../../../contexts/UserContext';
import HeaderRight from '../../../components/HeaderRight';
import {
  createCrossfitArm,
  createCrossfitBack,
  createCrossfitChest,
  createCrossfitCore,
  createCrossfitLeg,
  createCrossfitShoulder,
} from '../../../api/crossfit';

const MakeOwnCrossfitMovementScreen = () => {
  const navigation = useNavigation();
  const { params } = useRoute();
  const [user] = useUserState();

  const [ChestModal, setChestModal] = useState(true);
  const [BackModal, setBackModal] = useState(false);
  const [ShoulderModal, setShoulderModal] = useState(false);
  const [ArmModal, setArmModal] = useState(false);
  const [LegModal, setLegModal] = useState(false);
  const [CoreModal, setCoreModal] = useState(false);

  const [Dumbbell, setDumbbell] = useState(true);
  const [Barbbell, setBarbbell] = useState(false);
  const [KettleBell, setKettleBell] = useState(false);
  const [MedicineBall, setMedicineBall] = useState(false);
  const [Machine, setMachine] = useState(false);
  const [Ring, setRing] = useState(false);
  const [Rope, setRope] = useState(false);
  const [Band, setBand] = useState(false);
  const [CrossfitStation, setCrossfitStation] = useState(false);
  const [ect, setEct] = useState(false);
  const [TypeOfEquipment, setTypeOfEquipment] = useState('');

  const [ExercisePhoto, setExercisePhoto] = useState([]);

  const [ExerciseTitle, setHealthName] = useState('');
  const [ExerciseExplanation, setHealthExplanation] = useState('');

  const [isFocused, setIsFocused] = useState(false);
  const [disabled, setDisabled] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (params && params.selectedPhotos) {
      // 이미지를 선택하면 해당 이미지 정보로 photos 상태를 덮어씌웁니다.
      setExercisePhoto(params.selectedPhotos);
    }
  }, [params]);

  useEffect(() => {
    setDisabled(isLoading || !ExerciseTitle);
  }, [isLoading, ExerciseTitle]);

  const onSubmitChest = useCallback(async () => {
    if (!disabled) {
      setIsLoading(true);
      try {
        createCrossfitChest({
          user,
          ExercisePhoto,
          ExerciseTitle,
          ExerciseExplanation,
          TypeOfEquipment,
        });

        navigation.goBack();
      } catch (e) {
        Alert.alert('등록 실패', e.message);
        setIsLoading(false);
      }
    }
  }, [
    disabled,
    ExerciseExplanation,
    ExerciseTitle,
    ExercisePhoto,
    user,
    navigation,
    TypeOfEquipment,
  ]);
  const onSubmitBack = useCallback(async () => {
    if (!disabled) {
      setIsLoading(true);
      try {
        createCrossfitBack({
          user,
          ExercisePhoto,
          ExerciseTitle,
          ExerciseExplanation,
          TypeOfEquipment,
        });

        navigation.goBack();
      } catch (e) {
        Alert.alert('등록 실패', e.message);
        setIsLoading(false);
      }
    }
  }, [
    disabled,
    ExerciseExplanation,
    ExerciseTitle,
    ExercisePhoto,
    user,
    navigation,
    TypeOfEquipment,
  ]);
  const onSubmitShoulder = useCallback(async () => {
    if (!disabled) {
      setIsLoading(true);
      try {
        createCrossfitShoulder({
          user,
          ExercisePhoto,
          ExerciseTitle,
          ExerciseExplanation,
          TypeOfEquipment,
        });

        navigation.goBack();
      } catch (e) {
        Alert.alert('등록 실패', e.message);
        setIsLoading(false);
      }
    }
  }, [
    disabled,
    ExerciseExplanation,
    ExerciseTitle,
    ExercisePhoto,
    user,
    navigation,
    TypeOfEquipment,
  ]);
  const onSubmitArm = useCallback(async () => {
    if (!disabled) {
      setIsLoading(true);
      try {
        createCrossfitArm({
          user,
          ExercisePhoto,
          ExerciseTitle,
          ExerciseExplanation,
          TypeOfEquipment,
        });

        navigation.goBack();
      } catch (e) {
        Alert.alert('등록 실패', e.message);
        setIsLoading(false);
      }
    }
  }, [
    disabled,
    ExerciseExplanation,
    ExerciseTitle,
    ExercisePhoto,
    user,
    navigation,
    TypeOfEquipment,
  ]);
  const onSubmitLeg = useCallback(async () => {
    if (!disabled) {
      setIsLoading(true);
      try {
        createCrossfitLeg({
          user,
          ExercisePhoto,
          ExerciseTitle,
          ExerciseExplanation,
          TypeOfEquipment,
        });

        navigation.goBack();
      } catch (e) {
        Alert.alert('등록 실패', e.message);
        setIsLoading(false);
      }
    }
  }, [
    disabled,
    ExerciseExplanation,
    ExerciseTitle,
    ExercisePhoto,
    user,
    navigation,
    TypeOfEquipment,
  ]);
  const onSubmitCore = useCallback(async () => {
    if (!disabled) {
      setIsLoading(true);
      try {
        createCrossfitCore({
          user,
          ExercisePhoto,
          ExerciseTitle,
          ExerciseExplanation,
          TypeOfEquipment,
        });

        navigation.goBack();
      } catch (e) {
        Alert.alert('등록 실패', e.message);
        setIsLoading(false);
      }
    }
  }, [
    disabled,
    ExerciseExplanation,
    ExerciseTitle,
    ExercisePhoto,
    user,
    navigation,
    TypeOfEquipment,
  ]);

  const XButtonPress = (index) => {
    // 해당 인덱스의 사진을 제거하기 위해 새로운 배열을 생성합니다.
    const newPhotos = [...ExercisePhoto];
    newPhotos.splice(index, 1); // 해당 인덱스의 사진을 삭제합니다.
    setExercisePhoto(newPhotos); // 상태 업데이트
  };

  const handleChestTrueRestFalseModal = () => {
    setChestModal(true);
    setBackModal(false);
    setShoulderModal(false);
    setArmModal(false);
    setLegModal(false);
    setCoreModal(false);
  };
  const handleBackTrueRestFalseModal = () => {
    setChestModal(false);
    setBackModal(true);
    setShoulderModal(false);
    setArmModal(false);
    setLegModal(false);
    setCoreModal(false);
  };
  const handleShoulderTrueRestFalseModal = () => {
    setChestModal(false);
    setBackModal(false);
    setShoulderModal(true);
    setArmModal(false);
    setLegModal(false);
    setCoreModal(false);
  };
  const handleArmTrueRestFalseModal = () => {
    setChestModal(false);
    setBackModal(false);
    setShoulderModal(false);
    setArmModal(true);
    setLegModal(false);
    setCoreModal(false);
  };
  const handleLegTrueRestFalseModal = () => {
    setChestModal(false);
    setBackModal(false);
    setShoulderModal(false);
    setArmModal(false);
    setLegModal(true);
    setCoreModal(false);
  };
  const handleCoreTrueRestFalseModal = () => {
    setChestModal(false);
    setBackModal(false);
    setShoulderModal(false);
    setArmModal(false);
    setLegModal(false);
    setCoreModal(true);
  };

  const handleDumbbellTrueRestFalse = () => {
    setDumbbell(true);
    setBarbbell(false);
    setKettleBell(false);
    setMedicineBall(false);
    setMachine(false);
    setRing(false);
    setRope(false);
    setBand(false);
    setCrossfitStation(false);
    setEct(false);
    setTypeOfEquipment('Dumbbell');
  };
  const handleBarbbellTrueRestFalse = () => {
    setDumbbell(false);
    setBarbbell(true);
    setKettleBell(false);
    setMedicineBall(false);
    setMachine(false);
    setRing(false);
    setRope(false);
    setBand(false);
    setCrossfitStation(false);
    setEct(false);
    setTypeOfEquipment('Barbbell');
  };
  const handleKettleBellTrueRestFalse = () => {
    setDumbbell(false);
    setBarbbell(false);
    setKettleBell(true);
    setMedicineBall(false);
    setMachine(false);
    setRing(false);
    setRope(false);
    setBand(false);
    setCrossfitStation(false);
    setEct(false);
    setTypeOfEquipment('KettleBell');
  };
  const handleMedicineBallTrueRestFalse = () => {
    setDumbbell(false);
    setBarbbell(false);
    setKettleBell(false);
    setMedicineBall(true);
    setMachine(false);
    setRing(false);
    setRope(false);
    setBand(false);
    setCrossfitStation(false);
    setEct(false);
    setTypeOfEquipment('MedicineBall');
  };
  const handleMachineTrueRestFalse = () => {
    setDumbbell(false);
    setBarbbell(false);
    setKettleBell(false);
    setMedicineBall(false);
    setMachine(true);
    setRing(false);
    setRope(false);
    setBand(false);
    setCrossfitStation(false);
    setEct(false);
    setTypeOfEquipment('Machine');
  };
  const handleRingTrueRestFalse = () => {
    setDumbbell(false);
    setBarbbell(false);
    setKettleBell(false);
    setMedicineBall(false);
    setMachine(false);
    setRing(true);
    setRope(false);
    setBand(false);
    setCrossfitStation(false);
    setEct(false);
    setTypeOfEquipment('Ring');
  };
  const handleRopeTrueRestFalse = () => {
    setDumbbell(false);
    setBarbbell(false);
    setKettleBell(false);
    setMedicineBall(false);
    setMachine(false);
    setRing(false);
    setRope(true);
    setBand(false);
    setCrossfitStation(false);
    setEct(false);
    setTypeOfEquipment('Rope');
  };
  const handleBandTrueRestFalse = () => {
    setDumbbell(false);
    setBarbbell(false);
    setKettleBell(false);
    setMedicineBall(false);
    setMachine(false);
    setRing(false);
    setRope(false);
    setBand(true);
    setCrossfitStation(false);
    setEct(false);
    setTypeOfEquipment('Band');
  };
  const handleCrossfitStationTrueRestFalse = () => {
    setDumbbell(false);
    setBarbbell(false);
    setKettleBell(false);
    setMedicineBall(false);
    setMachine(false);
    setRing(false);
    setRope(false);
    setBand(false);
    setCrossfitStation(true);
    setEct(false);
    setTypeOfEquipment('CrossfitStation');
  };
  const handleEctTrueRestFalse = () => {
    setDumbbell(false);
    setBarbbell(false);
    setKettleBell(false);
    setMedicineBall(false);
    setMachine(false);
    setRing(false);
    setRope(false);
    setBand(false);
    setCrossfitStation(false);
    setEct(true);
    setTypeOfEquipment('Ect');
  };

  const handleInputChangeName = (text) => {
    setHealthName(text);
  };

  const handleInputChangeExplanation = (text) => {
    setHealthExplanation(text);
  };

  const dismissKeyboard = () => {
    Keyboard.dismiss(); // 키보드를 내리는 함수
  };

  useLayoutEffect(() => {
    const handlePress = () => {
      if (ChestModal) {
        onSubmitChest();
      } else if (BackModal) {
        onSubmitBack();
      } else if (ShoulderModal) {
        onSubmitShoulder();
      } else if (ArmModal) {
        onSubmitArm();
      } else if (LegModal) {
        onSubmitLeg();
      } else if (CoreModal) {
        onSubmitCore();
      }
    };

    navigation.setOptions({
      headerRight: () => (
        <HeaderRight disabled={disabled} onPress={handlePress} />
      ),
    });
  }, [
    navigation,
    disabled,
    ChestModal,
    BackModal,
    ShoulderModal,
    ArmModal,
    LegModal,
    CoreModal,
    onSubmitChest,
    onSubmitBack,
    onSubmitShoulder,
    onSubmitArm,
    onSubmitLeg,
    onSubmitCore,
  ]);

  return (
    <ScrollView>
      <View style={{ flex: 1, padding: 20, paddingBottom: 40 }}>
        <TouchableWithoutFeedback onPress={dismissKeyboard}>
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'} // 키보드의 올라오는 방향을 설정
            style={{ flex: 1 }}
          >
            <View style={styles.modalContainer}>
              <View style={styles.modalContent}>
                <TextInput
                  placeholder="운동 이름을 입력해주세요. (필수)"
                  keyboardType="default"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onChangeText={handleInputChangeName}
                  value={ExerciseTitle}
                  maxLength={20}
                  style={[
                    {
                      borderColor:
                        ExerciseTitle || isFocused ? GRAY.LIGHT : GRAY.LIGHT,
                      color: ExerciseTitle || isFocused ? BLACK : GRAY.LIGHT,
                    },
                    styles.input,
                  ]}
                  textContentType="none"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <View style={styles.betweenInputView} />
                <TextInput
                  placeholder="운동 설명을 간략히 입력해주세요. (선택)"
                  keyboardType="default"
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  onChangeText={handleInputChangeExplanation}
                  value={ExerciseExplanation}
                  maxLength={40}
                  style={[
                    {
                      borderColor:
                        ExerciseExplanation || isFocused
                          ? GRAY.LIGHT
                          : GRAY.LIGHT,
                      color:
                        ExerciseExplanation || isFocused ? BLACK : GRAY.LIGHT,
                    },
                    styles.input,
                  ]}
                  textContentType="none"
                  autoCapitalize="none"
                  autoCorrect={false}
                />
                <View style={{ flexDirection: 'row' }}>
                  <Text style={{ paddingTop: 40 }}>
                    운동 부위를 선택해주세요.{' '}
                  </Text>
                  <Text style={{ paddingTop: 40, color: DANGER.DEFAULT }}>
                    (필수)
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: 20,
                  }}
                >
                  <Pressable onPress={handleChestTrueRestFalseModal}>
                    {ChestModal ? (
                      <View
                        style={[
                          styles.selectBodyPartView,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>가슴</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView}>
                        <Text>가슴</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleBackTrueRestFalseModal}>
                    {BackModal ? (
                      <View
                        style={[
                          styles.selectBodyPartView,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>등</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView}>
                        <Text>등</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleShoulderTrueRestFalseModal}>
                    {ShoulderModal ? (
                      <View
                        style={[
                          styles.selectBodyPartView,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>어깨</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView}>
                        <Text>어깨</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleArmTrueRestFalseModal}>
                    {ArmModal ? (
                      <View
                        style={[
                          styles.selectBodyPartView,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>팔</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView}>
                        <Text>팔</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleLegTrueRestFalseModal}>
                    {LegModal ? (
                      <View
                        style={[
                          styles.selectBodyPartView,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>하체</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView}>
                        <Text>하체</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleCoreTrueRestFalseModal}>
                    {CoreModal ? (
                      <View
                        style={[
                          styles.selectBodyPartView,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>복근</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView}>
                        <Text>복근</Text>
                      </View>
                    )}
                  </Pressable>
                </View>
                <View style={{ flexDirection: 'row' }}>
                  <Text style={{ paddingTop: 40 }}>
                    기구 종류를 선택해주세요.{' '}
                  </Text>
                  <Text style={{ paddingTop: 40, color: DANGER.DEFAULT }}>
                    (필수)
                  </Text>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: 20,
                  }}
                >
                  <Pressable onPress={handleDumbbellTrueRestFalse}>
                    {Dumbbell ? (
                      <View
                        style={[
                          styles.selectBodyPartView2,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>덤벨</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView2}>
                        <Text>덤벨</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleBarbbellTrueRestFalse}>
                    {Barbbell ? (
                      <View
                        style={[
                          styles.selectBodyPartView2,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>바벨</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView2}>
                        <Text>바벨</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleKettleBellTrueRestFalse}>
                    {KettleBell ? (
                      <View
                        style={[
                          styles.selectBodyPartView2,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>케틀벨</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView2}>
                        <Text>케틀벨</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleMedicineBallTrueRestFalse}>
                    {MedicineBall ? (
                      <View
                        style={[
                          styles.selectBodyPartView2,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>메디신볼</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView2}>
                        <Text>메디신볼</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleMachineTrueRestFalse}>
                    {Machine ? (
                      <View
                        style={[
                          styles.selectBodyPartView2,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>머신</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView2}>
                        <Text>머신</Text>
                      </View>
                    )}
                  </Pressable>
                </View>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                    marginTop: 20,
                  }}
                >
                  <Pressable onPress={handleRingTrueRestFalse}>
                    {Ring ? (
                      <View
                        style={[
                          styles.selectBodyPartView2,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>링</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView2}>
                        <Text>링</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleRopeTrueRestFalse}>
                    {Rope ? (
                      <View
                        style={[
                          styles.selectBodyPartView2,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>로프</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView2}>
                        <Text>로프</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleBandTrueRestFalse}>
                    {Band ? (
                      <View
                        style={[
                          styles.selectBodyPartView2,
                          styles.selectBodyPartViewTrue,
                          { alignItems: 'center', justifyContent: 'center' },
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>밴드</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView2}>
                        <Text>밴드</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleCrossfitStationTrueRestFalse}>
                    {CrossfitStation ? (
                      <View
                        style={[
                          styles.selectBodyPartView2,
                          styles.selectBodyPartViewTrue,
                          { alignItems: 'center', justifyContent: 'center' },
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>크로스핏</Text>
                        <Text style={styles.selectBodyPartText}>스테이션</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView2}>
                        <Text>크로스핏</Text>
                        <Text>스테이션</Text>
                      </View>
                    )}
                  </Pressable>
                  <Pressable onPress={handleEctTrueRestFalse}>
                    {ect ? (
                      <View
                        style={[
                          styles.selectBodyPartView2,
                          styles.selectBodyPartViewTrue,
                        ]}
                      >
                        <Text style={styles.selectBodyPartText}>기타</Text>
                      </View>
                    ) : (
                      <View style={styles.selectBodyPartView2}>
                        <Text>기타</Text>
                      </View>
                    )}
                  </Pressable>
                </View>
                <Text
                  style={{ paddingTop: 40, paddingBottom: 20, fontSize: 18 }}
                >
                  사진 등록 (최대 1장)
                </Text>
                <View
                  style={{
                    flexDirection: 'row',
                    justifyContent: 'space-between',
                  }}
                >
                  <Pressable
                    style={styles.goToImgaePickerButton}
                    onPress={() =>
                      navigation.navigate(MainRoutes.IMAGE_PICKER, {
                        maxCount: 1, // 남은 사진 업로드 가능 개수
                      })
                    }
                  >
                    <MaterialCommunityIcons
                      name="image-plus"
                      size={30}
                      color={GRAY.DARK}
                    />
                  </Pressable>
                  {ExercisePhoto.map((photo, index) => (
                    <View key={index} style={styles.imageContainer}>
                      <FastImage
                        source={{ uri: photo.uri }}
                        style={styles.image}
                      />
                      <Pressable
                        onPress={() => XButtonPress(index)}
                        style={styles.FeatherView}
                      >
                        <Feather name="x" size={25} color={WHITE} />
                      </Pressable>
                    </View>
                  ))}
                </View>
              </View>
            </View>
          </KeyboardAvoidingView>
        </TouchableWithoutFeedback>
      </View>
    </ScrollView>
  );
};

const imageWidth = Dimensions.get('window').width;
const imageHeight = Dimensions.get('window').height;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  customButtonContainer: {
    // custom container style
    marginTop: 20,
  },
  customButton: {
    // custom button style
    backgroundColor: 'purple',
  },
  customButtonTitle: {
    // custom title style
    color: 'white',
  },
  makeOwnExercise: {
    lineHeight: imageHeight / 20,
    fontSize: imageHeight / 40,
  },
  makeOwnExerciseView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: imageHeight / 40,
  },
  betweenInputView: {
    paddingVertical: 10,
  },
  input: {
    borderWidth: 1,
    borderRadius: 10,
    height: imageHeight / 15,
    paddingHorizontal: 10,
  },
  goToImagePickerButton: {
    container: {
      width: (imageWidth - 40) / 4 - 5,
      height: (imageWidth - 40) / 4 - 5,
    },
    button: {
      paddingVertical: ((imageWidth - 40) / 4 - 5 - 50) / 2,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: PRIMARY.DEFAULT,
      borderRadius: 15,
    },
    title: {
      fontSize: 50,
      fontWeight: '200',
      lineHeight: 50,
      color: WHITE,
    },
  },
  selectBodyPartView: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: (imageWidth - 40) / 7,
    height: (imageWidth - 40) / 6,
    borderRadius: 10,
  },
  selectBodyPartView2: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    width: (imageWidth - 40) / 5.75,
    height: (imageWidth - 40) / 6,
    borderRadius: 10,
  },
  selectBodyPartViewTrue: {
    backgroundColor: PRIMARY.DEFAULT,
    borderColor: PRIMARY.DEFAULT,
  },

  selectBodyPartText: {
    color: WHITE,
  },
  goToImgaePickerButton: {
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: GRAY.LIGHT,
    borderRadius: 15,
    height: (imageWidth - 40) / 2.1,
    width: (imageWidth - 40) / 2.1,
  },
  image: {
    borderRadius: 15,
    height: (imageWidth - 40) / 2.1,
    width: (imageWidth - 40) / 2.1,
  },
});
export default MakeOwnCrossfitMovementScreen;
