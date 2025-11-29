import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  TouchableOpacity,
  ScrollView,
  Switch,
  StatusBar,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  const [solarPanelEnabled, setSolarPanelEnabled] = useState(true);
  const [deviceEnabled, setDeviceEnabled] = useState(true);

  const getSensorIcon = (sensorName: string) => {
    switch (sensorName) {
      case 'Moisture':
        return 'water';
      case 'Temperature':
        return 'thermometer';
      case 'Nutrients':
        return 'leaf';
      case 'Light':
        return 'sunny';
      default:
        return 'water';
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAF8" />
      <ScrollView 
        style={styles.scrollView} 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.helloText}>
              Hello,<Text style={styles.boldName}> Carlos!</Text>
            </Text>
          </View>
          <View style={styles.rightHeader}>
            <TouchableOpacity>
              <Ionicons name="notifications-outline" size={22} color="#000" />
            </TouchableOpacity>
            <View style={styles.profileImageContainer}>
              <Ionicons name="person" size={20} color="#1E4D2B" />
            </View>
          </View>
        </View>

        {/* Weather Card */}
        <View style={styles.weatherCard}>
          <View>
            <Text style={styles.dateText}>Sunday, 01 Dec 2024</Text>
            <Text style={styles.tempText}>33 C</Text>
            <Text style={styles.humidityText}>Average Humidity 76%</Text>
          </View>
          <Ionicons name="partly-sunny" size={42} color="#fff" />
        </View>

        {/* Connected Devices */}
        <View style={styles.deviceCountBox}>
          <Text style={styles.deviceCountText}>Connected Devices</Text>
          <Text style={styles.deviceNumber}>5</Text>
        </View>

        {/* Sensors */}
        <View style={styles.sensorRow}>
          {['Moisture', 'Temperature', 'Nutrients', 'Light'].map((item) => (
            <View style={styles.sensorBox} key={item}>
              <View style={styles.sensorIconContainer}>
                <Ionicons 
                  name={getSensorIcon(item) as any} 
                  size={22} 
                  color="#fff" 
                />
              </View>
              <Text style={styles.sensorLabel}>{item}</Text>
              <Text style={styles.sensorValue}>33 C</Text>
            </View>
          ))}
        </View>

        {/* Device Access */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Device Access</Text>
            <TouchableOpacity onPress={() => router.push('/connect')}>
              <Text style={styles.changeText}>Change Device &gt;</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.deviceRow}>
            <View style={styles.deviceCard}>
              <Ionicons name="sunny" size={28} color="#2b2b2b" />
              <Text style={styles.deviceTitle}>Solar Panel</Text>
              <Text style={styles.deviceSubtitle}>Charging system</Text>
              <Switch 
                value={solarPanelEnabled} 
                onValueChange={setSolarPanelEnabled}
                trackColor={{ false: '#E0E0E0', true: '#2B6C3E' }}
                thumbColor="#FFFFFF"
              />
            </View>
            <View style={styles.deviceCard}>
              <Ionicons name="power" size={28} color="#2b2b2b" />
              <Text style={styles.deviceTitle}>Device</Text>
              <Text style={styles.deviceSubtitle}>Power the whole system</Text>
              <Switch 
                value={deviceEnabled} 
                onValueChange={setDeviceEnabled}
                trackColor={{ false: '#E0E0E0', true: '#2B6C3E' }}
                thumbColor="#FFFFFF"
              />
            </View>
          </View>
        </View>

        {/* Energy Section */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Energy</Text>
            <TouchableOpacity onPress={() => router.push('/energy-details')}>
              <Text style={styles.changeText}>All Details &gt;</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.energyRow}>
            <View style={styles.energyCard}>
              <View style={styles.energyHeader}>
                <Text style={styles.energyValue}>36.2 Kwh</Text>
                <Ionicons name="flash" size={18} color="#2B6C3E" />
              </View>
              <Text style={styles.energyLabel}>Energy gain</Text>
              <View style={styles.greenLine}></View>
            </View>
            <View style={styles.energyCard}>
              <View style={styles.energyHeader}>
                <Text style={styles.energyValue}>36.2 Kwh</Text>
                <Ionicons name="flash" size={18} color="#2B6C3E" />
              </View>
              <Text style={styles.energyLabel}>Energy gain</Text>
              <View style={styles.redLine}></View>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="home" size={24} color="#2B6C3E" />
          <Text style={[styles.navText, styles.navTextActive]}>Home</Text>
          <View style={styles.navUnderline} />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/overview')}>
          <Ionicons name="analytics-outline" size={24} color="#666666" />
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={32} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/insights')}>
          <Ionicons name="stats-chart-outline" size={24} color="#666666" />
          <Text style={styles.navText}>Insights</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/settings')}>
          <Ionicons name="settings-outline" size={24} color="#666666" />
          <Text style={styles.navText}>Settings</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF8',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 120,
    flexGrow: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  helloText: {
    fontSize: 22,
    fontWeight: '400',
    color: '#000',
  },
  boldName: {
    fontWeight: '700',
  },
  rightHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  profileImageContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#CDE4C5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  weatherCard: {
    backgroundColor: '#1E4D2B',
    borderRadius: 16,
    padding: 20,
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dateText: {
    color: '#fff',
    fontSize: 14,
  },
  tempText: {
    color: '#fff',
    fontSize: 28,
    fontWeight: '700',
    marginTop: 6,
  },
  humidityText: {
    color: '#fff',
    fontSize: 14,
    marginTop: 4,
  },
  deviceCountBox: {
    backgroundColor: '#CDE4C5',
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  deviceCountText: {
    fontWeight: '500',
    fontSize: 15,
    color: '#000',
  },
  deviceNumber: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000',
  },
  sensorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    gap: 12,
  },
  sensorBox: {
    backgroundColor: '#1E4D2B',
    borderRadius: 10,
    flex: 1,
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
  },
  sensorIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 6,
  },
  sensorLabel: {
    color: '#fff',
    fontSize: 12,
    marginTop: 6,
  },
  sensorValue: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
    marginTop: 4,
  },
  section: {
    marginTop: 24,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
    alignItems: 'center',
  },
  sectionTitle: {
    fontWeight: '700',
    fontSize: 16,
    color: '#000',
  },
  changeText: {
    color: '#2B6C3E',
    fontWeight: '500',
    fontSize: 14,
  },
  deviceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  deviceCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    flex: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  deviceTitle: {
    fontWeight: '600',
    marginTop: 8,
    fontSize: 16,
    color: '#000',
  },
  deviceSubtitle: {
    color: '#555',
    fontSize: 12,
    marginTop: 4,
    marginBottom: 10,
  },
  energyRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  energyCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 15,
    flex: 1,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  energyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  energyValue: {
    fontWeight: '700',
    fontSize: 16,
    color: '#000',
  },
  energyLabel: {
    color: '#555',
    fontSize: 13,
    marginVertical: 8,
  },
  greenLine: {
    height: 3,
    backgroundColor: '#2B6C3E',
    borderRadius: 2,
    marginTop: 4,
  },
  redLine: {
    height: 3,
    backgroundColor: '#FF4444',
    borderRadius: 2,
    marginTop: 4,
  },
  bottomNav: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingVertical: 12,
    paddingBottom: 24,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: -2 },
    elevation: 5,
  },
  navItem: {
    alignItems: 'center',
    gap: 4,
    flex: 1,
    position: 'relative',
  },
  navText: {
    fontSize: 10,
    color: '#666666',
  },
  navTextActive: {
    color: '#2B6C3E',
    fontWeight: '600',
  },
  navUnderline: {
    position: 'absolute',
    bottom: -2,
    left: '50%',
    marginLeft: -15,
    width: 30,
    height: 2,
    backgroundColor: '#2B6C3E',
    borderRadius: 1,
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1E4D2B',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 5,
  },
});

