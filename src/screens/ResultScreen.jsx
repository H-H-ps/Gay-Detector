import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Video, ResizeMode } from 'expo-av';
import { STRINGS } from '../constants/strings';

export default function ResultScreen({ result, lang, flashColor, onReset }) {
  const t = STRINGS[lang];
  const isGay = result === 'gay';

  return (
    <TouchableOpacity style={styles.container} onPress={onReset} activeOpacity={1}>
      <Video
        source={
          isGay
            ? require('../../assets/gifs/Gay.mp4')
            : require('../../assets/gifs/NotGay.mp4')
        }
        style={StyleSheet.absoluteFill}
        isLooping
        shouldPlay
        resizeMode={ResizeMode.COVER}
        isMuted
      />

      <Text style={[styles.resultText, { color: flashColor }]}>
        {isGay ? 'GAY' : 'NOT GAY'}
      </Text>

      <Text style={[styles.subText, { color: flashColor }]}>
        {isGay ? t.gaySub : t.notGaySub}
      </Text>

      <Text style={styles.tapHint}>{t.tapHint}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  resultText: {
    fontSize: 72,
    fontWeight: '900',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 3, height: 3 },
    textShadowRadius: 12,
    letterSpacing: 8,
  },
  subText: {
    fontSize: 36,
    fontWeight: '800',
    textAlign: 'center',
    textShadowColor: 'rgba(0,0,0,0.9)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 10,
    marginTop: 8,
  },
  tapHint: {
    position: 'absolute',
    bottom: 48,
    color: 'rgba(255,255,255,0.6)',
    fontSize: 14,
    letterSpacing: 1,
  },
});
