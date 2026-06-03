import AsyncStorage from '@react-native-async-storage/async-storage';

const PROFILE_KEY = 'USER_PROFILE';

const DEFAULT_PROFILE = {
  name: 'Your Name',
  dob: '01/01/2000',
  gender: 'Male',
  email: 'your@email.com',
};

export const getProfile = async () => {
  try {
    const data = await AsyncStorage.getItem(PROFILE_KEY);

    if (data) {
      return JSON.parse(data);
    }

    return DEFAULT_PROFILE;
  } catch (error) {
    console.log('Get Profile Error:', error);
    return DEFAULT_PROFILE;
  }
};

export const saveProfile = async profile => {
  try {
    await AsyncStorage.setItem(
      PROFILE_KEY,
      JSON.stringify(profile),
    );

    return true;
  } catch (error) {
    console.log('Save Profile Error:', error);
    return false;
  }
};

export const resetProfile = async () => {
  try {
    await AsyncStorage.removeItem(PROFILE_KEY);
    return true;
  } catch (error) {
    console.log('Reset Profile Error:', error);
    return false;
  }
};