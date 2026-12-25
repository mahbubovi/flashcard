import { Pressable, Text, StyleSheet } from 'react-native';

export const C = { bg: '#F3F1FA', ink: '#2B2162', card: '#fff', accent: '#5B45E0', soft: '#6F6A8A', bad: '#C23B4E' };

export function Btn({ title, onPress, disabled, color = C.accent, style }) {
  return (
    <Pressable accessibilityRole="button" disabled={disabled} onPress={onPress}
      style={[s.btn, { backgroundColor: color, opacity: disabled ? 0.4 : 1 }, style]}>
      <Text style={{ color: '#fff', fontWeight: '700' }}>{title}</Text>
    </Pressable>
  );
}

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.bg },
  body: { padding: 20, gap: 14, width: '100%', maxWidth: 520, alignSelf: 'center' },
  h1: { fontSize: 28, fontWeight: '800', color: C.ink },
  card: { backgroundColor: C.card, borderRadius: 18, minHeight: 240, padding: 24, gap: 16, justifyContent: 'center' },
  text: { fontSize: 24, color: C.ink, textAlign: 'center' },
  answer: { fontSize: 20, color: C.accent, textAlign: 'center' },
  soft: { color: C.soft, textAlign: 'center' },
  row: { flexDirection: 'row', gap: 10 },
  flex: { flex: 1 },
  btn: { padding: 14, borderRadius: 10, alignItems: 'center' },
  input: { backgroundColor: C.card, borderRadius: 10, padding: 14, minHeight: 90, color: C.ink, textAlignVertical: 'top' },
});
