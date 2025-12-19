import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { Plus } from 'lucide-react-native';
import { theme } from '../styles';

interface FloatingActionButtonProps {
  onPress: () => void;
}

export function FloatingActionButton({ onPress }: FloatingActionButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.fab,
        pressed && styles.fabPressed,
      ]}
    >
      <Plus size={24} color={theme.colors.white} strokeWidth={3} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  fab: {
    position: 'absolute',
    bottom: theme.spacing.xl,
    right: theme.spacing.xl,
    width: 56,
    height: 56,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.black,
    justifyContent: 'center',
    alignItems: 'center',
    ...theme.shadows.md,
  },
  fabPressed: {
    opacity: 0.8,
  },
});

