import { View, Text, Pressable, StyleSheet } from 'react-native';
import { STRINGS } from '../constants/strings';

export default function IdleScreen({ lang, onScan, onOptions }) {
  const t = STRINGS[lang];

  return (
    <View style={styles.container}>
      <Pressable style={styles.optionsBtn} onPress={onOptions}>
        <Text style={styles.optionsBtnText}>⚙ {t.options}</Text>
      </Pressable>

      <Text style={styles.title}>{t.title}</Text>
      <Text style={styles.subtitle}>{t.subtitle}</Text>

      <Pressable
        style={({ pressed }) => [styles.scanButton, pressed && styles.scanButtonPressed]}
        onPress={onScan}
      >
        <Text style={styles.scanButtonText}>{t.scanBtn}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111',
    gap: 20,
    paddingHorizontal: 32,
  },
  optionsBtn: {
    position: 'absolute',
    top: 52,
    right: 20,
    backgroundColor: '#222',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  optionsBtnText: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
  },
  title: {
    color: '#fff',
    fontSize: 48,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: 6,
    lineHeight: 60,
  },
  subtitle: {
    color: '#888',
    fontSize: 16,
    textAlign: 'center',
    lineHeight: 24,
  },
  scanButton: {
    marginTop: 8,
    backgroundColor: '#e00',
    paddingHorizontal: 64,
    paddingVertical: 20,
    borderRadius: 50,
  },
  scanButtonPressed: {
    backgroundColor: '#a00',
    transform: [{ scale: 0.96 }],
  },
  scanButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 4,
  },
});
