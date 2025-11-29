import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    SafeAreaView,
    StatusBar,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';

export default function AIChatScreen() {
  const router = useRouter();
  const [message, setMessage] = useState('');

  const handleSend = () => {
    if (message.trim()) {
      // Handle send message logic here
      console.log('Sending message:', message);
      setMessage('');
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 0}>
        <StatusBar barStyle="dark-content" backgroundColor="#F8F9F8" />
        
        {/* Header Bar */}
        <View style={styles.header}>
          <TouchableOpacity 
            onPress={() => router.back()} 
            style={styles.backButton}>
            <Ionicons name="arrow-back" size={24} color="#1E5128" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>AI Chat</Text>
          <View style={styles.headerSpacer} />
        </View>

        {/* Main Content Area */}
        <View style={styles.content}>
          {/* Welcome Message */}
          <View style={styles.welcomeContainer}>
            <Text style={styles.welcomeText}>
              Welcome to <Text style={styles.ahaiText}>AHAI</Text>
            </Text>
            <Text style={styles.subtitleText}>
              Let's optimize your plant's growth and environment..
            </Text>
          </View>
        </View>

        {/* Input Area */}
        <View style={styles.inputContainer}>
          <TextInput
            style={styles.input}
            placeholder="How do I increase the moisture?"
            placeholderTextColor="#999999"
            value={message}
            onChangeText={setMessage}
            multiline={false}
          />
          <TouchableOpacity 
            style={styles.sendButton}
            onPress={handleSend}
            activeOpacity={0.8}>
            <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F8F9F8',
  },
  container: {
    flex: 1,
    backgroundColor: '#F8F9F8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    paddingBottom: 16,
    paddingHorizontal: 20,
    backgroundColor: 'transparent',
    marginTop: Platform.OS === 'ios' ? 0 : 20,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#1E5128',
    fontFamily: 'sans-serif',
    textAlign: 'center',
    position: 'absolute',
    left: 0,
    right: 0,
    zIndex: -1,
  },
  headerSpacer: {
    width: 40,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 32,
    paddingBottom: 100,
  },
  welcomeContainer: {
    alignItems: 'center',
    gap: 12,
    width: '100%',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1E5128',
    fontFamily: 'sans-serif',
    textAlign: 'center',
    lineHeight: 36,
  },
  ahaiText: {
    color: '#1E5128',
    fontWeight: '700',
  },
  subtitleText: {
    fontSize: 15,
    color: '#666666',
    fontFamily: 'sans-serif',
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingBottom: 30,
    paddingTop: 20,
    backgroundColor: 'transparent',
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    paddingHorizontal: 20,
    paddingVertical: 14,
    fontSize: 16,
    color: '#333333',
    fontFamily: 'sans-serif',
    minHeight: 52,
    maxHeight: 52,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sendButton: {
    width: 52,
    height: 52,
    borderRadius: 12,
    backgroundColor: '#1E5128',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
});

