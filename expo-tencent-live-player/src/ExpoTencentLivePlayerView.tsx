import { requireNativeView } from 'expo';
import * as React from 'react';

import { ExpoTencentLivePlayerViewProps } from './ExpoTencentLivePlayer.types';

const NativeView: React.ComponentType<ExpoTencentLivePlayerViewProps> =
  requireNativeView('ExpoTencentLivePlayer');

export default function ExpoTencentLivePlayerView(props: ExpoTencentLivePlayerViewProps) {
  return <NativeView {...props} />;
}
