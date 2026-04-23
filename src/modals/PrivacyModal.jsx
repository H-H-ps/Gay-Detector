import { View, Text, TouchableOpacity, Modal, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { STRINGS } from '../constants/strings';

export default function PrivacyModal({ visible, lang, onClose }) {
  const [fontsLoaded] = useFonts({
    arab: require('../../assets/fonts/Cairo-Bold.ttf'),
  });

  if (!fontsLoaded) return null;

  const t = STRINGS[lang];
  const isRTL = lang === 'ar';

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.box}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Ionicons name="close" size={28} color="#374151" />
          </TouchableOpacity>

          <Text style={[styles.title, { fontFamily: 'arab', textAlign: 'center' }]}>
            {t.privacyTitle}
          </Text>

          <ScrollView showsVerticalScrollIndicator={false}>
            {t.privacyPoints.map((point, i) => (
              <View key={i} style={[styles.row, isRTL && styles.rowRTL]}>
                <Text style={styles.bullet}>•</Text>
                <Text style={[styles.point, { fontFamily: 'arab', textAlign: isRTL ? 'right' : 'left' }]}>
                  {point}
                </Text>
              </View>
            ))}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  box: {
    backgroundColor: 'white',
    width: '90%',
    maxHeight: '80%',
    padding: 24,
    borderRadius: 16,
    maxWidth: 400,
  },
  closeBtn: {
    alignSelf: 'flex-end',
    marginBottom: 8,
  },
  title: {
    fontSize: 20,
    color: '#111827',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 14,
    gap: 8,
  },
  rowRTL: {
    flexDirection: 'row-reverse',
  },
  bullet: {
    fontSize: 18,
    color: '#EA580C',
    lineHeight: 24,
  },
  point: {
    flex: 1,
    fontSize: 14,
    color: '#6B7280',
    lineHeight: 24,
  },
});
