import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Task } from '../context/TaskContext';

type Props = {
  task: Task;
  onToggle: (id: string, isCompleted: boolean) => void;
  onDelete: () => void;
};

const priorityOptions = ['Low', 'Medium', 'High', 'Urgent'];

const TaskItem: React.FC<Props> = ({ task, onToggle, onDelete }) => {
  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <Text
          style={[
            styles.title,
            task.isCompleted && {
              textDecorationLine: 'line-through',
              color: '#888',
            },
          ]}
        >
          {task.title}
        </Text>
        {task.description ? (
          <Text style={styles.desc}>{task.description}</Text>
        ) : null}
        {task.deadline ? (
          <Text style={styles.meta}>
            Deadline: {new Date(task.deadline).toLocaleDateString('en-Gb')}
          </Text>
        ) : null}
        {task.createdAt ? (
          <Text style={styles.meta}>
            Created On: {new Date(task.createdAt).toLocaleDateString('en-Gb')}
          </Text>
        ) : null}
        {task.priority ? (
          <Text style={styles.meta}>
            {priorityOptions[task.priority - 1]} Priority
          </Text>
        ) : null}
      </View>
      <TouchableOpacity
        onPress={() => onToggle(task._id, !task.isCompleted)}
        style={[styles.checkbox, task.isCompleted && styles.checkboxCompleted]}
      >
        {task.isCompleted && <Text style={styles.checkmark}>✔</Text>}
      </TouchableOpacity>
      <TouchableOpacity onPress={onDelete} style={styles.deleteBtn}>
        <Text style={{ color: 'white' }}>Delete</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    padding: 12,
    borderBottomWidth: 1,
    borderColor: '#eee',
    alignItems: 'center',
  },
  title: { fontSize: 16, fontWeight: '600', color: 'white' },
  desc: { color: '#555', marginTop: 4 },
  meta: { color: '#666', marginTop: 4, fontSize: 12 },
  deleteBtn: {
    backgroundColor: '#ff3b30',
    padding: 8,
    borderRadius: 6,
    marginLeft: 8,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderWidth: 2,
    borderColor: '#555',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  checkboxCompleted: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  checkmark: {
    color: 'white',
    fontWeight: 'bold',
  },
});

export default TaskItem;
