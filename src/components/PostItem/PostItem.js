import { View, Text, Pressable, StyleSheet, Dimensions } from 'react-native';
import { GRAY, WHITE, PRIMARY } from '../../colors';
import NumberCounter from '../NumberCounter';
import FastImage from '../FastImage';
import PropTypes from 'prop-types';

const PostItem = ({
  item,
  check,
  onPressUpload,
  onPressDelete,
  onCountChange,
  count,
}) => {
  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: GRAY.MORE_LIGHT,
          borderWidth: check && 2,
          borderColor: check && PRIMARY.DEFAULT,
        },
      ]}
    >
      {check ? (
        <>
          <Pressable onPress={onPressDelete} style={styles.pressableView}>
            <View style={styles.imageView}>
              <FastImage
                source={{ uri: item.ExercisePhoto[0].uri }}
                style={styles.ExercisePhoto}
              />
            </View>

            <View style={styles.textsView}>
              <Text style={styles.ExerciseTitle}>{item.ExerciseTitle}</Text>
              <Text style={styles.ExerciseExplanation}>
                {item.ExerciseExplanation}
              </Text>
            </View>
          </Pressable>
          <View style={styles.buttonsView}>
            <Text>세트 수</Text>
            <NumberCounter value={count} onCountChange={onCountChange} />
          </View>
        </>
      ) : (
        <Pressable onPress={onPressUpload} style={styles.pressableView}>
          <View style={styles.imageViewNC}>
            <FastImage
              source={{ uri: item.ExercisePhoto[0].uri }}
              style={styles.ExercisePhoto}
            />
          </View>

          <View style={styles.textsViewNC}>
            <Text style={styles.ExerciseTitle}>{item.ExerciseTitle}</Text>
            <Text style={styles.ExerciseExplanation}>
              {item.ExerciseExplanation}
            </Text>
          </View>
        </Pressable>
      )}
    </View>
  );
};

PostItem.propTypes = {
  item: PropTypes.object.isRequired,
  check: PropTypes.bool.isRequired,
  onPressUpload: PropTypes.func.isRequired,
  onPressDelete: PropTypes.func.isRequired,
  onCountChange: PropTypes.func.isRequired,
  count: PropTypes.number.isRequired,
};

const imageWidth = Dimensions.get('window').width;

const styles = StyleSheet.create({
  container: {
    backgroundColor: WHITE,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 10,
    alignItems: 'center',
    flex: 1,
    paddingVertical: 10,
    borderRadius: 15,
    margin: 10,
    marginVertical: 5,
  },
  imageView: {
    flex: 1,
  },
  ExercisePhoto: {
    width: imageWidth / 5.5,
    borderRadius: 999,
    borderColor: PRIMARY.DEFAULT,
    height: imageWidth / 5.5,
  },
  textsView: {
    justifyContent: 'space-evenly',
    flex: 2.3,
  },
  imageViewNC: {
    flex: 1,
  },
  textsViewNC: {
    justifyContent: 'space-evenly',
    flex: 4,
  },
  buttonsView: {
    justifyContent: 'space-evenly',
    alignItems: 'center',
    height: imageWidth / 5.5,
    flex: 1,
  },
  ExerciseTitle: {
    fontSize: 18,
    fontWeight: '500',
    paddingHorizontal: 15,
  },
  ExerciseExplanation: {
    fontSize: 12,
    paddingHorizontal: 15,
  },
  pressableView: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    flex: 2,
  },
});

export default PostItem;
