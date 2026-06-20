import React, { useState } from 'react';
import {
  Alert,
  FlatList,
  Image,
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { StatusBar as ExpoStatusBar } from 'expo-status-bar';

const OU_CRIMSON = '#841617';
const OU_DARK = '#1F1F1F';
const OU_GRAY = '#F3F3F3';
const OU_WHITE = '#FFFFFF';

const starterTodos = [
  { id: '1', title: 'Watch React Native basics lecture' },
  { id: '2', title: 'Finish ACS 5413 Week 2 assignment' },
  { id: '3', title: 'Upload demo video and GitHub link' },
];

export default function App() {
  const [todos, setTodos] = useState(starterTodos);
  const [modalVisible, setModalVisible] = useState(false);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = () => {
    const trimmedTodo = newTodo.trim();

    if (!trimmedTodo) {
      Alert.alert('Missing item', 'Please enter a task before adding it.');
      return;
    }

    const todo = {
      id: Date.now().toString(),
      title: trimmedTodo,
    };

    setTodos((currentTodos) => [todo, ...currentTodos]);
    setNewTodo('');
    setModalVisible(false);
  };

  const deleteTodo = (id) => {
    setTodos((currentTodos) => currentTodos.filter((todo) => todo.id !== id));
  };

  const renderTodo = ({ item }) => (
    <View style={styles.todoCard}>
      <View style={styles.todoTextContainer}>
        <Text style={styles.todoBullet}>✓</Text>
        <Text style={styles.todoText}>{item.title}</Text>
      </View>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={`Delete ${item.title}`}
        style={styles.deleteButton}
        onPress={() => deleteTodo(item.id)}
      >
        <Text style={styles.deleteButtonText}>Delete</Text>
      </Pressable>
    </View>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <ExpoStatusBar style="light" />
      <View style={styles.container}>
        <View style={styles.header}>
          <Image source={require('./assets/ou-logo.png')} style={styles.logo} />
          <View style={styles.headerTextContainer}>
            <Text style={styles.courseText}>University of Oklahoma</Text>
            <Text style={styles.title}>Student To Do List</Text>
          </View>
        </View>

        <View style={styles.summaryBox}>
          <Text style={styles.summaryNumber}>{todos.length}</Text>
          <Text style={styles.summaryText}>active task{todos.length === 1 ? '' : 's'} for this week</Text>
        </View>

        <Pressable style={styles.addButton} onPress={() => setModalVisible(true)}>
          <Text style={styles.addButtonText}>+ Add New Task</Text>
        </Pressable>

        <FlatList
          data={todos}
          keyExtractor={(item) => item.id}
          renderItem={renderTodo}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No tasks yet. Add a new task to get organized.</Text>
            </View>
          }
        />

        <Modal
          visible={modalVisible}
          animationType="slide"
          transparent={true}
          onRequestClose={() => setModalVisible(false)}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
            style={styles.modalOverlay}
          >
            <View style={styles.modalCard}>
              <Text style={styles.modalTitle}>Add a To Do Item</Text>
              <Text style={styles.modalDirections}>Enter a task for your ACS 5413 checklist.</Text>

              <TextInput
                style={styles.input}
                placeholder="Example: Record app demo video"
                placeholderTextColor="#777"
                value={newTodo}
                onChangeText={setNewTodo}
                autoFocus={true}
              />

              <View style={styles.modalButtons}>
                <Pressable style={styles.cancelButton} onPress={() => setModalVisible(false)}>
                  <Text style={styles.cancelButtonText}>Cancel</Text>
                </Pressable>

                <Pressable style={styles.saveButton} onPress={addTodo}>
                  <Text style={styles.saveButtonText}>Save Task</Text>
                </Pressable>
              </View>
            </View>
          </KeyboardAvoidingView>
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: OU_CRIMSON,
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
  },
  container: {
    flex: 1,
    backgroundColor: OU_GRAY,
  },
  header: {
    backgroundColor: OU_CRIMSON,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  logo: {
    width: 70,
    height: 70,
    borderRadius: 12,
    backgroundColor: OU_WHITE,
    marginRight: 14,
  },
  headerTextContainer: {
    flex: 1,
  },
  courseText: {
    color: OU_WHITE,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  title: {
    color: OU_WHITE,
    fontSize: 28,
    fontWeight: '800',
  },
  summaryBox: {
    backgroundColor: OU_WHITE,
    margin: 18,
    borderRadius: 16,
    padding: 18,
    borderLeftWidth: 8,
    borderLeftColor: OU_CRIMSON,
    elevation: 2,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  summaryNumber: {
    color: OU_CRIMSON,
    fontSize: 36,
    fontWeight: '900',
  },
  summaryText: {
    color: OU_DARK,
    fontSize: 16,
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: OU_CRIMSON,
    marginHorizontal: 18,
    paddingVertical: 15,
    borderRadius: 14,
    alignItems: 'center',
  },
  addButtonText: {
    color: OU_WHITE,
    fontSize: 18,
    fontWeight: '800',
  },
  listContent: {
    padding: 18,
    paddingBottom: 36,
  },
  todoCard: {
    backgroundColor: OU_WHITE,
    borderRadius: 16,
    marginBottom: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  todoTextContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    paddingRight: 10,
  },
  todoBullet: {
    color: OU_CRIMSON,
    fontSize: 20,
    fontWeight: '900',
    marginRight: 10,
  },
  todoText: {
    color: OU_DARK,
    fontSize: 16,
    fontWeight: '600',
    flex: 1,
  },
  deleteButton: {
    backgroundColor: OU_DARK,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 10,
  },
  deleteButtonText: {
    color: OU_WHITE,
    fontWeight: '800',
  },
  emptyBox: {
    backgroundColor: OU_WHITE,
    padding: 24,
    borderRadius: 16,
    alignItems: 'center',
  },
  emptyText: {
    color: OU_DARK,
    fontSize: 16,
    textAlign: 'center',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.55)',
    justifyContent: 'center',
    padding: 22,
  },
  modalCard: {
    backgroundColor: OU_WHITE,
    borderRadius: 22,
    padding: 22,
  },
  modalTitle: {
    color: OU_CRIMSON,
    fontSize: 24,
    fontWeight: '900',
    marginBottom: 8,
  },
  modalDirections: {
    color: OU_DARK,
    fontSize: 15,
    marginBottom: 16,
  },
  input: {
    borderWidth: 2,
    borderColor: OU_CRIMSON,
    borderRadius: 12,
    padding: 14,
    fontSize: 16,
    color: OU_DARK,
    backgroundColor: '#FAFAFA',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 18,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#E8E8E8',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginRight: 8,
  },
  cancelButtonText: {
    color: OU_DARK,
    fontWeight: '800',
  },
  saveButton: {
    flex: 1,
    backgroundColor: OU_CRIMSON,
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginLeft: 8,
  },
  saveButtonText: {
    color: OU_WHITE,
    fontWeight: '900',
  },
});
