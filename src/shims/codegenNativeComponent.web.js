// Minimal shim for web: emulate React Native's codegenNativeComponent by
// returning a simple HostComponent substitute using react-native-web's View.
// This prevents libraries that import codegen-based components from crashing
// on web. It will not provide actual native functionality, only a placeholder.

import * as React from 'react';
import { View } from 'react-native';

export default function codegenNativeComponent() {
  const ShimComponent = React.forwardRef((props, ref) => {
    return <View ref={ref} {...props} />;
  });
  return ShimComponent;
}