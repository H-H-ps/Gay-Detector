import { View, Text, Modal, Pressable, Switch, StyleSheet } from 'react-native';
import { STRINGS } from '../constants/strings';

export default function OptionsModal({ visible, lang, onLangChange, onAbout, onPrivacy, onClose }) {
  const t = STRINGS[lang];

  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <Pressable style={styles.backdrop} onPress={onClose}>
        <Pressable style={styles.box} onPress={() => {}}>
          <Text style={styles.title}>{t.options}</Text>

          {/* Language toggle */}
          <View style={styles.row}>
            <Text style={styles.label}>{t.language}</Text>
            <View style={styles.langToggle}>
              <Text style={[styles.langOption, lang === 'ar' && styles.langActive]}>
                {STRINGS.ar.arabic}
              </Text>
              <Switch
                value={lang === 'en'}
                onValueChange={v => onLangChange(v ? 'en' : 'ar')}
                trackColor={{ false: '#555', true: '#e00' }}
                thumbColor="#fff"
              />
              <Text style={[styles.langOption, lang === 'en' && styles.langActive]}>
                {STRINGS.en.english}
              </Text>
            </View>
          </View>

          {/* About */}
          <Pressable style={styles.aboutBtn} onPress={onAbout}>
            <Text style={styles.aboutBtnText}>ℹ {t.about}</Text>
          </Pressable>

          {/* Privacy Policy */}
          <Pressable style={styles.privacyBtn} onPress={onPrivacy}>
            <Text style={styles.privacyBtnText}>🔒 {t.privacy}</Text>
          </Pressable>

          {/* Done */}
          <Pressable style={styles.doneBtn} onPress={onClose}>
            <Text style={styles.doneBtnText}>{t.done}</Text>
          </Pressable>
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.7)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  box: {
    backgroundColor: '#1a1a1a',
    borderRadius: 16,
    padding: 28,
    width: '80%',
    gap: 16,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: '800',
    textAlign: 'center',
    letterSpacing: 2,
  },
  row: {
    gap: 10,
  },
  label: {
    color: '#aaa',
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1,
  },
  langToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  langOption: {
    color: '#555',
    fontSize: 15,
    fontWeight: '600',
  },
  langActive: {
    color: '#fff',
  },
  aboutBtn: {
    backgroundColor: '#1e3a5f',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  aboutBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
  },
  privacyBtn: {
    backgroundColor: '#14532d',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
  },
  privacyBtnText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 1,
  },
  doneBtn: {
    backgroundColor: '#e00',
    paddingVertical: 12,
    borderRadius: 30,
    alignItems: 'center',
    marginTop: 4,
  },
  doneBtnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: 2,
  },
});
