import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { Button } from 'react-native-paper';
// import { PrimaryButton } from '../components';

export const CounterScreen = () => {
  const [counter, setCounter] = useState<number>(0);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{counter}</Text>
      {/* <PrimaryButton
        label="Incrementar"
        onPress={() => setCounter(counter + 1)}
        onLongPress={() => setCounter(0)}
      /> */}

      <Button
        mode="contained"
        onPress={() => setCounter(counter + 1)}
        onLongPress={() => setCounter(0)}
      >
        Incrementar
      </Button>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 80,
    color: 'black',
    fontWeight: '300',
  },
  button: {
    backgroundColor: Platform.OS === 'android' ? '#5856D6' : 'white',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,
  },
  buttonPressed: {
    backgroundColor: '#4746AB',
  },
});
