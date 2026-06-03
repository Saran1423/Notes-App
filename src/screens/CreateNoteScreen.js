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

export default function CreateNoteScreen({navigation}) {
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');

  const saveNote = async () => {
    if (!title.trim() && !desc.trim()) {
      Alert.alert('Empty Note', 'Please enter a title or description');
      return;
    }

    const newNote = {
      id: Date.now().toString(),
      title,
      desc,
      date: new Date().toLocaleString(),
    };

    const oldNotes = await getNotes();

    await saveNotes([newNote, ...oldNotes]);

    navigation.navigate('Home');
  };

  return (
    <LinearGradient
      colors={['#1c103a', '#140a2a', '#0d0618']}
      style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <Icon name="arrow-back" size={26} color="#fff" />
          </TouchableOpacity>

          <Text style={styles.headerTitle}>Create Note</Text>

          <View style={{width: 26}} />
        </View>

        {/* HERO CARD */}
        <LinearGradient
          colors={['#7c4dff', '#512da8']}
          style={styles.heroCard}>
          <Text style={styles.heroTitle}>
            New Note
          </Text>

          <Text style={styles.heroSubtitle}>
            Capture your thoughts, ideas and reminders.
          </Text>
        </LinearGradient>

        {/* TITLE */}
        <Text style={styles.label}>Title</Text>

        <TextInput
          placeholder="Enter note title..."
          placeholderTextColor="#777"
          value={title}
          onChangeText={setTitle}
          style={styles.input}
        />

        {/* DESCRIPTION */}
        <Text style={styles.label}>Description</Text>

        <TextInput
          placeholder="Write your note here..."
          placeholderTextColor="#777"
          value={desc}
          onChangeText={setDesc}
          multiline
          textAlignVertical="top"
          style={styles.textArea}
        />

        {/* SAVE BUTTON */}
        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveNote}>
          <Icon name="save" size={20} color="#fff" />

          <Text style={styles.saveText}>
            Save Note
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
    marginTop:40,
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
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 14,
    color: '#fff',
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 15,
  },

  textArea: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 14,
    color: '#fff',
    padding: 15,
    minHeight: 220,
  },

  saveButton: {
    marginTop: 25,
    height: 56,
    borderRadius: 14,
    backgroundColor: '#7c4dff',
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'row',
    marginBottom: 40,
  },

  saveText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
});