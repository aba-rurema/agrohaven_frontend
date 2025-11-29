import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function QRScanScreen() {
  const router = useRouter();

  // Simulate QR scan success - in real app, this would be triggered by actual QR scanner
  const handleScanSuccess = () => {
    router.push('/qr-success');
  };

  // Auto-simulate scan after 3 seconds for demo purposes
  React.useEffect(() => {
    const timer = setTimeout(() => {
      handleScanSuccess();
    }, 3000);
    return () => clearTimeout(timer);
  }, [router]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Scan QR Code</Text>
        <TouchableOpacity style={styles.refreshButton}>
          <Ionicons name="refresh-outline" size={24} color="#333333" />
        </TouchableOpacity>
      </View>

      {/* Instruction Text */}
      <Text style={styles.instructionText}>
        Point the camera steadily towards the screen, scanning will start automatically.
      </Text>

      {/* QR Code Display Area */}
      <View style={styles.qrContainer}>
        <View style={styles.qrCodePlaceholder}>
          <Image
            source={require('@/assets/images/Custom QR code.jpg')}
            style={styles.qrCodeImage}
            contentFit="contain"
          />
          {/* Hand pointer icon overlay */}
          <View style={styles.handIcon}>
            <Ionicons name="hand-left-outline" size={24} color="#333333" />
          </View>
        </View>
      </View>

      {/* Footer Text */}
      <Text style={styles.footerText}>Unable to scan? Re-enter details</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingTop: 60,
    paddingBottom: 20,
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
    color: '#333333',
    fontFamily: 'sans-serif',
  },
  refreshButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-end',
  },
  instructionText: {
    fontSize: 14,
    color: '#333333',
    textAlign: 'center',
    paddingHorizontal: 24,
    marginBottom: 30,
    fontFamily: 'sans-serif',
  },
  qrContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  qrCodePlaceholder: {
    width: 280,
    height: 280,
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  qrCodeImage: {
    width: '100%',
    height: '100%',
    borderRadius: 8,
  },
  handIcon: {
    position: 'absolute',
    bottom: 10,
    right: 10,
  },
  footerText: {
    fontSize: 12,
    color: '#999999',
    textAlign: 'center',
    paddingBottom: 30,
    fontFamily: 'sans-serif',
  },
});

