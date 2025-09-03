import { NativeModule, requireNativeModule } from 'expo';

import { ExpoTencentLivePlayerModuleEvents } from './ExpoTencentLivePlayer.types';

declare class ExpoTencentLivePlayerModule extends NativeModule<ExpoTencentLivePlayerModuleEvents> {
  PI: number;
  hello(): string;
  setValueAsync(value: string): Promise<void>;
}

// This call loads the native module object from the JSI.
export default requireNativeModule<ExpoTencentLivePlayerModule>('ExpoTencentLivePlayer');
