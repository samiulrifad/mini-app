import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  screen: { flex: 1, padding: 20, gap: 12, backgroundColor: '#f4f6f8' },
  page: { flex: 1, backgroundColor: '#f4f6f8' },
  content: { padding: 20, gap: 12 },
  card: { backgroundColor: '#fff', borderRadius: 10, padding: 16, gap: 4 },
  input: { backgroundColor: '#fff', color: '#111', borderWidth: 1, borderColor: '#c9d1d9', borderRadius: 8, padding: 12, fontSize: 16 },
  button: { backgroundColor: '#1f5fbf', borderRadius: 8, padding: 14, alignItems: 'center' },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
  title: { fontSize: 18, fontWeight: '600', color: '#111' },
  text: { fontSize: 15, color: '#444' },
  error: { fontSize: 15, color: '#b00020', textAlign: 'center' },
});
