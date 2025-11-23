import React from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { View, ViewProps } from 'react-native';

interface GradientBackgroundProps extends ViewProps {
  children: React.ReactNode;
  from?: string;
  to?: string;
}

export default function GradientBackground({
  children,
  from = '#0A0F1C',
  to = '#141A2A',
  style,
  ...props
}: GradientBackgroundProps) {
  return (
    <LinearGradient
      colors={[from, to]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={[{ flex: 1 }, style]}
      {...props}
    >
      {children}
    </LinearGradient>
  );
}

