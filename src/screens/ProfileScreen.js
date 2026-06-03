import React, {useEffect, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

import {getProfile} from '../storage/profileStorage';

export default function ProfileScreen({
  navigation,
}) {
  const [profile, setProfile] = useState({
    name: '',
    dob: '',
    gender: '',
    email: '',
  });

  const loadProfile = async () => {
    const data = await getProfile();
    setProfile(data);
  };

  useEffect(() => {
    const unsubscribe =
      navigation.addListener(
        'focus',
        loadProfile,
      );

    return unsubscribe;
  }, [navigation]);

  return (
    <LinearGradient
      colors={['#1c103a', '#140a2a', '#0d0618']}
      style={styles.container}>
      <ScrollView>

        <View style={styles.header}>
          <Text style={styles.headerTitle}>
            Profile
          </Text>

          <TouchableOpacity
            style={styles.editButton}
            onPress={() =>
              navigation.navigate(
                'EditProfile',
              )
            }>
            <Icon
              name="edit"
              size={18}
              color="#fff"
            />

            <Text
              style={
                styles.editButtonText
              }>
              Edit
            </Text>
          </TouchableOpacity>
        </View>

        <View style={styles.card}>
                    <View style={styles.row}>
            <Text style={styles.label}>
              Full Name
            </Text>

            <Text style={styles.value}>
              {profile.name}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Date of Birth
            </Text>

            <Text style={styles.value}>
              {profile.dob}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Gender
            </Text>

            <Text style={styles.value}>
              {profile.gender}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Email
            </Text>

            <Text style={styles.value}>
              {profile.email}
            </Text>
          </View>

        </View>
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
    marginBottom: 25,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    
  },

  headerTitle: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginTop:20,
  },

  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#7c4dff',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 12,
    marginTop:20,
  },

  editButtonText: {
    color: '#fff',
    marginLeft: 6,
    fontWeight: '600',
  },

  card: {
    backgroundColor:
      'rgba(255,255,255,0.06)',
    borderRadius: 20,
    padding: 20,
  },

  row: {
    marginBottom: 22,
  },

  label: {
    color: '#888',
    fontSize: 13,
    marginBottom: 6,
  },

  value: {
    color: '#fff',
    fontSize: 17,
    fontWeight: '600',
  },
});