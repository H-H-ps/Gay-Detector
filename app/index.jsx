import { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Animated } from 'react-native';
import { Audio } from 'expo-av';
import { useCameraPermissions } from 'expo-camera';

import { RAINBOW, BW } from '../src/constants/strings';
import IdleScreen      from '../src/screens/IdleScreen';
import ScanningScreen  from '../src/screens/ScanningScreen';
import ProcessingScreen from '../src/screens/ProcessingScreen';
import ResultScreen    from '../src/screens/ResultScreen';
import OptionsModal    from '../src/modals/OptionsModal';
import AboutModal      from '../src/modals/AboutModal';
import PrivacyModal    from '../src/modals/PrivacyModal';

// Screen states
const SCREENS = { IDLE: 'idle', SCANNING: 'scanning', PROCESSING: 'processing', GAY: 'gay', NOT_GAY: 'notgay' };

export default function HomeScreen() {
  const [screen, setScreen]             = useState(SCREENS.IDLE);
  const [lang, setLang]                 = useState('ar');
  const [colorIdx, setColorIdx]         = useState(0);
  const [optionsVisible, setOptions]    = useState(false);
  const [aboutVisible, setAbout]        = useState(false);
  const [privacyVisible, setPrivacy]    = useState(false);
  const [permission, requestPermission] = useCameraPermissions();

  const flashIntervalRef = useRef(null);
  const soundsRef        = useRef([]);
  const isProcessingRef  = useRef(false);
  const scanLineAnim     = useRef(new Animated.Value(0)).current;

  // Flashing text
  useEffect(() => {
    const isResult = screen === SCREENS.GAY || screen === SCREENS.NOT_GAY;
    if (isResult) {
      const colors = screen === SCREENS.GAY ? RAINBOW : BW;
      setColorIdx(0);
      flashIntervalRef.current = setInterval(() => {
        setColorIdx(i => (i + 1) % colors.length);
      }, 80);
    } else {
      clearInterval(flashIntervalRef.current);
    }
    return () => clearInterval(flashIntervalRef.current);
  }, [screen]);

  // Scan line animation
  useEffect(() => {
    if (screen === SCREENS.SCANNING) {
      scanLineAnim.setValue(0);
      Animated.loop(
        Animated.timing(scanLineAnim, { toValue: 1, duration: 800, useNativeDriver: true })
      ).start();
    } else {
      scanLineAnim.setValue(0);
    }
  }, [screen]);

  const stopSounds = async () => {
    for (const sound of soundsRef.current) {
      try { await sound.stopAsync(); await sound.unloadAsync(); } catch (_) {}
    }
    soundsRef.current = [];
  };

  const handleScan = async () => {
    if (isProcessingRef.current) return;

    if (!permission?.granted) {
      await requestPermission();
      return;
    }

    isProcessingRef.current = true;
    setScreen(SCREENS.SCANNING);

    await new Promise(r => setTimeout(r, 5000));
    setScreen(SCREENS.PROCESSING);
    await new Promise(r => setTimeout(r, 800));

    const isGay = Math.random() < 0.75;

    try {
      await Audio.setAudioModeAsync({ playsInSilentModeIOS: true });

      if (isGay) {
        const { sound: s1 } = await Audio.Sound.createAsync(
          require('../assets/sounds/GaySound.mp3'), { shouldPlay: true, isLooping: true }
        );
        const { sound: s2 } = await Audio.Sound.createAsync(
          require('../assets/sounds/Siren.mp3'), { shouldPlay: true, isLooping: true }
        );
        soundsRef.current = [s1, s2];
      } else {
        const { sound: s1 } = await Audio.Sound.createAsync(
          require('../assets/sounds/NotGaySound.mp3'), { shouldPlay: true, isLooping: true }
        );
        soundsRef.current = [s1];
      }
    } catch (e) {
      console.warn('Sound error:', e);
    }

    setScreen(isGay ? SCREENS.GAY : SCREENS.NOT_GAY);
    isProcessingRef.current = false;
  };

  const handleReset = async () => {
    await stopSounds();
    isProcessingRef.current = false;
    setScreen(SCREENS.IDLE);
  };

  const colors     = screen === SCREENS.GAY ? RAINBOW : BW;
  const flashColor = colors[colorIdx % colors.length];

  return (
    <View style={styles.root}>
      {screen === SCREENS.IDLE && (
        <IdleScreen
          lang={lang}
          onScan={handleScan}
          onOptions={() => setOptions(true)}
        />
      )}

      {screen === SCREENS.SCANNING && (
        <ScanningScreen lang={lang} scanLineAnim={scanLineAnim} />
      )}

      {screen === SCREENS.PROCESSING && (
        <ProcessingScreen lang={lang} />
      )}

      {(screen === SCREENS.GAY || screen === SCREENS.NOT_GAY) && (
        <ResultScreen
          result={screen}
          lang={lang}
          flashColor={flashColor}
          onReset={handleReset}
        />
      )}

      <OptionsModal
        visible={optionsVisible}
        lang={lang}
        onLangChange={setLang}
        onAbout={() => { setOptions(false); setAbout(true); }}
        onPrivacy={() => { setOptions(false); setPrivacy(true); }}
        onClose={() => setOptions(false)}
      />

      <AboutModal
        visible={aboutVisible}
        lang={lang}
        onClose={() => setAbout(false)}
      />

      <PrivacyModal
        visible={privacyVisible}
        lang={lang}
        onClose={() => setPrivacy(false)}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#000',
  },
});
