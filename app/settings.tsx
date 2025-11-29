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
  Switch,
} from 'react-native';

export default function SettingsScreen() {
  const router = useRouter();
  const [expandedSetting, setExpandedSetting] = React.useState<string | null>(null);
  const [pushNotifications, setPushNotifications] = React.useState(true);
  const [emailNotifications, setEmailNotifications] = React.useState(false);
  const [showMenu, setShowMenu] = React.useState(false);

  const handleLogout = () => {
    // Handle logout logic
    router.push('/login');
  };

  const handleDeleteAccount = () => {
    // Handle delete account logic
    console.log('Delete account');
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1E5128" />
      
      {showMenu && (
        <TouchableOpacity 
          activeOpacity={1}
          style={styles.menuOverlay}
          onPress={() => setShowMenu(false)}>
          <View style={styles.menuDropdown}>
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => {
                setShowMenu(false);
                router.push('/home');
              }}>
              <Ionicons name="home-outline" size={20} color="#1E5128" />
              <Text style={styles.menuItemText}>Home</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => {
                setShowMenu(false);
                router.push('/overview');
              }}>
              <Ionicons name="bar-chart-outline" size={20} color="#1E5128" />
              <Text style={styles.menuItemText}>Dashboard</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => {
                setShowMenu(false);
                router.push('/insights');
              }}>
              <Ionicons name="stats-chart-outline" size={20} color="#1E5128" />
              <Text style={styles.menuItemText}>Insights</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.menuItem}
              onPress={() => {
                setShowMenu(false);
                router.push('/connect');
              }}>
              <Ionicons name="link-outline" size={20} color="#1E5128" />
              <Text style={styles.menuItemText}>Connect Device</Text>
            </TouchableOpacity>
          </View>
        </TouchableOpacity>
      )}

      {/* Header Bar */}
      <View style={styles.header}>
        <View style={styles.headerMain}>
          <TouchableOpacity 
            style={styles.menuButton}
            onPress={() => setShowMenu(!showMenu)}>
            <Ionicons name="menu" size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Settings</Text>
          <View style={styles.headerSpacer} />
        </View>
      </View>

      {/* Main Content Area */}
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        
        {/* Content Panel */}
        <View style={styles.contentPanel}>
          
          {/* GENERAL Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>GENERAL</Text>
            
            {/* Account */}
            <TouchableOpacity 
              style={styles.listItem}
              onPress={() => setExpandedSetting(expandedSetting === 'account' ? null : 'account')}>
              <Ionicons name="person-outline" size={24} color="#333333" />
              <Text style={styles.listItemText}>Account</Text>
              <Ionicons 
                name={expandedSetting === 'account' ? 'chevron-down' : 'chevron-forward'} 
                size={20} 
                color="#666666" 
              />
            </TouchableOpacity>
            {expandedSetting === 'account' && (
              <View style={styles.detailContainer}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Email</Text>
                  <Text style={styles.detailValue}>carlos@agrohaven.com</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Phone</Text>
                  <Text style={styles.detailValue}>+250 788 123 456</Text>
                </View>
                <TouchableOpacity 
                  style={styles.detailButton}
                  onPress={() => router.push('/update-profile')}>
                  <Text style={styles.detailButtonText}>Update Account Info</Text>
                </TouchableOpacity>
              </View>
            )}
            
            {/* Notifications */}
            <TouchableOpacity 
              style={styles.listItem}
              onPress={() => setExpandedSetting(expandedSetting === 'notifications' ? null : 'notifications')}>
              <Ionicons name="notifications-outline" size={24} color="#333333" />
              <Text style={styles.listItemText}>Notifications</Text>
              <Ionicons 
                name={expandedSetting === 'notifications' ? 'chevron-down' : 'chevron-forward'} 
                size={20} 
                color="#666666" 
              />
            </TouchableOpacity>
            {expandedSetting === 'notifications' && (
              <View style={styles.detailContainer}>
                <View style={styles.toggleRow}>
                  <Text style={styles.detailLabel}>Push Notifications</Text>
                  <Switch
                    value={pushNotifications}
                    onValueChange={setPushNotifications}
                    trackColor={{ false: '#E0E0E0', true: '#1E5128' }}
                    thumbColor="#FFFFFF"
                  />
                </View>
                <View style={styles.toggleRow}>
                  <Text style={styles.detailLabel}>Email Notifications</Text>
                  <Switch
                    value={emailNotifications}
                    onValueChange={setEmailNotifications}
                    trackColor={{ false: '#E0E0E0', true: '#1E5128' }}
                    thumbColor="#FFFFFF"
                  />
                </View>
              </View>
            )}
            
            {/* Logout */}
            <TouchableOpacity 
              style={styles.listItem}
              onPress={() => setExpandedSetting(expandedSetting === 'logout' ? null : 'logout')}>
              <Ionicons name="log-out-outline" size={24} color="#333333" />
              <Text style={styles.listItemText}>Logout</Text>
              <Ionicons 
                name={expandedSetting === 'logout' ? 'chevron-down' : 'chevron-forward'} 
                size={20} 
                color="#666666" 
              />
            </TouchableOpacity>
            {expandedSetting === 'logout' && (
              <View style={styles.detailContainer}>
                <Text style={styles.detailDescription}>
                  Logging out will sign you out of all devices. Make sure you remember your password before continuing.
                </Text>
                <TouchableOpacity style={styles.warningButton} onPress={handleLogout}>
                  <Text style={styles.warningButtonText}>Confirm Logout</Text>
                </TouchableOpacity>
              </View>
            )}
            
            {/* Delete Account */}
            <TouchableOpacity 
              style={styles.listItem}
              onPress={() => setExpandedSetting(expandedSetting === 'delete' ? null : 'delete')}>
              <Ionicons name="trash-outline" size={24} color="#FF4444" />
              <Text style={[styles.listItemText, styles.deleteText]}>Delete Account</Text>
              <Ionicons 
                name={expandedSetting === 'delete' ? 'chevron-down' : 'chevron-forward'} 
                size={20} 
                color="#FF4444" 
              />
            </TouchableOpacity>
            {expandedSetting === 'delete' && (
              <View style={styles.detailContainer}>
                <Text style={styles.detailDescription}>
                  This action is irreversible. All of your data will be permanently removed from our servers.
                </Text>
                <TouchableOpacity style={styles.dangerButton} onPress={handleDeleteAccount}>
                  <Text style={styles.dangerButtonText}>Delete My Account</Text>
                </TouchableOpacity>
              </View>
            )}
          </View>

          {/* FEEDBACK Section */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>FEEDBACK</Text>
            
            {/* Report a bug */}
            <TouchableOpacity style={styles.listItem}>
              <Ionicons name="bug-outline" size={24} color="#333333" />
              <Text style={styles.listItemText}>Report a bug</Text>
              <Ionicons name="chevron-forward" size={20} color="#666666" />
            </TouchableOpacity>
            
            {/* Send Feedback */}
            <TouchableOpacity style={styles.listItem}>
              <Ionicons name="chatbubble-ellipses-outline" size={24} color="#333333" />
              <Text style={styles.listItemText}>Send Feedback</Text>
              <Ionicons name="chevron-forward" size={20} color="#666666" />
            </TouchableOpacity>
          </View>
        </View>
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
        <TouchableOpacity style={styles.addButton}>
          <Ionicons name="add" size={32} color="#FFFFFF" />
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.navItem}
          onPress={() => router.push('/insights')}>
          <Ionicons name="stats-chart-outline" size={24} color="#666666" />
          <Text style={styles.navText}>Insights</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="settings-outline" size={24} color="#1E5128" />
          <Text style={[styles.navText, styles.navTextActive]}>Settings</Text>
          <View style={styles.navUnderline} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E5E5E5',
  },
  header: {
    backgroundColor: '#1E5128',
    paddingTop: 60,
    paddingBottom: 16,
    paddingHorizontal: 16,
  },
  headerMain: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  menuButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFFFFF',
    fontFamily: 'sans-serif',
    flex: 1,
    textAlign: 'center',
  },
  headerSpacer: {
    width: 40,
    height: 40,
  },
  menuOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.2)',
    zIndex: 1000,
    justifyContent: 'flex-start',
    paddingTop: 70,
    paddingHorizontal: 16,
  },
  menuDropdown: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 10,
    gap: 12,
  },
  menuItemText: {
    fontSize: 16,
    color: '#1E5128',
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingTop: 20,
    paddingBottom: 100,
  },
  contentPanel: {
    backgroundColor: '#F5F5F5',
    marginHorizontal: 16,
    borderRadius: 16,
    paddingTop: 20,
    paddingBottom: 20,
    paddingHorizontal: 16,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
    fontFamily: 'sans-serif',
    marginBottom: 12,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  listItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  listItemText: {
    flex: 1,
    fontSize: 16,
    color: '#333333',
    fontFamily: 'sans-serif',
    marginLeft: 16,
  },
  deleteText: {
    color: '#FF4444',
  },
  detailContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    marginTop: -6,
    borderWidth: 1,
    borderColor: '#EEF1EF',
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  detailLabel: {
    fontSize: 14,
    color: '#555555',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1E5128',
  },
  detailButton: {
    marginTop: 8,
    paddingVertical: 10,
    borderRadius: 8,
    backgroundColor: '#1E5128',
    alignItems: 'center',
  },
  detailButtonText: {
    color: '#FFFFFF',
    fontWeight: '600',
  },
  toggleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  detailDescription: {
    fontSize: 14,
    color: '#555555',
    lineHeight: 20,
    marginBottom: 12,
  },
  warningButton: {
    backgroundColor: '#FFB84D',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  warningButtonText: {
    color: '#5A3900',
    fontWeight: '600',
  },
  dangerButton: {
    backgroundColor: '#FF4444',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  dangerButtonText: {
    color: '#FFFFFF',
    fontWeight: '700',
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






