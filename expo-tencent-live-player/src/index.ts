// Reexport the native module. On web, it will be resolved to ExpoTencentLivePlayerModule.web.ts
// and on native platforms to ExpoTencentLivePlayerModule.ts
export { default } from './ExpoTencentLivePlayerModule';
export { default as ExpoTencentLivePlayerView } from './ExpoTencentLivePlayerView';
export * from  './ExpoTencentLivePlayer.types';
