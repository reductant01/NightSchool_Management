import { Dimensions, StyleSheet, View } from 'react-native';
import ExchangeIcon from '@/app_assets/main/class_request/list/coloredExchange.svg';
import CancelIcon from '@/app_assets/main/class_request/list/coloredCancel.svg';
import { CreateEntryButton } from '@/app_components/main_screen/class_request_screen/list_screen/CreateEntryButton';
import { router } from 'expo-router';
import GoBack from '@/app_assets/main/goback.svg';
import React from 'react';

const { width: screenWidth } = Dimensions.get('window');

export default function SelectScreen() {
  return (
    <View style={styles.container}>
      <GoBack
        onPress={() => {
          router.push('/main/class_request/list');
        }}
      />
      <View style={styles.btn}>
        <CreateEntryButton
          label="교환 요청서"
          Icon={ExchangeIcon}
          onPress={() => router.push('/main/class_request/create')}
        />
        <CreateEntryButton
          label="결강 요청서"
          Icon={CancelIcon}
          onPress={() => router.push('/main/class_request/create')}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F0F0',
    marginTop: screenWidth * 0.14,
    paddingHorizontal: screenWidth * 0.075,
  },
  btn: {
    position: 'absolute',
    top: '45%',
    left: '50%',
    transform: [
      { translateX: -(screenWidth * 0.7) / 2 },
      { translateY: -((screenWidth * 0.12 + screenWidth * 0.06 * 2 + screenWidth * 0.05) * 2) / 2 },
    ],
    width: screenWidth * 0.7,
    alignItems: 'center',
  },
});
