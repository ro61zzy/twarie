import AsyncStorage from '@react-native-async-storage/async-storage';

// Saves small pieces of data on this device. It is not encrypted: never store private keys here.

/** Returns the saved text, or null if there is none or it can't be read. */
export async function load(key: string) {
  try {
    return await AsyncStorage.getItem(key);
  } catch (error) {
    console.warn(`Could not load "${key}"`, error);
    return null;
  }
}

export async function save(key: string, value: string) {
  try {
    await AsyncStorage.setItem(key, value);
  } catch (error) {
    console.warn(`Could not save "${key}"`, error);
  }
}
