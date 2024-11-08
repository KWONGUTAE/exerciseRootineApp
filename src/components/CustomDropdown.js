import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  FlatList,
  Dimensions,
  StyleSheet,
} from 'react-native';
import { GRAY, BLACK } from '../colors';

const imageWidth = Dimensions.get('window').width;
const imageHeight = Dimensions.get('window').height;

const CustomDropdown = ({
  options,
  selectedValue,
  onSelect,
  style,
  modalStyle,
  placeholderText,
  selectedCategoryStyle,
  placeholderTextStyle,
  selectedValueStyle,
}) => {
  const [modalVisible, setModalVisible] = useState(false);

  return (
    <View style={[styles.container, style]}>
      <TouchableOpacity onPress={() => setModalVisible(true)}>
        {selectedValue ? (
          <View style={[styles.selectedCategoryStyle, selectedCategoryStyle]}>
            <Text style={[styles.selectedValue, selectedValueStyle]}>
              {selectedValue}
            </Text>
          </View>
        ) : (
          <View style={[styles.selectedCategoryStyle, selectedCategoryStyle]}>
            <Text style={[styles.placeholderText, placeholderTextStyle]}>
              {placeholderText || '카테고리를 선택해주세요.'}
            </Text>
          </View>
        )}
      </TouchableOpacity>
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View
          style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}
        >
          <View style={[styles.modalContent, modalStyle]}>
            <FlatList
              data={options}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    onSelect(item.value);
                    setModalVisible(false);
                  }}
                >
                  <Text style={{ paddingVertical: 10, fontSize: 18 }}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
              showsVerticalScrollIndicator={false} // 여기에 추가
            />
            <TouchableOpacity
              onPress={() => setModalVisible(false)}
              style={{ justifyContent: 'center', alignItems: 'center' }}
            >
              <Text>취소</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // Default container styles can be placed here if needed
  },
  selectedCategoryStyle: {
    paddingHorizontal: 15,
    borderWidth: 1,
    borderRadius: 5,
    borderColor: GRAY.DEFAULT,
    alignItems: 'center',
    justifyContent: 'center',
    color: BLACK,
  },

  placeholderText: {
    color: GRAY.DEFAULT,
    fontSize: 18,
  },
  modalContent: {
    backgroundColor: 'white',
    padding: 20,
    width: imageWidth - 40,
    height: imageHeight / 1.3,
    borderWidth: 2,
    borderRadius: 7,
    alignItems: 'center',
  },
  selectedValue: {},
});

export default CustomDropdown;
