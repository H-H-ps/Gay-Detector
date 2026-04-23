import { View, Text, Image, TouchableOpacity, Linking, Modal, StyleSheet, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';
import { STRINGS } from '../constants/strings';

const hh = require('../../assets/hh.jpg');

export default function AboutModal({ visible, lang, onClose }) {
  const [fontsLoaded] = useFonts({
    arab: require('../../assets/fonts/Cairo-Bold.ttf'),
  });

  if (!fontsLoaded) return null;

  const t = STRINGS[lang];

  const openLink = (url) => {
    Linking.openURL(url).catch(() => alert(t.fbError));
  };

  return (
    <Modal visible={visible} animationType="slide" transparent onRequestClose={onClose}>
      <View style={styles.overlay}>
        <View style={styles.box}>
          <TouchableOpacity style={styles.closeBtn} onPress={onClose}>
            <Ionicons name="close" size={28} color="#374151" />
          </TouchableOpacity>

          <ScrollView showsVerticalScrollIndicator={false}>
            <View style={styles.header}>
              <Image source={hh} style={styles.image} resizeMode="contain" />
            </View>

            <Text style={[styles.developer, { fontFamily: 'arab' }]}>{t.developer}</Text>

            <Text style={[styles.contactText, { fontFamily: 'arab' }]}>
              {t.contactText}{' '}
              <Ionicons name="logo-facebook" size={18} color="blue" />
            </Text>

            <View style={styles.links}>
              {[
                { label: t.officialPage, url: 'https://www.facebook.com/share/18wHhTEVHB/' },
                { label: t.hassan,       url: 'https://www.facebook.com/HBH690' },
                { label: t.hazem,        url: 'https://www.facebook.com/profile.php?id=100013074136300' },
              ].map(({ label, url }) => (
                <TouchableOpacity key={url} style={styles.linkBtn} onPress={() => openLink(url)}>
                  <Text style={[styles.linkText, { fontFamily: 'arab' }]}>{label}</Text>
                </TouchableOpacity>
              ))}
            </View>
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
    padding: 20,
    borderRadius: 16,
    maxWidth: 400,
    maxHeight: '85%',
  },
  closeBtn: {
    alignSelf: 'flex-end',
    marginBottom: 4,
  },
  header: {
    alignItems: 'center',
    marginTop: 8,
  },
  image: {
    width: 208,
    height: 208,
  },
  developer: {
    fontSize: 20,
    color: '#EA580C',
    textAlign: 'center',
    marginBottom: 16,
  },
  contactText: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 26,
    textAlign: 'center',
    marginBottom: 16,
  },
  links: {
    gap: 12,
    marginBottom: 8,
  },
  linkBtn: {
    backgroundColor: '#DBEAFE',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  linkText: {
    fontSize: 18,
    color: '#2563EB',
    textAlign: 'center',
  },
});
