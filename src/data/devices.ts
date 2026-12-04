export type DevicePlatform = 'ios' | 'android';
export type DeviceNotchStyle = 'dynamic-island' | 'punch-hole' | 'classic';

export interface MobileDevicePreset {
  id: string;
  name: string;
  width: number;
  height: number;
  platform: DevicePlatform;
  notch: DeviceNotchStyle;
  borderRadius: number;
}

export const MOBILE_DEVICES: MobileDevicePreset[] = [
  {
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    width: 393,
    height: 852,
    platform: 'ios',
    notch: 'dynamic-island',
    borderRadius: 50,
  },
  {
    id: 'iphone-16-pro-max',
    name: 'iPhone 16 Pro Max',
    width: 440,
    height: 956,
    platform: 'ios',
    notch: 'dynamic-island',
    borderRadius: 54,
  },
  {
    id: 'iphone-15',
    name: 'iPhone 15 / 14',
    width: 390,
    height: 844,
    platform: 'ios',
    notch: 'dynamic-island',
    borderRadius: 48,
  },
  {
    id: 'iphone-se',
    name: 'iPhone SE',
    width: 375,
    height: 667,
    platform: 'ios',
    notch: 'classic',
    borderRadius: 28,
  },
  {
    id: 'galaxy-s24',
    name: 'Samsung Galaxy S24',
    width: 360,
    height: 780,
    platform: 'android',
    notch: 'punch-hole',
    borderRadius: 38,
  },
  {
    id: 'pixel-9',
    name: 'Google Pixel 9',
    width: 412,
    height: 915,
    platform: 'android',
    notch: 'punch-hole',
    borderRadius: 42,
  },
];

export const DEFAULT_DEVICE_ID = MOBILE_DEVICES[0].id;
