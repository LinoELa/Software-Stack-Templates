import React, {useState} from 'react';
import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import {MemoCard} from './MemoCard';
import {MemoComposer} from './MemoComposer';
import {createMemo, filterMemos, initialMemos, nextStatus} from '../utils/storage';
import {palette} from '../utils/theme';

const initialDraft = {
  title: '',
  owner: '',
  lane: '',
  summary: '',
  status: 'draft',
};

const filters = ['all', 'draft', 'working', 'ready', 'archived'];

export function MemoBoard() {
  const [memos, setMemos] = useState(initialMemos);
  const [query, setQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [draft, setDraft] = useState(initialDraft);

  const visibleMemos = filterMemos({memos, query, statusFilter});

  const handleDraftChange = (field, value) => {
    setDraft(current => ({...current, [field]: value}));
  };

  const handleAddMemo = () => {
    setMemos(current => [createMemo(draft), ...current]);
    setDraft(initialDraft);
  };

  const handleCycleMemo = id => {
    setMemos(current =>
      current.map(memo =>
        memo.id === id
          ? {
              ...memo,
              status: nextStatus(memo.status),
              updatedAt: 'Updated just now',
            }
          : memo,
      ),
    );
  };

  const handleRemoveMemo = id => {
    setMemos(current => current.filter(memo => memo.id !== id));
  };

  return (
    <FlatList
      contentContainerStyle={styles.content}
      data={visibleMemos}
      keyExtractor={item => item.id}
      ListHeaderComponent={
        <View style={styles.headerStack}>
          <View style={styles.hero}>
            <Text style={styles.title}>Signal Deck</Text>
            <Text style={styles.subtitle}>
              React Native starter with a memo board, calm colors and a clean
              modular structure.
            </Text>
          </View>

          <MemoComposer
            draft={draft}
            onChange={handleDraftChange}
            onSubmit={handleAddMemo}
          />

          <TextInput
            placeholder="Search memos"
            placeholderTextColor={palette.mutedInk}
            style={styles.searchInput}
            value={query}
            onChangeText={setQuery}
          />

          <View style={styles.filterRow}>
            {filters.map(filter => {
              const active = filter === statusFilter;
              const label =
                filter === 'all'
                  ? 'All'
                  : palette.status[filter].label;

              return (
                <Pressable
                  key={filter}
                  onPress={() => setStatusFilter(filter)}
                  style={[styles.filterPill, active && styles.filterPillActive]}>
                  <Text
                    style={[
                      styles.filterText,
                      active && styles.filterTextActive,
                    ]}>
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <Text style={styles.count}>Visible memos: {visibleMemos.length}</Text>
        </View>
      }
      ItemSeparatorComponent={() => <View style={{height: 12}} />}
      ListEmptyComponent={
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No memos match the current filters.</Text>
        </View>
      }
      renderItem={({item}) => (
        <MemoCard
          memo={item}
          onCycle={() => handleCycleMemo(item.id)}
          onRemove={() => handleRemoveMemo(item.id)}
        />
      )}
      showsVerticalScrollIndicator={false}
      style={styles.list}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    flex: 1,
  },
  content: {
    gap: 12,
    padding: 20,
  },
  headerStack: {
    gap: 16,
    marginBottom: 16,
  },
  hero: {
    gap: 8,
  },
  title: {
    color: palette.ink,
    fontSize: 32,
    fontWeight: '800',
  },
  subtitle: {
    color: palette.mutedInk,
    fontSize: 15,
    lineHeight: 22,
  },
  searchInput: {
    backgroundColor: palette.white,
    borderColor: palette.stroke,
    borderRadius: 18,
    borderWidth: 1,
    color: palette.ink,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  filterRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  filterPill: {
    backgroundColor: palette.white,
    borderColor: palette.stroke,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  filterPillActive: {
    backgroundColor: palette.ink,
    borderColor: palette.ink,
  },
  filterText: {
    color: palette.ink,
    fontSize: 13,
    fontWeight: '600',
  },
  filterTextActive: {
    color: palette.white,
  },
  count: {
    color: palette.mutedInk,
    fontSize: 13,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    color: palette.mutedInk,
  },
});
