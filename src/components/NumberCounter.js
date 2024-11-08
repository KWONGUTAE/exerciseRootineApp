import { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { BLACK, WHITE } from '../colors';

const NumberCounter = ({ value, onCountChange }) => {
  const [count, setCount] = useState(value);

  useEffect(() => {
    setCount(value);
  }, [value]);

  const handleDecrease = () => {
    setCount((prevCount) => {
      const newCount = prevCount - 1;
      onCountChange(newCount);
      return newCount;
    });
  };

  const handleIncrease = () => {
    setCount((prevCount) => {
      const newCount = prevCount + 1;
      onCountChange(newCount);
      return newCount;
    });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.minusButton} onPress={handleDecrease}>
        <Text style={styles.buttonText}>-</Text>
      </TouchableOpacity>

      <View style={styles.numberContainer}>
        <Text style={styles.numberText}>{count}</Text>
      </View>

      <TouchableOpacity style={styles.plusButton} onPress={handleIncrease}>
        <Text style={styles.buttonText}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  button: {
    backgroundColor: WHITE,
    borderWidth: 1,
    height: 35,
    width: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: BLACK,
    fontSize: 20,
  },
  numberContainer: {
    borderWidth: 1,
    borderColor: 'black',
    justifyContent: 'center',
    alignItems: 'center',
    height: 35,
    width: 35,
  },
  numberText: {
    fontSize: 18,
  },
  minusButton: {
    backgroundColor: WHITE,
    borderWidth: 1,
    borderRightWidth: 0,
    borderTopLeftRadius: 7.5,
    borderBottomLeftRadius: 7.5,
    height: 35,
    width: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusButton: {
    backgroundColor: WHITE,
    borderWidth: 1,
    borderLeftWidth: 0,
    borderTopRightRadius: 7.5,
    borderBottomRightRadius: 7.5,
    height: 35,
    width: 35,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default NumberCounter;
