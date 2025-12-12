import React, { useState } from 'react';
import { View, Text } from 'react-native';
import { globalStyles } from '../theme/global.style';
import { FAB } from 'react-native-paper';
import Icon from '@react-native-vector-icons/material-design-icons';
// import { Button } from 'react-native-paper';
// import { PrimaryButton } from '../components';

export const CounterM3Screen = () => {
  const [counter, setCounter] = useState<number>(10);

  return (
    <View style={globalStyles.centerContainer}>
      <Text style={globalStyles.title}>{counter}</Text>
      <Icon name="map" size={25} />
      <FAB
        icon="plus"
        style={globalStyles.fab}
        onPress={() => setCounter(counter + 1)}
      />
    </View>
  );
};
