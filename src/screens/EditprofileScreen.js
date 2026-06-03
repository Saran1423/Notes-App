import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

import {
  getProfile,
  saveProfile,
} from '../storage/profileStorage';

export default function EditProfileScreen({
  navigation,
}) {
  const [name, setName] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const profile = await getProfile();

    setName(profile.name || '');
    setDob(profile.dob || '');
    setGender(profile.gender || '');
    setEmail(profile.email || '');
  };

  const handleSave = async () => {
    const profile = {
      name,
      dob,
      gender,
      email,
    };

    await saveProfile(profile);

    Alert.alert(
      'Success',
      'Profile updated successfully',
      [
        {
          text: 'OK',
          onPress: () =>
            navigation.goBack(),
        },
      ],
    );
  };

  return (
    <LinearGradient
      colors={['#1c103a', '#140a2a', '#0d0618']}
      style={styles.container}>
      <ScrollView>

        <View style={styles.header}>
          <TouchableOpacity
            onPress={() =>
              navigation.goBack()
            }>
            <Icon
              name="arrow-back"
              size={24}
              color="#fff"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Edit Profile
          </Text>

          <View style={{width: 24}} />
        </View>

        <Text style={styles.label}>
          Full Name
        </Text>

        <TextInput
          value={name}
          onChangeText={setName}
          placeholder="Enter Name"
          placeholderTextColor="#777"
          style={styles.input}
        />

        <Text style={styles.label}>
          Date of Birth
        </Text>

        <TextInput
          value={dob}
          onChangeText={setDob}
          placeholder="DD/MM/YYYY"
          placeholderTextColor="#777"
          style={styles.input}
        />

        <Text style={styles.label}>
          Gender
        </Text>

        <TextInput
          value={gender}
          onChangeText={setGender}
          placeholder="Gender"
          placeholderTextColor="#777"
          style={styles.input}
        />

        <Text style={styles.label}>
          Email
        </Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Email"
          placeholderTextColor="#777"
          keyboardType="email-address"
          style={styles.input}
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}>
          <Icon
            name="save"
            size={20}
            color="#fff"
          />

          <Text style={styles.saveText}>
            Save Changes
          </Text>
        </TouchableOpacity>

      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },

  header: {
    marginTop: 25,
    marginBottom: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  headerTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
    marginTop:20,
  },

  label: {
    color: '#fff',
    marginBottom: 8,
    marginTop: 10,
    fontWeight: '600',
  },

  input: {
    backgroundColor:
      'rgba(255,255,255,0.08)',
    borderRadius: 14,
    color: '#fff',
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 12,
  },

  saveButton: {
    marginTop: 25,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#7c4dff',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
  },

  saveText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '700',
    fontSize: 16,
  },
});