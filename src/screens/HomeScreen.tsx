import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native';
import AuthContext from '../context/AuthContext';
import TaskItem from '../components/TaskItem';
import { Task, TaskContext } from '../context/TaskContext';
import FilterBar from '../components/FilterBar';

const HomeScreen: React.FC<any> = ({ navigation }) => {
  const { logout, user } = useContext(AuthContext);
  const { tasks, loading, fetchTasks, updateTask, deleteTask } =
    useContext(TaskContext);

  const [displayTasks, setDisplayTasks] = useState<Task[]>(tasks);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>{user?.name.split(' ')[0]} Tasks</Text>

        <TouchableOpacity style={styles.logoutBtn} onPress={logout}>
          <Text style={styles.btnText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.createBtn}
        onPress={() => navigation.navigate('CreateTask')}
      >
        <Text style={styles.btnText}>+ Create Task</Text>
      </TouchableOpacity>

      <FilterBar tasks={tasks} onFiltered={list => setDisplayTasks(list)} />

      {loading ? (
        <ActivityIndicator color="white" style={{ marginTop: 24 }} />
      ) : (
        <FlatList
          data={displayTasks}
          keyExtractor={item => item._id}
          renderItem={({ item }) => (
            <TaskItem
              task={item}
              onToggle={(id, completed) =>
                updateTask(id, { isCompleted: completed })
              }
              onDelete={() => deleteTask(item._id)}
            />
          )}
          ListEmptyComponent={
            <Text style={styles.noTaskText}>No tasks yet</Text>
          }
          refreshing={loading}
          onRefresh={fetchTasks}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: 'black' },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },

  title: { fontSize: 24, fontWeight: 'bold', color: 'white' },

  logoutBtn: {
    backgroundColor: '#d9534f',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },

  createBtn: {
    backgroundColor: '#007bff',
    paddingVertical: 10,
    borderRadius: 6,
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnText: { color: 'white', fontWeight: '600' },

  noTaskText: { color: '#ccc', marginTop: 24, textAlign: 'center' },
});

export default HomeScreen;
