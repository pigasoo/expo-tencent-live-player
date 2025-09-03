import { registerWebModule, NativeModule } from 'expo';

import { ExpoTencentLivePlayerModuleEvents } from './ExpoTencentLivePlayer.types';

class ExpoTencentLivePlayerModule extends NativeModule<ExpoTencentLivePlayerModuleEvents> {
  PI = Math.PI;
  async setValueAsync(value: string): Promise<void> {
    this.emit('onChange', { value });
  }
  hello() {
    return 'Hello world! 👋';
  }
}

export default registerWebModule(ExpoTencentLivePlayerModule, 'ExpoTencentLivePlayerModule');
