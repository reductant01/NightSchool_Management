import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';
import { Line } from './Line';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

export const Body = () => {
  return (
    <View style={styles.container}>
      <View style={styles.title}>
        <Text style={styles.titleText}>낙화</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.contentText}>
          가야 할 때가 언제인가를 분명히 알고 가는 이의 뒷모습은 얼마나 아름다운가. 봄 한철 격정을
          인내한 나의 사랑은 지고 있다. 분분한 낙화. 결별이 이룩하는 축복에 싸여 지금은 가야 할 때.
        </Text>
      </View>
      <View style={styles.postInfo}>
        <Text style={styles.postTime}>2025.07.23 18:23</Text>
        <Text style={styles.views}>조회수 100 · 댓글 3</Text>
      </View>
      <Line />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: screenWidth,
    height: 'auto',
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingLeft: screenWidth * 0.1,
    paddingRight: screenWidth * 0.1,
  },
  title: {
    width: '100%',
    height: 'auto',
  },
  titleText: {
    fontSize: 22,
    fontWeight: '500',
  },
  content: {
    width: '100%',
    height: 'auto',
    minHeight: screenHeight * 0.2,
    marginTop: screenHeight * 0.03,
  },
  contentText: {
    fontSize: 16,
    fontWeight: '400',
  },
  postInfo: {
    position: 'relative',
    width: '100%',
    height: 'auto',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: screenHeight * 0.03,
    marginBottom: screenHeight * 0.03,
  },
  postTime: {
    fontSize: 12,
  },
  views: {
    fontSize: 12,
  },
});
