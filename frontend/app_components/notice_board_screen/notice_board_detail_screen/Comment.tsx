import React from 'react';
import { Dimensions, StyleSheet, Text, View } from 'react-native';

const { height: screenHeight } = Dimensions.get('window');

export const Comment = () => {
  return (
    <View style={styles.container}>
      <View style={styles.userName}>
        <Text style={styles.text}>user123edg</Text>
      </View>
      <View style={styles.comment}>
        <Text style={styles.text}>시가 너무 좋네요~</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'column',
    width: '100%',
    height: 'auto',
    backgroundColor: '#FFFFFF',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: screenHeight * 0.02,
    paddingBottom: screenHeight * 0.02,
  },
  userName: {
    width: '100%',
    height: 'auto',
  },
  comment: {
    width: '100%',
    height: 'auto',
  },
  text: {
    fontSize: 14,
    fontWeight: '400',
  },
});
