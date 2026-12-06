import { Body } from '@/app_components/notice_board_screen/notice_board_detail_screen/Body';
import { CommentInputBar } from '@/app_components/notice_board_screen/notice_board_detail_screen/CommentInputBar';
import { Comments } from '@/app_components/notice_board_screen/notice_board_detail_screen/Comments';
import { Header } from '@/app_components/notice_board_screen/notice_board_detail_screen/Header';
import React, { useEffect, useRef, useState } from 'react';
import { ScrollView, StatusBar, StyleSheet, View } from 'react-native';

const NoticeBoardDetailScreen = () => {
  const scrollRef = useRef<ScrollView>(null);
  const [isInputClicked, setIsInputClicked] = useState(false);

  useEffect(() => {
    if (isInputClicked) {
      scrollRef.current?.scrollToEnd();
      setIsInputClicked(false);
    }
  }, [isInputClicked]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      <Header />
      <ScrollView ref={scrollRef}>
        <Body />
        <Comments />
      </ScrollView>
      <CommentInputBar setIsInputClicked={setIsInputClicked} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
    backgroundColor: '#FFFFFF',
    justifyContent: 'flex-start',
    alignItems: 'center',
  },
});

export default NoticeBoardDetailScreen;
