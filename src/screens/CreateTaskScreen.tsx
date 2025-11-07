import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  Alert,
  TouchableOpacity,
  Platform,
} from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { TaskContext } from '../context/TaskContext';

const priorityOptions = [
  { label: 'Urgent', value: 4 },
  { label: 'High', value: 3 },
  { label: 'Medium', value: 2 },
  { label: 'Low', value: 1 },
];

const CreateTaskScreen: React.FC<any> = ({ navigation }) => {
  const { createTask } = useContext(TaskContext);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [priority, setPriority] = useState(2);
  const [categoryInput, setCategoryInput] = useState('');
  const [categories, setCategories] = useState<string[]>([]);

  const addCategory = () => {
    if (categoryInput.trim() && !categories.includes(categoryInput.trim())) {
      setCategories([...categories, categoryInput.trim()]);
      setCategoryInput('');
    }
  };

  const removeCategory = (index: number) => {
    setCategories(categories.filter((_, i) => i !== index));
  };

  const onCreate = async () => {
    if (!title || !description || !deadline || !priority) {
      Alert.alert('Error', 'All fields are required!');
      return;
    }

    try {
      await createTask({
        title,
        description,
        deadline: deadline.toISOString().split('T')[0],
        priority,
        categories,
      });

      navigation.goBack();
    } catch (err) {
      console.warn(err);
      Alert.alert('Error', 'Unable to create task');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Create Task</Text>

      <TextInput
        placeholder="Title"
        placeholderTextColor="#555"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Description"
        placeholderTextColor="#555"
        value={description}
        onChangeText={setDescription}
        style={styles.input}
      />

      <TouchableOpacity
        onPress={() => setShowDatePicker(true)}
        style={styles.dateInput}
      >
        <Text style={{ color: deadline ? 'white' : '#555' }}>
          {deadline ? deadline.toDateString() : 'Select Deadline'}
        </Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={deadline || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(event, selectedDate) => {
            setShowDatePicker(false);
            if (selectedDate) setDeadline(selectedDate);
          }}
        />
      )}

      {/* PRIORITY SELECT */}
      <Text style={styles.label}>Select Priority</Text>
      <View style={styles.priorityContainer}>
        {priorityOptions.map(p => (
          <TouchableOpacity
            key={p.value}
            style={[
              styles.priorityBtn,
              priority === p.value && styles.prioritySelected,
            ]}
            onPress={() => setPriority(p.value)}
          >
            <Text
              style={[
                priority === p.value
                  ? styles.prioritySelectedText
                  : styles.priorityText,
              ]}
            >
              {p.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* CATEGORY INPUT */}
      <Text style={styles.label}>Categories:</Text>
      <View style={styles.tagRow}>
        <TextInput
          placeholder="Add category"
          placeholderTextColor="#555"
          value={categoryInput}
          onChangeText={setCategoryInput}
          style={[styles.input, { flex: 1, marginBottom: 0 }]}
        />
        <TouchableOpacity style={styles.addBtn} onPress={addCategory}>
          <Text style={styles.btnText}>Add</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.categoryContainer}>
        {categories.map((cat, index) => (
          <View key={index} style={styles.categoryTag}>
            <Text style={styles.categoryText}>{cat}</Text>
            <Text
              style={styles.removeTag}
              onPress={() => removeCategory(index)}
            >
              ✕
            </Text>
          </View>
        ))}
      </View>

      <TouchableOpacity style={styles.createBtn} onPress={onCreate}>
        <Text style={styles.btnText}>Create Task</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'black' },
  title: { fontSize: 22, fontWeight: 'bold', marginBottom: 12, color: 'white' },
  input: {
    borderWidth: 1,
    borderColor: '#444',
    padding: 10,
    borderRadius: 6,
    color: 'white',
    marginBottom: 12,
    backgroundColor: '#111',
  },
  label: { color: 'white', marginBottom: 6, marginTop: 10 },
  createBtn: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    borderRadius: 6,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtn: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnText: { color: 'white', fontWeight: '600' },
  dateInput: {
    borderWidth: 1,
    borderColor: '#444',
    padding: 12,
    borderRadius: 6,
    marginBottom: 12,
    backgroundColor: '#111',
  },
  pickerWrapper: {
    borderWidth: 1,
    borderColor: '#444',
    borderRadius: 6,
    marginBottom: 12,
    backgroundColor: '#111',
  },
  priorityContainer: { flexDirection: 'row', marginBottom: 12, gap: 8 },
  priorityBtn: {
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: '#eee',
    borderRadius: 6,
  },
  prioritySelected: { backgroundColor: '#007bff' },
  priorityText: { color: 'black', fontWeight: '600' },
  prioritySelectedText: { color: 'white', fontWeight: '600' },
  tagRow: { flexDirection: 'row', gap: 10, marginBottom: 10 },
  categoryContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },
  categoryTag: {
    flexDirection: 'row',
    backgroundColor: '#333',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 20,
    alignItems: 'center',
  },
  categoryText: { color: 'white', marginRight: 6 },
  removeTag: { color: 'red', fontWeight: 'bold' },
});

export default CreateTaskScreen;
