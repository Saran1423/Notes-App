import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

import {getNotes, saveNotes} from '../storage/notesStorage';

export default function EditNoteScreen({
  route,
  navigation,
}) {
  const {note} = route.params;

  const [title, setTitle] = useState(
    note?.title || '',
  );

  const [desc, setDesc] = useState(
    note?.desc || '',
  );

  const updateNote = async () => {
    if (!title.trim() && !desc.trim()) {
      Alert.alert(
        'Empty Note',
        'Please enter a title or description',
      );
      return;
    }

    try {
      const notes = await getNotes();

      const updatedNotes = notes.map(item =>
        item.id === note.id
          ? {
              ...item,
              title: title.trim(),
              desc: desc.trim(),
              date:
                new Date().toLocaleString(),
            }
          : item,
      );

      await saveNotes(updatedNotes);

      navigation.goBack();
    } catch (error) {
      console.log(
        'Update Note Error:',
        error,
      );

      Alert.alert(
        'Error',
        'Failed to update note',
      );
    }
  };

  return (
    <LinearGradient
      colors={[
        '#1c103a',
        '#140a2a',
        '#0d0618',
      ]}
      style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}>
        
        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity
            onPress={() =>
              navigation.goBack()
            }>
            <Icon
              name="arrow-back"
              size={26}
              color="#fff"
            />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>
            Edit Note
          </Text>

          <View style={{width: 26}} />
        </View>

        {/* HERO */}
        <LinearGradient
          colors={[
            '#7c4dff',
            '#512da8',
          ]}
          style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            Update Your Note
          </Text>

          <Text style={styles.heroSubtitle}>
            Modify the title and
            description below.
          </Text>
        </LinearGradient>

        {/* TITLE */}
        <Text style={styles.label}>
          Title
        </Text>

        <TextInput
          value={title}
          onChangeText={setTitle}
          placeholder="Enter title"
          placeholderTextColor="#777"
          style={styles.input}
        />

        {/* DESCRIPTION */}
        <Text style={styles.label}>
          Description
        </Text>

        <TextInput
          value={desc}
          onChangeText={setDesc}
          placeholder="Write something..."
          placeholderTextColor="#777"
          multiline
          textAlignVertical="top"
          style={styles.textArea}
        />

        {/* UPDATE BUTTON */}
        <TouchableOpacity
          style={styles.updateButton}
          onPress={updateNote}>
          <Icon
            name="save"
            size={20}
            color="#fff"
          />

          <Text style={styles.updateText}>
            Update Note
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
  },

  headerTitle: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
  },

  heroCard: {
    borderRadius: 20,
    padding: 24,
    marginBottom: 25,
  },

  heroTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },

  heroSubtitle: {
    color: '#ddd',
    marginTop: 8,
    fontSize: 14,
    lineHeight: 22,
  },

  label: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 10,
  },

  input: {
    backgroundColor:
      'rgba(255,255,255,0.08)',
    borderRadius: 14,
    color: '#fff',
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 15,
  },

  textArea: {
    backgroundColor:
      'rgba(255,255,255,0.08)',
    borderRadius: 14,
    color: '#fff',
    padding: 15,
    minHeight: 220,
  },

  updateButton: {
    marginTop: 25,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#7c4dff',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 40,
  },

  updateText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});