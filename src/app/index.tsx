
import { askAI, loadAI } from '@/services/local-ai';
import { useState } from 'react';
import {
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('YEREL YAPAY ZEKÂ HAZIR DEĞİL');
  const [progress, setProgress] = useState(0);
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Merhaba! Ben OnurAI. Modeli yükleyerek sohbete başlayabiliriz.',
    },
  ]);

  const initializeAI = async () => {
    try {
      setLoading(true);
      setStatus('MODEL YÜKLENİYOR');

      await loadAI((value, text) => {
        setProgress(Math.round(value * 100));
        setStatus(text);
      });

      setStatus('YAPAY ZEKÂ HAZIR');
    } catch (error) {
      console.error(error);
      setStatus('MODEL YÜKLENEMEDİ');
      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: 'Model yüklenemedi. WebGPU desteğini ve internet bağlantısını kontrol et.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const sendMessage = async () => {
    const question = message.trim();
    if (!question || loading) return;

    setMessages((previous) => [
      ...previous,
      { role: 'user', text: question },
    ]);
    setMessage('');

    try {
      setLoading(true);

      const answer = await askAI(question);

      setMessages((previous) => [
        ...previous,
        { role: 'assistant', text: answer },
      ]);
    } catch (error) {
      console.error(error);
      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: 'Yanıt oluşturulamadı. Önce modeli yüklediğinden emin ol.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <Text style={styles.logo}>ONUR AI</Text>
          <Text style={styles.status}>{status}</Text>
          {progress > 0 && progress < 100 && (
            <Text style={styles.progress}>Model yükleniyor: %{progress}</Text>
          )}
          <TouchableOpacity
            style={styles.loadButton}
            onPress={initializeAI}
            disabled={loading}
          >
            <Text style={styles.buttonText}>Yapay zekâyı başlat</Text>
          </TouchableOpacity>
        </View>

        <ScrollView
          style={styles.chat}
          contentContainerStyle={{ paddingBottom: 20 }}
        >
          {messages.map((item, index) => (
            <View
              key={index}
              style={[
                styles.message,
                item.role === 'user'
                  ? styles.userMessage
                  : styles.aiMessage,
              ]}
            >
              <Text style={styles.role}>
                {item.role === 'user' ? 'SEN' : 'ONUR AI'}
              </Text>
              <Text style={styles.messageText}>{item.text}</Text>
            </View>
          ))}
          {loading && <ActivityIndicator color="#65D6A0" />}
        </ScrollView>

        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Bir mesaj yaz..."
            placeholderTextColor="#8992A5"
            value={message}
            onChangeText={setMessage}
            multiline
          />
          <TouchableOpacity
            style={styles.button}
            onPress={sendMessage}
            disabled={loading}
          >
            <Text style={styles.buttonText}>➤</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.footer}>YOUR PERSONAL AI ASSISTANT</Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#101522' },
  header: {
    padding: 22,
    borderBottomWidth: 1,
    borderBottomColor: '#303D55',
  },
  logo: {
    color: '#FFFFFF',
    fontSize: 25,
    fontWeight: 'bold',
    letterSpacing: 3,
  },
  status: { color: '#65D6A0', fontSize: 10, marginTop: 7 },
  progress: { color: '#FFFFFF', fontSize: 12, marginTop: 8 },
  loadButton: {
    backgroundColor: '#345A9C',
    padding: 10,
    borderRadius: 10,
    alignSelf: 'flex-start',
    marginTop: 12,
  },
  chat: { flex: 1, padding: 16 },
  message: {
    padding: 15,
    borderRadius: 16,
    marginBottom: 14,
    maxWidth: '90%',
  },
  userMessage: { backgroundColor: '#345A9C', alignSelf: 'flex-end' },
  aiMessage: { backgroundColor: '#202C41', alignSelf: 'flex-start' },
  role: {
    color: '#A9C4FF',
    fontSize: 10,
    fontWeight: 'bold',
    marginBottom: 7,
  },
  messageText: { color: '#FFFFFF', fontSize: 15, lineHeight: 23 },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    margin: 12,
    paddingHorizontal: 10,
    backgroundColor: '#202C41',
    borderRadius: 16,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    minHeight: 52,
    maxHeight: 110,
    paddingVertical: 12,
  },
  button: {
    backgroundColor: '#527FE0',
    width: 42,
    height: 42,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: { color: '#FFFFFF', fontSize: 18 },
  footer: {
    color: '#59657B',
    textAlign: 'center',
    fontSize: 9,
    letterSpacing: 2,
    marginBottom: 8,
  },
});
