import React from 'react';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import Ionicons from 'react-native-vector-icons/Ionicons';

import HomeScreen from '../screens/HomeScreen';
import CreateNoteScreen from '../screens/CreateNoteScreen';
import EditNoteScreen from '../screens/EditNoteScreen';
import ProfileScreen from '../screens/ProfileScreen';
import EditProfileScreen from '../screens//EditprofileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

/* ================= HOME STACK ================= */

function HomeStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
      />

      <Stack.Screen
        name="EditNote"
        component={EditNoteScreen}
      />
    </Stack.Navigator>
  );
}

/* ================= CREATE STACK ================= */

function CreateStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name="CreateNote"
        component={CreateNoteScreen}
      />
    </Stack.Navigator>
  );
}

/* ================= PROFILE STACK ================= */

function ProfileStack() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}>
      <Stack.Screen
        name="ProfileHome"
        component={ProfileScreen}
      />

      <Stack.Screen
        name="EditProfile"
        component={EditProfileScreen}
      />
    </Stack.Navigator>
  );
}

/* ================= APP NAVIGATOR ================= */

export default function AppNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerShown: false,

        tabBarStyle: {
          backgroundColor: '#140a2a',
          borderTopWidth: 0,
        },

        tabBarActiveTintColor: '#7c4dff',
        tabBarInactiveTintColor: '#999',

        tabBarIcon: ({color, size}) => {
          let iconName;

          switch (route.name) {
            case 'Home':
              iconName = 'home';
              break;

            case 'Create':
              iconName = 'add-circle';
              break;

            case 'Profile':
              iconName = 'person';
              break;

            default:
              iconName = 'ellipse';
          }

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}>
      <Tab.Screen
        name="Home"
        component={HomeStack}
      />

      <Tab.Screen
        name="Create"
        component={CreateStack}
      />

      <Tab.Screen
        name="Profile"
        component={ProfileStack}
      />
    </Tab.Navigator>
  );
}