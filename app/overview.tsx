import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useMemo, useState } from 'react';
import {
  Dimensions,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import Svg, { Circle, Defs, Path, Stop, LinearGradient as SvgLinearGradient } from 'react-native-svg';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

// Helper function to generate random data for the graph
const generateGraphData = (period: string) => {
  switch (period) {
    case 'Daily':
      // 24 hours
      return Array.from({ length: 24 }, (_, i) => 30 + Math.sin(i / 3) * 20 + Math.random() * 10);
    case 'Weekly':
      // 7 days
      return [45, 50, 65, 55, 40, 50, 60];
    case 'Monthly':
      // 30 days
      return Array.from({ length: 30 }, (_, i) => 40 + Math.sin(i / 4) * 15 + Math.random() * 10);
    case 'Yearly':
      // 12 months
      return [45, 48, 52, 60, 65, 70, 75, 80, 75, 65, 55, 50];
    default:
      return [];
  }
};

export default function OverviewScreen() {
  const router = useRouter();
  const [selectedPeriod, setSelectedPeriod] = useState('Weekly');
  const [showDetails, setShowDetails] = useState(false);

  // Nutrients data with percentages
  const nutrientsList = [
    { name: 'Nitrogen', percentage: 45 },
    { name: 'Phosphorus', percentage: 32 },
    { name: 'Potassium', percentage: 28 },
    { name: 'Calcium', percentage: 15 },
    { name: 'Magnesium', percentage: 12 },
    { name: 'Sulfur', percentage: 8 },
    { name: 'Iron', percentage: 6 },
    { name: 'Zinc', percentage: 4 },
  ];

  // Generate graph data based on selected period
  const graphData = useMemo(() => generateGraphData(selectedPeriod), [selectedPeriod]);
  
  const maxValue = Math.max(...graphData);
  const minValue = Math.min(...graphData);
  const range = maxValue - minValue || 1; // Prevent division by zero
  const chartHeight = 120;
  const chartWidth = SCREEN_WIDTH - 72; // Account for padding

  // Normalize data points for chart
  const normalizedData = graphData.map((value, index) => {
    const normalized = ((value - minValue) / range) * chartHeight;
    return {
      x: (index / (graphData.length - 1)) * chartWidth,
      y: chartHeight - normalized,
      value: value,
    };
  });

  // Get labels based on selected period
  const getXAxisLabels = () => {
    switch (selectedPeriod) {
      case 'Daily':
        return ['12AM', '6AM', '12PM', '6PM', '12AM'];
      case 'Weekly':
        return ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      case 'Monthly':
        return ['1', '5', '10', '15', '20', '25', '30'];
      case 'Yearly':
        return ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'];
      default:
        return [];
    }
  };

  // Create path for area chart
  const createAreaPath = (data: {x: number, y: number}[]) => {
    if (data.length === 0) return '';
    let path = `M ${data[0].x} ${chartHeight}`;
    data.forEach((point) => {
      path += ` L ${point.x} ${point.y}`;
    });
    path += ` L ${data[data.length - 1].x} ${chartHeight} Z`;
    return path;
  };

  // Create path for dotted line
  const createLinePath = (data: {x: number, y: number}[]) => {
    if (data.length === 0) return '';
    let path = `M ${data[0].x} ${data[0].y}`;
    data.slice(1).forEach((point) => {
      path += ` L ${point.x} ${point.y}`;
    });
    return path;
  };

  // Calculate chart data points
  const chartData = useMemo(() => {
    return graphData.map((value, index) => {
      const normalized = ((value - minValue) / range) * chartHeight;
      return {
        x: (index / (graphData.length - 1 || 1)) * chartWidth,
        y: chartHeight - normalized,
        value: Math.round(value),
      };
    });
  }, [graphData, minValue, range]);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F5F5F5" />
      
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Overview Statistics</Text>
          <View style={styles.headerRight}>
            <Text style={styles.todayText}>Today</Text>
            <TouchableOpacity onPress={() => setShowDetails(!showDetails)}>
              <Text style={styles.viewDetailsText}>View Details</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Total Nutrients Card */}
        <View style={styles.totalNutrientsCard}>
          <Text style={styles.totalNutrientsLabel}>Total Nutrients</Text>
          <View style={styles.totalNutrientsContent}>
            <Text style={styles.totalNutrientsValue}>70%</Text>
            <View style={styles.graphIcon}>
              <Ionicons name="stats-chart" size={24} color="#FFFFFF" />
            </View>
          </View>
        </View>

        {/* Nutrients Details List */}
        {showDetails && (
          <View style={styles.detailsCard}>
            <View style={styles.detailsHeader}>
              <Text style={styles.detailsTitle}>Nutrients Details</Text>
              <TouchableOpacity onPress={() => setShowDetails(false)}>
                <Ionicons name="close" size={24} color="#333333" />
              </TouchableOpacity>
            </View>
            {nutrientsList.map((nutrient, index) => (
              <View 
                key={index} 
                style={[
                  styles.nutrientDetailItem,
                  index === nutrientsList.length - 1 && styles.nutrientDetailItemLast
                ]}>
                <View style={styles.nutrientDetailLeft}>
                  <Text style={styles.nutrientDetailName}>{nutrient.name}</Text>
                  <View style={styles.progressBarContainer}>
                    <View style={[styles.progressBar, { width: `${nutrient.percentage}%` }]} />
                  </View>
                </View>
                <Text style={styles.nutrientDetailPercentage}>{nutrient.percentage}%</Text>
              </View>
            ))}
          </View>
        )}

        {/* Time Selection Buttons */}
        <View style={styles.timeSelection}>
          {['Daily', 'Weekly', 'Monthly', 'Yearly'].map((period) => (
            <TouchableOpacity
              key={period}
              style={[
                styles.timeButton,
                selectedPeriod === period && styles.timeButtonActive,
              ]}
              onPress={() => setSelectedPeriod(period)}>
              <Text
                style={[
                  styles.timeButtonText,
                  selectedPeriod === period && styles.timeButtonTextActive,
                ]}>
                {period}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Nutrients Over Time Graph */}
        <View style={styles.graphCard}>
          <Text style={styles.graphTitle}>Nutrients Over Time</Text>
          <View style={styles.graphHeader}>
            <Text style={styles.graphValue}>
              {selectedPeriod === 'Daily' ? '24h' : 
               selectedPeriod === 'Weekly' ? '7d' :
               selectedPeriod === 'Monthly' ? '30d' : '1y'}
            </Text>
            <Text style={styles.graphSubtext}>
              {selectedPeriod === 'Daily' ? 'Last 24 hours' :
               selectedPeriod === 'Weekly' ? 'Last 7 days' :
               selectedPeriod === 'Monthly' ? 'Last 30 days' : 'Last 12 months'}
              <Text style={styles.graphSubtextGreen}>
                {selectedPeriod === 'Daily' ? ' +2.1%' :
                 selectedPeriod === 'Weekly' ? ' +1.2%' :
                 selectedPeriod === 'Monthly' ? ' +3.5%' : ' +8.7%'}
              </Text>
            </Text>
          </View>
          
          {/* Area Chart */}
          <View style={styles.graphArea}>
            <Svg width={chartWidth} height={chartHeight} style={styles.chartSvg}>
              <Defs>
                <SvgLinearGradient id="areaGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <Stop offset="0%" stopColor="#4CAF50" stopOpacity="0.4" />
                  <Stop offset="100%" stopColor="#4CAF50" stopOpacity="0.05" />
                </SvgLinearGradient>
              </Defs>
              {/* Area fill */}
              <Path
                d={createAreaPath(chartData)}
                fill="url(#areaGradient)"
              />
              {/* Dotted line */}
              <Path
                d={createLinePath(chartData)}
                stroke="#1E5128"
                strokeWidth="2"
                strokeDasharray="3 3"
                fill="none"
              />
              
              {/* Data points */}
              {chartData.map((point, index) => (
                <React.Fragment key={index}>
                  <Circle
                    cx={point.x}
                    cy={point.y}
                    r={3}
                    fill="#1E5128"
                  />
                  <Circle
                    cx={point.x}
                    cy={point.y}
                    r={6}
                    fill="#1E5128"
                    fillOpacity="0.2"
                  />
                </React.Fragment>
              ))}
            </Svg>
            
            {/* X-axis labels */}
            <View style={styles.graphLabels}>
              {getXAxisLabels().map((label, index) => (
                <Text key={index} style={styles.graphLabel}>
                  {label}
                </Text>
              ))}
            </View>
          </View>
        </View>

        {/* Overview Section */}
        <View style={styles.overviewSection}>
          <Text style={styles.overviewTitle}>Overview</Text>
          <View style={styles.metricsCard}>
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>Moisture</Text>
              <Text style={styles.metricValue}>18%</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>Temperature</Text>
              <Text style={styles.metricValue}>50%</Text>
            </View>
            <View style={styles.metricDivider} />
            <View style={styles.metricItem}>
              <Text style={styles.metricLabel}>Humidity</Text>
              <Text style={styles.metricValue}>68%</Text>
            </View>
          </View>
        </View>

        {/* Insights Button */}
        <TouchableOpacity 
          style={styles.insightsButton}
          onPress={() => router.push('/insights')}>
          <Text style={styles.insightsButtonText}>Insights</Text>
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
        <TouchableOpacity style={styles.navItem}>
          <Ionicons name="bar-chart-outline" size={24} color="#1E5128" />
          <Text style={[styles.navText, styles.navTextActive]}>Dashboard</Text>
          <View style={styles.navUnderline} />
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

      {/* Floating Action Button */}
      <TouchableOpacity style={styles.floatingButton}>
        <Ionicons name="grid-outline" size={20} color="#FFFFFF" />
      </TouchableOpacity>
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
  },
  scrollContent: {
    paddingBottom: 120,
    flexGrow: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },
  headerRight: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  todayText: {
    fontSize: 16,
    color: '#333333',
  },
  viewDetailsText: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  totalNutrientsCard: {
    backgroundColor: '#1E5128',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
  },
  totalNutrientsLabel: {
    fontSize: 16,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  totalNutrientsContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalNutrientsValue: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  graphIcon: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  timeSelection: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    padding: 4,
  },
  timeButton: {
    flex: 1,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 6,
    alignItems: 'center',
  },
  timeButtonActive: {
    backgroundColor: 'transparent',
  },
  timeButtonText: {
    fontSize: 14,
    color: '#999999',
    fontWeight: '500',
  },
  timeButtonTextActive: {
    color: '#1E5128',
    fontWeight: '600',
  },
  graphCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
  },
  graphTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
  },
  graphHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    marginBottom: 20,
    gap: 12,
  },
  graphValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#333333',
  },
  graphSubtext: {
    fontSize: 14,
    color: '#666666',
  },
  graphSubtextGreen: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  graphArea: {
    marginTop: 10,
  },
  chartSvg: {
    marginBottom: 8,
  },
  graphLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
  },
  graphLabel: {
    fontSize: 12,
    color: '#666666',
    flex: 1,
    textAlign: 'center',
  },
  overviewSection: {
    marginHorizontal: 16,
    marginBottom: 20,
  },
  overviewTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
  },
  metricsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    flexDirection: 'row',
  },
  metricItem: {
    flex: 1,
    alignItems: 'center',
  },
  metricLabel: {
    fontSize: 14,
    color: '#666666',
    marginBottom: 8,
  },
  metricValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
  },
  metricDivider: {
    width: 1,
    backgroundColor: '#E0E0E0',
    marginHorizontal: 8,
  },
  insightsButton: {
    backgroundColor: '#1E5128',
    marginHorizontal: 16,
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 20,
  },
  insightsButtonText: {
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
  floatingButton: {
    position: 'absolute',
    bottom: 40,
    alignSelf: 'center',
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#666666',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    marginTop: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 5,
    zIndex: 10,
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  detailsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
  },
  nutrientDetailItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
  },
  nutrientDetailItemLast: {
    borderBottomWidth: 0,
    marginBottom: 0,
    paddingBottom: 0,
  },
  nutrientDetailLeft: {
    flex: 1,
    marginRight: 16,
  },
  nutrientDetailName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 8,
  },
  progressBarContainer: {
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressBar: {
    height: '100%',
    backgroundColor: '#1E5128',
    borderRadius: 4,
  },
  nutrientDetailPercentage: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E5128',
    minWidth: 50,
    textAlign: 'right',
  },
});
