import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { STRINGS } from '../constants/strings';

export default function ProcessingScreen({ lang }) {
  const t = STRINGS[lang];

  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color="#ffffff" />
      <Text style={styles.text}>{t.analyzing}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#000',
  },
  text: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '600',
    marginTop: 20,
    letterSpacing: 2,
  },
});
