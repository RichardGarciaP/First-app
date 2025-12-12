import React from 'react';
import { View, StyleSheet, Text, useWindowDimensions } from 'react-native';
// import { Dimensions } from 'react-native';

// const { width, height } = Dimensions.get('window');

export const DimesionScreen = () => {
  const { width, height } = useWindowDimensions();

  return (
    <View style={styles.container}>
      {/* <Text>DimesionScreen</Text> */}
      <View style={{ ...styles.purpleBox, width: width * 0.6 }} />
      <Text style={styles.title}>
        w: {width}, h: {height}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 300,
    height: 300,
    backgroundColor: 'red',
  },
  purpleBox: {
    backgroundColor: '#5856D6',
    height: '50%',
    width: '50%',
  },
  title: {
    fontSize: 30,
    textAlign: 'center',
  },
});
