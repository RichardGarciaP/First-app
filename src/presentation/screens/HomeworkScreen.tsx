import React from 'react';
import { StyleSheet, View } from 'react-native';

export const HomeworkScreen = () => {
  return (
    <View style={styles.container}>
      <View style={[styles.box, styles.purpleBox]} />
      <View style={[styles.box, styles.orangeBox]} />
      <View style={[styles.box, styles.blueBox]} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    // justifyContent: 'center',
    // alignItems: 'stretch',
    // justifyContent: 'space-between',
    // alignItems: 'stretch',
    backgroundColor: '#28425B',
    // flexDirection: 'row',
    // justifyContent: 'space-between',
    // alignItems: 'stretch',
    justifyContent: 'center',
    // flexWrap: 'wrap',
    alignItems: 'center',
    // alignContent: 'flex-end',
    flexDirection: 'row',
  },
  box: {
    width: 100,
    height: 100,
    borderWidth: 10,
    borderColor: 'white',
  },
  purpleBox: {
    backgroundColor: '#5856D6',
    // alignSelf: 'flex-end',
    // flex: 1,
  },
  orangeBox: {
    backgroundColor: '#F0A23B',
    position: 'relative',
    // left: 100,
    top: 50,
    // alignSelf: 'center',
    // flex: 1,
    // flex: 2,
  },
  blueBox: {
    backgroundColor: '#28C4D9',
    // alignSelf: 'center',
    // width: 'auto',
    // flex: 3,
  },
});
