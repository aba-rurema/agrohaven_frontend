import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Polyline } from 'react-native-svg';
import { Dimensions } from 'react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');
const GRAPH_WIDTH = SCREEN_WIDTH - 64;

export default function EnergyDetailsScreen() {
  const router = useRouter();
  const [selectedPeriod, setSelectedPeriod] = useState('Today');

  // Energy statistics data
  const energyStats = [
    { label: 'Total Energy Generated', value: '145.8 Kwh', icon: 'flash', color: '#2B6C3E' },
    { label: 'Energy Consumed', value: '98.3 Kwh', icon: 'battery-charging', color: '#FF6B35' },
    { label: 'Energy Saved', value: '47.5 Kwh', icon: 'leaf', color: '#4CAF50' },
    { label: 'Efficiency', value: '67%', icon: 'speedometer', color: '#2196F3' },
  ];

  // Daily energy data for graph
  const dailyData = [20, 25, 30, 28, 35, 40, 38, 42, 45, 40, 38, 35, 32, 30, 28, 25, 22, 20, 18, 16, 15, 14, 13, 12];
  const maxValue = Math.max(...dailyData);
  const graphHeight = 150;

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F8FAF8" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Energy Details</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        
        {/* Period Selection */}
        <View style={styles.periodSelection}>
          {['Today', 'This Week', 'This Month', 'This Year'].map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.periodButton,
                selectedPeriod === period && styles.periodButtonActive,
              ]}
              onPress={() => setSelectedPeriod(period)}>
              <Text
                style={[
                  styles.periodButtonText,
                  selectedPeriod === period && styles.periodButtonTextActive,
                ]}>
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Energy Statistics Grid */}
        <View style={styles.statsGrid}>
          {energyStats.map((stat, index) => (
            <View key={index} style={styles.statCard}>
              <View style={[styles.statIconContainer, { backgroundColor: `${stat.color}20` }]}>
                <Ionicons name={stat.icon as any} size={24} color={stat.color} />
              </View>
              <Text style={styles.statLabel}>{stat.label}</Text>
              <Text style={[styles.statValue, { color: stat.color }]}>{stat.value}</Text>
            </View>
          ))}
        </View>

        {/* Energy Graph Card */}
        <View style={styles.graphCard}>
          <Text style={styles.graphTitle}>Energy Generation Over Time</Text>
          <View style={styles.graphContainer}>
            <Svg height={graphHeight} width={GRAPH_WIDTH} style={styles.graphSvg}>
              <Polyline
                points={dailyData.map((value, index) => {
                  const x = (index / (dailyData.length - 1)) * GRAPH_WIDTH;
                  const y = graphHeight - ((value / maxValue) * graphHeight);
                  return `${x},${y}`;
                }).join(' ')}
                fill="none"
                stroke="#2B6C3E"
                strokeWidth="3"
              />
            </Svg>
          </View>
          <View style={styles.graphLabels}>
            {['12AM', '6AM', '12PM', '6PM', '12AM'].map((label, index) => (
              <Text key={index} style={styles.graphLabel}>{label}</Text>
            ))}
          </View>
        </View>

        {/* Energy Breakdown */}
        <View style={styles.breakdownCard}>
          <Text style={styles.breakdownTitle}>Energy Breakdown</Text>
          <View style={styles.breakdownItem}>
            <View style={styles.breakdownLeft}>
              <Ionicons name="sunny" size={20} color="#FFA500" />
              <Text style={styles.breakdownLabel}>Solar Energy</Text>
            </View>
            <Text style={styles.breakdownValue}>85.2 Kwh</Text>
          </View>
          <View style={styles.breakdownItem}>
            <View style={styles.breakdownLeft}>
              <Ionicons name="battery-full" size={20} color="#2B6C3E" />
              <Text style={styles.breakdownLabel}>Battery Storage</Text>
            </View>
            <Text style={styles.breakdownValue}>60.6 Kwh</Text>
          </View>
          <View style={styles.breakdownItem}>
            <View style={styles.breakdownLeft}>
              <Ionicons name="flash" size={20} color="#FF6B35" />
              <Text style={styles.breakdownLabel}>Grid Consumption</Text>
            </View>
            <Text style={styles.breakdownValue}>37.7 Kwh</Text>
          </View>
        </View>

        {/* Recent Activity */}
        <View style={styles.activityCard}>
          <Text style={styles.activityTitle}>Recent Activity</Text>
          <View style={styles.activityItem}>
            <View style={styles.activityIcon}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>Solar panel charging completed</Text>
              <Text style={styles.activityTime}>2 hours ago</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <View style={styles.activityIcon}>
              <Ionicons name="checkmark-circle" size={20} color="#4CAF50" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>Battery fully charged</Text>
              <Text style={styles.activityTime}>5 hours ago</Text>
            </View>
          </View>
          <View style={styles.activityItem}>
            <View style={styles.activityIcon}>
              <Ionicons name="information-circle" size={20} color="#2196F3" />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityText}>Peak energy generation reached</Text>
              <Text style={styles.activityTime}>8 hours ago</Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAF8',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 50,
    paddingHorizontal: 20,
    paddingBottom: 16,
    backgroundColor: '#F8FAF8',
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
  },
  headerSpacer: {
    width: 40,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  periodSelection: {
    flexDirection: 'row',
    marginHorizontal: 20,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 4,
  },
  periodButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  periodButtonActive: {
    backgroundColor: '#2B6C3E',
  },
  periodButtonText: {
    fontSize: 12,
    color: '#666666',
    fontWeight: '500',
  },
  periodButtonTextActive: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: 20,
    marginBottom: 20,
    gap: 12,
  },
  statCard: {
    width: (SCREEN_WIDTH - 52) / 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  statIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statLabel: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
    marginBottom: 8,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  graphCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  graphTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
  },
  graphContainer: {
    height: 150,
    marginBottom: 12,
  },
  graphSvg: {
    width: '100%',
  },
  graphLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  graphLabel: {
    fontSize: 12,
    color: '#666666',
  },
  breakdownCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  breakdownTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
  },
  breakdownItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  breakdownLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  breakdownLabel: {
    fontSize: 16,
    color: '#333333',
  },
  breakdownValue: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2B6C3E',
  },
  activityCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  activityTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 16,
  },
  activityItem: {
    flexDirection: 'row',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  activityIcon: {
    width: 32,
    height: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityText: {
    fontSize: 14,
    color: '#333333',
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 12,
    color: '#666666',
  },
});



