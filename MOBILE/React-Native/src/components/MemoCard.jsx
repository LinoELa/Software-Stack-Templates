import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {palette} from '../utils/theme';

export function MemoCard({memo, onCycle, onRemove}) {
  const token = palette.status[memo.status];

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.copy}>
          <Text style={styles.title}>{memo.title}</Text>
          <Text style={styles.summary}>{memo.summary}</Text>
        </View>
        <View style={[styles.badge, {backgroundColor: token.bg}]}>
          <Text style={[styles.badgeText, {color: token.text}]}>{token.label}</Text>
        </View>
      </View>

      <Text style={styles.meta}>
        {memo.owner} {'\u00b7'} {memo.lane}
      </Text>
      <Text style={styles.updatedAt}>{memo.updatedAt}</Text>

      <View style={styles.actions}>
        <Pressable onPress={onRemove}>
          <Text style={styles.removeText}>Remove</Text>
        </Pressable>
        <Pressable onPress={onCycle} style={styles.cycleButton}>
          <Text style={styles.cycleText}>Cycle status</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: palette.panel,
    borderColor: palette.stroke,
    borderRadius: 24,
    borderWidth: 1,
    gap: 12,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    gap: 12,
  },
  copy: {
    flex: 1,
    gap: 8,
  },
  title: {
    color: palette.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  summary: {
    color: palette.mutedInk,
    fontSize: 14,
    lineHeight: 20,
  },
  badge: {
    alignSelf: 'flex-start',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '700',
  },
  meta: {
    color: palette.mutedInk,
    fontSize: 13,
    fontWeight: '600',
  },
  updatedAt: {
    color: palette.mutedInk,
    fontSize: 13,
  },
  actions: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  removeText: {
    color: palette.danger,
    fontWeight: '600',
  },
  cycleButton: {
    borderColor: palette.stroke,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  cycleText: {
    color: palette.ink,
    fontWeight: '700',
  },
});
