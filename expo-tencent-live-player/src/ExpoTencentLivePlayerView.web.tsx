import * as React from 'react';

import { ExpoTencentLivePlayerViewProps } from './ExpoTencentLivePlayer.types';

export default function ExpoTencentLivePlayerView(props: ExpoTencentLivePlayerViewProps) {
  return (
    <div>
      <iframe
        style={{ flex: 1 }}
        src={props.url}
        onLoad={() => props.onLoad({ nativeEvent: { url: props.url } })}
      />
    </div>
  );
}
