import { Platform } from 'react-native';

import NearbyProvidersScreenNative from './NearbyProvidersScreen.native';
import NearbyProvidersScreenWeb from './NearbyProvidersScreen.web';

const NearbyProvidersScreen =
  Platform.OS === 'web' ? NearbyProvidersScreenWeb : NearbyProvidersScreenNative;

export default NearbyProvidersScreen;






