import React from 'react';
import {Pressable, StyleSheet, Text, TextInput, View} from 'react-native';
import {palette} from '../utils/theme';

const statuses = ['draft', 'working', 'ready', 'archived'];

export function MemoComposer({draft, onChange, onSubmit}) {
  const isValid =
    draft.title.trim() &&
    draft.owner.trim() &&
    draft.lane.trim() &&
    draft.summary.trim();

  return (
    <View style={styles.panel}>
      <Text style={styles.heading}>Create memo</Text>

      <TextInput
        placeholder="Memo title"
        placeholderTextColor={palette.mutedInk}
        style={styles.input}
        value={draft.title}
        onChangeText={value => onChange('title', value)}
      />

      <View style={styles.row}>
        <TextInput
          placeholder="Owner"
          placeholderTextColor={palette.mutedInk}
          style={[styles.input, styles.half]}
          value={draft.owner}
          onChangeText={value => onChange('owner', value)}
        />
        <TextInput
          placeholder="Lane"
          placeholderTextColor={palette.mutedInk}
          style={[styles.input, styles.half]}
          value={draft.lane}
          onChangeText={value => onChange('lane', value)}
        />
      </View>

      <TextInput
        placeholder="Summary"
        placeholderTextColor={palette.mutedInk}
        multiline
        numberOfLines={4}
        style={[styles.input, styles.summary]}
        textAlignVertical="top"
        value={draft.summary}
        onChangeText={value => onChange('summary', value)}
      />

      <View style={styles.statusRow}>
        {statuses.map(status => {
          const token = palette.status[status];
          const active = draft.status === status;

          return (
            <Pressable
              key={status}
              onPress={() => onChange('status', status)}
              style={[
                styles.pill,
                {backgroundColor: active ? token.bg : palette.white},
                active && {borderColor: token.text},
              ]}>
              <Text style={[styles.pillText, {color: token.text}]}>
                {token.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onSubmit}
          disabled={!isValid}
          style={[styles.submitButton, !isValid && styles.submitButtonDisabled]}>
          <Text style={styles.submitText}>Add memo</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: palette.panel,
    borderColor: palette.stroke,
    borderRadius: 24,
    borderWidth: 1,
    gap: 12,
    padding: 16,
  },
  heading: {
    color: palette.ink,
    fontSize: 18,
    fontWeight: '700',
  },
  input: {
    backgroundColor: palette.white,
    borderColor: palette.stroke,
    borderRadius: 16,
    borderWidth: 1,
    color: palette.ink,
    paddingHorizontal: 14,
    paddingVertical: 12,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  half: {
    flex: 1,
  },
  summary: {
    minHeight: 100,
  },
  statusRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pill: {
    borderColor: palette.stroke,
    borderRadius: 999,
    borderWidth: 1,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  pillText: {
    fontSize: 13,
    fontWeight: '600',
  },
  actions: {
    alignItems: 'flex-end',
  },
  submitButton: {
    backgroundColor: palette.primary,
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  submitButtonDisabled: {
    opacity: 0.45,
  },
  submitText: {
    color: palette.white,
    fontWeight: '700',
  },
});
