import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
} from 'react-native';
import { Task } from '../context/TaskContext';

interface Props {
  tasks: Task[];
  onFiltered: (filtered: Task[]) => void;
}

const FilterBar: React.FC<Props> = ({ tasks, onFiltered }) => {
  const [filterStatus, setFilterStatus] = useState<
    'all' | 'pending' | 'completed'
  >('all');
  const [sortMode, setSortMode] = useState<'default' | 'priority' | 'deadline'>(
    'default',
  );
  const [filterCategory, setFilterCategory] = useState<string | null>(null);

  const categories = Array.from(
    new Set([
      ...tasks.map(t => t.category).filter(Boolean),
      ...tasks.flatMap(t => t.categories || []),
    ]),
  ) as string[];

  useEffect(() => {
    let result = [...tasks];

    if (filterStatus === 'completed')
      result = result.filter(t => t.isCompleted);
    else if (filterStatus === 'pending')
      result = result.filter(t => !t.isCompleted);

    if (filterCategory) {
      result = result.filter(
        t =>
          t.category === filterCategory ||
          (t.categories || []).includes(filterCategory),
      );
    }

    if (sortMode === 'priority') {
      result.sort((a, b) => (b.priority || 0) - (a.priority || 0));
    } else if (sortMode === 'deadline') {
      result.sort((a, b) => {
        if (!a.deadline) return 1;
        if (!b.deadline) return -1;
        return new Date(a.deadline).getTime() - new Date(b.deadline).getTime();
      });
    } else {
      result.sort((a, b) => {
        if (a.isCompleted !== b.isCompleted) return a.isCompleted ? 1 : -1;
        if ((b.priority || 0) !== (a.priority || 0))
          return (b.priority || 0) - (a.priority || 0);
        if (a.deadline && b.deadline)
          return (
            new Date(a.deadline).getTime() - new Date(b.deadline).getTime()
          );
        return 0;
      });
    }

    onFiltered(result);
  }, [filterStatus, sortMode, filterCategory, tasks]);

  return (
    <View>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ marginBottom: 10 }}
      >
        {['all', 'pending', 'completed'].map(status => (
          <TouchableOpacity
            key={status}
            style={[styles.chip, filterStatus === status && styles.activeChip]}
            onPress={() =>
              setFilterStatus(filterStatus === status ? 'all' : (status as any))
            }
          >
            <Text style={styles.text}>
              {status[0].toUpperCase() + status.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}

        {['priority', 'deadline'].map(mode => (
          <TouchableOpacity
            key={mode}
            style={[styles.chip, sortMode === mode && styles.activeChip]}
            onPress={() =>
              setSortMode(sortMode === mode ? 'default' : (mode as any))
            }
          >
            <Text style={styles.text}>
              {mode[0].toUpperCase() + mode.slice(1)}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Category filter */}
      {categories.length > 0 && (
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 5 }}
        >
          {categories.map(cat => (
            <TouchableOpacity
              key={cat}
              onPress={() =>
                setFilterCategory(prev => (prev === cat ? null : cat))
              }
              style={[styles.chip, filterCategory === cat && styles.activeChip]}
            >
              <Text style={styles.text}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    backgroundColor: '#222',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 18,
    marginRight: 6,
  },
  activeChip: {
    backgroundColor: '#007bff',
  },
  text: { color: 'white', fontSize: 13, fontWeight: '600' },
});

export default FilterBar;
