import { View, Text, StyleSheet, Animated } from 'react-native';
import { CameraView } from 'expo-camera';
import { STRINGS } from '../constants/strings';

export default function ScanningScreen({ lang, scanLineAnim }) {
  const t = STRINGS[lang];

  const scanLineY = scanLineAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 420],
  });

  return (
    <View style={styles.container}>
      <CameraView style={StyleSheet.absoluteFill} facing="back" />

      <View style={styles.overlay}>
        <View style={styles.bracketTL} />
        <View style={styles.bracketTR} />
        <View style={styles.bracketBL} />
        <View style={styles.bracketBR} />
        <Animated.View style={[styles.scanLine, { transform: [{ translateY: scanLineY }] }]} />
      </View>

      <Text style={styles.label}>{t.scanning}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    alignItems: 'center',
    justifyContent: 'center',
  },
  overlay: {
    position: 'absolute',
    top: '15%',
    left: '10%',
    right: '10%',
    height: 420,
    overflow: 'hidden',
  },
  bracketTL: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: 40,
    height: 40,
    borderTopWidth: 4,
    borderLeftWidth: 4,
    borderColor: '#0f0',
  },
  bracketTR: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: 40,
    height: 40,
    borderTopWidth: 4,
    borderRightWidth: 4,
    borderColor: '#0f0',
  },
  bracketBL: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    width: 40,
    height: 40,
    borderBottomWidth: 4,
    borderLeftWidth: 4,
    borderColor: '#0f0',
  },
  bracketBR: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 40,
    height: 40,
    borderBottomWidth: 4,
    borderRightWidth: 4,
    borderColor: '#0f0',
  },
  scanLine: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 3,
    backgroundColor: '#0f0',
    shadowColor: '#0f0',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 8,
    elevation: 5,
  },
  label: {
    position: 'absolute',
    bottom: '10%',
    color: '#0f0',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 4,
  },
});
