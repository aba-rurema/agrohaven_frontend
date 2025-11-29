import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function InsightsScreen() {
  const router = useRouter();
  const [showFilterDropdown, setShowFilterDropdown] = React.useState(false);
  const [selectedFilter, setSelectedFilter] = React.useState('Today');

  // Nutrients data
  const nutrients = [
    {
      id: 1,
      title: 'Light',
      subtitle: 'Light intensity',
      available: '30%',
      required: '42%',
    },
    {
      id: 2,
      title: 'Light',
      subtitle: 'Light intensity',
      available: '30%',
      required: '42%',
    },
    {
      id: 3,
      title: 'Light',
      subtitle: 'Light intensity',
      available: '30%',
      required: '42%',
    },
    {
      id: 4,
      title: 'Light',
      subtitle: 'Light intensity',
      available: '30%',
      required: '42%',
    },
  ];

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      
      {/* Dropdown Overlay - Rendered at top level */}
      {showFilterDropdown && (
        <View style={styles.dropdownOverlay}>
          <View style={styles.dropdown}>
            <TouchableOpacity 
              style={[
                styles.dropdownItem,
                selectedFilter === 'Today' && styles.dropdownItemActive
              ]}
              onPress={() => {
                setSelectedFilter('Today');
                setShowFilterDropdown(false);
              }}>
              <Text style={[
                styles.dropdownText,
                selectedFilter === 'Today' && styles.dropdownTextActive
              ]}>Today</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.dropdownItem,
                selectedFilter === 'This Week' && styles.dropdownItemActive
              ]}
              onPress={() => {
                setSelectedFilter('This Week');
                setShowFilterDropdown(false);
              }}>
              <Text style={[
                styles.dropdownText,
                selectedFilter === 'This Week' && styles.dropdownTextActive
              ]}>This Week</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              style={[
                styles.dropdownItem,
                styles.dropdownItemLast,
                selectedFilter === 'This Month' && styles.dropdownItemActive
              ]}
              onPress={() => {
                setSelectedFilter('This Month');
                setShowFilterDropdown(false);
              }}>
              <Text style={[
                styles.dropdownText,
                selectedFilter === 'This Month' && styles.dropdownTextActive
              ]}>This Month</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        
        {/* Nutrients Overview Header */}
        <View style={styles.headerCard}>
          <Text style={styles.headerTitle}>Nutrients Overview</Text>
          
          {/* Lighter Green Section with Icons */}
          <View style={styles.iconsSection}>
            <View style={styles.iconItem}>
              <View style={styles.iconCircle}>
                <Ionicons name="water" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.iconLabel}>Moisture</Text>
            </View>
            
            <View style={styles.iconItem}>
              <View style={styles.iconCircle}>
                <Ionicons name="cloudy" size={20} color="#FFFFFF" />
                <Text style={styles.percentText}>%</Text>
              </View>
              <Text style={styles.iconLabel}>Humidity</Text>
            </View>
            
            <View style={styles.iconItem}>
              <View style={styles.iconCircle}>
                <Ionicons name="thermometer" size={24} color="#FFFFFF" />
              </View>
              <Text style={styles.iconLabel}>Temperature</Text>
            </View>
          </View>
        </View>

        {/* Nutrients Section */}
        <View style={styles.nutrientsSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Nutrients</Text>
            <View style={styles.filterContainer}>
              <TouchableOpacity 
                style={styles.filterButton}
                onPress={() => setShowFilterDropdown(!showFilterDropdown)}>
                <Ionicons name="options-outline" size={20} color="#FFFFFF" />
              </TouchableOpacity>
              
            </View>
          </View>

          {/* Nutrients List */}
          {nutrients.map((nutrient) => (
            <View key={nutrient.id} style={styles.nutrientCard}>
              <View style={styles.nutrientLeft}>
                <View style={styles.nutrientIconCircle}>
                  <Ionicons name="sunny" size={24} color="#FFFFFF" />
                </View>
                <View style={styles.nutrientTextContainer}>
                  <Text style={styles.nutrientTitle}>{nutrient.title}</Text>
                  <Text style={styles.nutrientSubtitle}>{nutrient.subtitle}</Text>
                </View>
              </View>
              <View style={styles.nutrientRight}>
                <Text style={styles.nutrientAvailable}>Available: {nutrient.available}</Text>
                <Text style={styles.nutrientRequired}>Required: {nutrient.required}</Text>
              </View>
            </View>
          ))}
        </View>

        {/* AI Assistant Section */}
        <View style={styles.aiAssistantCard}>
          <View style={styles.aiAssistantContent}>
            <View style={styles.aiIconContainer}>
              <Ionicons name="sparkles" size={24} color="#FFFFFF" />
            </View>
            <View style={styles.aiTextContainer}>
              <Text style={styles.aiTitle}>AI Assistant</Text>
              <Text style={styles.aiDescription}>
                Based on your project description, we suggest the following license (the marked one). Here are description of other licences.
              </Text>
            </View>
          </View>
        </View>

        {/* Chat with AI Button */}
        <TouchableOpacity 
          style={styles.chatButton}
          onPress={() => router.push('/ai-chat')}>
          <Text style={styles.chatButtonText}>Chat with AI</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Bottom Navigation Bar */}
      <View style={styles.bottomNav}>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/home')}>
          <Ionicons name="home-outline" size={24} color="#666666" />
          <Text style={styles.navText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/overview')}>
          <Ionicons name="bar-chart-outline" size={24} color="#666666" />
          <Text style={styles.navText}>Dashboard</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={() => router.push('/connect')}>
          <Ionicons name="add" size={32} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="stats-chart-outline" size={24} color="#1E5128" />
          <Text style={[styles.navText, styles.navTextActive]}>Insights</Text>
          <View style={styles.navUnderline} />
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
    backgroundColor: '#F5F5F5',
  },
  scrollView: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  scrollContent: {
    paddingBottom: 100,
    paddingTop: 8,
  },
  headerCard: {
    backgroundColor: '#1E5128',
    marginTop: 0,
    marginHorizontal: 0,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingTop: 32,
    paddingBottom: 32,
    paddingHorizontal: 24,
    marginBottom: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 20,
    letterSpacing: 0.3,
  },
  iconsSection: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    borderRadius: 16,
    paddingVertical: 20,
    paddingHorizontal: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    marginHorizontal: 0,
  },
  iconItem: {
    alignItems: 'center',
    gap: 10,
    flex: 1,
  },
  iconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: '#1E5128',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  percentText: {
    position: 'absolute',
    fontSize: 12,
    color: '#000000',
    fontWeight: '700',
    top: '50%',
    left: '50%',
    transform: [{ translateX: -4 }, { translateY: -6 }],
  },
  iconLabel: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  nutrientsSection: {
    paddingHorizontal: 16,
    marginBottom: 20,
    marginTop: 8,
    zIndex: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 4,
    position: 'relative',
    zIndex: 1000,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1E5128',
    letterSpacing: 0.3,
  },
  filterContainer: {
    position: 'relative',
    zIndex: 1000,
  },
  filterButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#1E5128',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  dropdownOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    zIndex: 10000,
    pointerEvents: 'box-none',
  },
  dropdown: {
    position: 'absolute',
    top: 280,
    right: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    minWidth: 140,
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    zIndex: 10001,
    borderWidth: 1,
    borderColor: '#E0E0E0',
    overflow: 'hidden',
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  dropdownItemLast: {
    borderBottomWidth: 0,
  },
  dropdownItemActive: {
    backgroundColor: '#F5F5F5',
  },
  dropdownText: {
    fontSize: 14,
    color: '#333333',
    fontWeight: '500',
  },
  dropdownTextActive: {
    color: '#1E5128',
    fontWeight: '600',
  },
  nutrientCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E8E8E8',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    zIndex: 0,
  },
  nutrientLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 16,
  },
  nutrientIconCircle: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1E5128',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nutrientTextContainer: {
    flex: 1,
    paddingRight: 8,
  },
  nutrientTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E2A31',
    marginBottom: 4,
    letterSpacing: 0.2,
  },
  nutrientSubtitle: {
    fontSize: 13,
    color: '#6B7280',
    letterSpacing: 0.1,
  },
  nutrientRight: {
    alignItems: 'flex-end',
    marginLeft: 8,
  },
  nutrientAvailable: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E5128',
    marginBottom: 4,
  },
  nutrientRequired: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  aiAssistantCard: {
    backgroundColor: '#B8E6B8',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  aiAssistantContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  aiIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#1E5128',
    justifyContent: 'center',
    alignItems: 'center',
  },
  aiTextContainer: {
    flex: 1,
  },
  aiTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  aiDescription: {
    fontSize: 14,
    color: '#333333',
    lineHeight: 20,
  },
  chatButton: {
    backgroundColor: '#1E5128',
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  chatButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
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
    color: '#1E5128',
    fontWeight: '600',
  },
  navUnderline: {
    position: 'absolute',
    bottom: -2,
    left: '50%',
    marginLeft: -15,
    width: 30,
    height: 2,
    backgroundColor: '#1E5128',
    borderRadius: 1,
  },
  addButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#1E5128',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
});
