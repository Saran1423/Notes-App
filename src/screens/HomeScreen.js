import React, {useEffect, useState, useCallback} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  ActivityIndicator,
  TextInput,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import Ionicons from 'react-native-vector-icons/Ionicons';

import {getNotes, saveNotes} from '../storage/notesStorage';

export default function HomeScreen({navigation}) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);

  const loadNotes = async () => {
    try {
      setLoading(true);

      const data = await getNotes();
      setNotes(data || []);
    } catch (error) {
      console.log('Load Notes Error:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const unsubscribe = navigation.addListener(
      'focus',
      loadNotes,
    );

    return unsubscribe;
  }, [navigation]);

  const deleteNote = async id => {
    const updated = notes.filter(
      item => item.id !== id,
    );

    setNotes(updated);
    await saveNotes(updated);
  };

  const handleSearch = useCallback(
    text => {
      setQuery(text);

      if (!text.trim()) {
        setResults([]);
        return;
      }

      const q = text.toLowerCase();

      const filtered = notes.filter(
        note =>
          note.title?.toLowerCase().includes(q) ||
          note.desc?.toLowerCase().includes(q),
      );

      setResults(filtered);
    },
    [notes],
  );

  const featuredNote =
    notes.length > 0 ? notes[0] : null;

  if (loading) {
    return (
      <LinearGradient
        colors={['#1c103a', '#140a2a', '#0d0618']}
        style={styles.loader}>
        <ActivityIndicator
          size="large"
          color="#8a5cff"
        />
      </LinearGradient>
    );
  }

  return (
    <LinearGradient
      colors={['#1c103a', '#140a2a', '#0d0618']}
      style={{flex: 1}}>
      <ScrollView
        showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View style={styles.header}>
          <Icon
            name="sticky-note-2"
            size={26}
            color="#fff"
          />

          <Text style={styles.logoText}>
            My Notes
          </Text>

          <TouchableOpacity
            onPress={() => setShowSearch(true)}>
            <Icon
              name="search"
              size={24}
              color="#fff"
            />
          </TouchableOpacity>
        </View>

        {/* FEATURED NOTE */}
        {featuredNote && (
          <TouchableOpacity
            style={styles.heroWrapper}
            onPress={() =>
              navigation.navigate(
                'EditNote',
                {
                  note: featuredNote,
                },
              )
            }>
            <LinearGradient
              colors={['#7c4dff', '#512da8']}
              style={styles.hero}>
              <Text style={styles.heroTitle}>
                {featuredNote.title ||
                  'Untitled Note'}
              </Text>

              <Text
                style={styles.heroContent}
                numberOfLines={4}>
                {featuredNote.desc ||
                  'No description'}
              </Text>

              <Text style={styles.heroDate}>
                {featuredNote.date}
              </Text>

              <View style={styles.heroButton}>
                <Icon
                  name="edit"
                  color="#fff"
                  size={18}
                />

                <Text
                  style={
                    styles.heroButtonText
                  }>
                  Edit Note
                </Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}

        {/* NOTES */}
        <Text style={styles.sectionTitle}>
          All Notes
        </Text>

        {notes.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="document-text-outline"
              size={70}
              color="#777"
            />

            <Text style={styles.emptyTitle}>
              No Notes Yet
            </Text>

            <Text
              style={
                styles.emptySubtitle
              }>
              Create your first note.
            </Text>
          </View>
        ) : (
          notes.map(item => (
            <View
              key={item.id}
              style={styles.noteCard}>
              <View style={{flex: 1}}>
                <Text
                  style={
                    styles.noteTitle
                  }>
                  {item.title ||
                    'Untitled'}
                </Text>

                <Text
                  numberOfLines={3}
                  style={
                    styles.noteContent
                  }>
                  {item.desc ||
                    'No description'}
                </Text>

                <Text
                  style={
                    styles.noteDate
                  }>
                  {item.date}
                </Text>
              </View>

              <View
                style={
                  styles.actions
                }>
                <TouchableOpacity
                  style={
                    styles.iconBtn
                  }
                  onPress={() =>
                    navigation.navigate(
                      'EditNote',
                      {note: item},
                    )
                  }>
                  <Icon
                    name="edit"
                    size={20}
                    color="#fff"
                  />
                </TouchableOpacity>

                <TouchableOpacity
                  style={
                    styles.iconBtn
                  }
                  onPress={() =>
                    deleteNote(
                      item.id,
                    )
                  }>
                  <Icon
                    name="delete"
                    size={20}
                    color="#ff6b6b"
                  />
                </TouchableOpacity>
              </View>
            </View>
          ))
        )}
              </ScrollView>

      {/* SEARCH OVERLAY */}
      {showSearch && (
        <View style={styles.overlay}>
          <View style={styles.searchBox}>
            <View style={styles.inputRow}>
              <Ionicons
                name="search"
                size={20}
                color="#aaa"
              />

              <TextInput
                placeholder="Search notes..."
                placeholderTextColor="#777"
                value={query}
                onChangeText={handleSearch}
                style={styles.input}
                autoFocus
              />

              <TouchableOpacity
                onPress={() => {
                  setShowSearch(false);
                  setQuery('');
                  setResults([]);
                }}>
                <Ionicons
                  name="close"
                  size={22}
                  color="#fff"
                />
              </TouchableOpacity>
            </View>

            <ScrollView
              style={{marginTop: 10}}>
              {results.length > 0 ? (
                results.map(item => (
                  <TouchableOpacity
                    key={item.id}
                    style={styles.resultCard}
                    onPress={() => {
                      setShowSearch(false);
                      setQuery('');
                      setResults([]);

                      navigation.navigate(
                        'EditNote',
                        {
                          note: item,
                        },
                      );
                    }}>
                    <View style={{flex: 1}}>
                      <Text
                        style={
                          styles.resultTitle
                        }>
                        {item.title}
                      </Text>

                      <Text
                        numberOfLines={2}
                        style={
                          styles.resultContent
                        }>
                        {item.desc}
                      </Text>

                      <Text
                        style={
                          styles.resultDate
                        }>
                        {item.date}
                      </Text>
                    </View>
                  </TouchableOpacity>
                ))
              ) : query.trim() ? (
                <Text
                  style={{
                    color: '#aaa',
                    textAlign: 'center',
                    marginTop: 20,
                  }}>
                  No notes found
                </Text>
              ) : null}
            </ScrollView>
          </View>
        </View>
      )}
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
  },

  logoText: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginTop:40,
  },

  heroWrapper: {
    marginHorizontal: 16,
    borderRadius: 20,
    overflow: 'hidden',
  },

  hero: {
    padding: 24,
    minHeight: 240,
    justifyContent: 'flex-end',
  },

  heroTitle: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '700',
  },

  heroContent: {
    color: '#ddd',
    marginTop: 10,
    fontSize: 14,
    lineHeight: 22,
  },

  heroDate: {
    color: '#ccc',
    marginTop: 12,
    fontSize: 12,
  },

  heroButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
    alignSelf: 'flex-start',
    backgroundColor:
      'rgba(255,255,255,0.15)',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 12,
  },

  heroButtonText: {
    color: '#fff',
    marginLeft: 6,
  },

  sectionTitle: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
    margin: 16,
  },

  noteCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginHorizontal: 16,
    marginBottom: 12,
    backgroundColor:
      'rgba(255,255,255,0.06)',
    padding: 14,
    borderRadius: 14,
  },

  noteTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },

  noteContent: {
    color: '#aaa',
    marginTop: 8,
    lineHeight: 20,
  },

  noteDate: {
    color: '#666',
    fontSize: 11,
    marginTop: 10,
  },

  actions: {
    flexDirection: 'row',
    marginLeft: 12,
  },

  iconBtn: {
    marginLeft: 12,
  },

  emptyContainer: {
    alignItems: 'center',
    marginTop: 80,
  },

  emptyTitle: {
    color: '#fff',
    fontSize: 18,
    marginTop: 15,
  },

  emptySubtitle: {
    color: '#888',
    marginTop: 6,
  },

  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor:
      'rgba(0,0,0,0.9)',
    padding: 16,
  },

  searchBox: {
    backgroundColor: '#1c103a',
    borderRadius: 16,
    padding: 14,
    marginTop: 70,
    maxHeight: '80%',
  },

  inputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a1a4a',
    borderRadius: 12,
    paddingHorizontal: 10,
    height: 50,
  },

  input: {
    flex: 1,
    color: '#fff',
    marginLeft: 10,
  },

  resultCard: {
    marginTop: 10,
    backgroundColor:
      'rgba(255,255,255,0.05)',
    padding: 12,
    borderRadius: 12,
  },

  resultTitle: {
    color: '#fff',
    fontWeight: '600',
  },

  resultContent: {
    color: '#aaa',
    marginTop: 4,
  },

  resultDate: {
    color: '#777',
    marginTop: 6,
    fontSize: 11,
  },
});