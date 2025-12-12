import React from 'react';
import { Pressable, Text, Platform, StyleSheet } from 'react-native';

interface Props {
  label: string;
  onPress?: () => void;
  onLongPress?: () => void;
}

export const PrimaryButton = ({ label, onPress, onLongPress }: Props) => {
  return (
    <Pressable
      onPress={() => onPress && onPress()}
      onLongPress={() => onLongPress && onLongPress()}
      style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
    >
      <Text style={{ color: Platform.OS === 'android' ? 'white' : '#5856D6' }}>
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: Platform.OS === 'android' ? '#5856D6' : 'white',
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 10,

    ...StyleSheet.absoluteFill,
  },
  buttonPressed: {
    backgroundColor: '#4746AB',
  },
});
