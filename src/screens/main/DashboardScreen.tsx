import React, { useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
  Dimensions,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import LinearGradient from 'react-native-linear-gradient';
import FloatingActionButton from '../../components/common/FloatingActionButton';
import Icon from 'react-native-vector-icons/MaterialIcons';

const DashboardScreen: React.FC = () => {
  const theme = useSelector((state: RootState) => state.theme.theme);
  const { user } = useSelector((state: RootState) => state.auth);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  // Mock data - replace with actual data later
  const mockStats = {
    totalCourses: 5,
    completedCourses: 2,
    inProgressCourses: 2,
    totalAssignments: 8,
    completedAssignments: 5,
  };

  const mockRecentCourses = [
    {
      id: '1',
      title: 'Basic Car Washing Techniques',
      progress: 75,
      image: require('../../assets/logo.png'),
      category: 'Beginner',
      timeLeft: '2 hours left',
    },
    {
      id: '2',
      title: 'Advanced Paint Correction',
      progress: 30,
      image: require('../../assets/logo.png'),
      category: 'Advanced',
      timeLeft: '4 hours left',
    },
  ];

  const mockQuickActions = [
    { title: 'Continue Learning', icon: 'school', gradient: ['#FF6B35', '#FF8C42'] },
    { title: 'Book Mentorship', icon: 'person', gradient: ['#4ECDC4', '#44A08D'] },
    { title: 'View Assignments', icon: 'assignment', gradient: ['#FFB84D', '#FFA500'] },
    { title: 'Listen to Podcasts', icon: 'headphones', gradient: ['#00D4AA', '#00B894'] },
  ];

  const renderProgressBar = (progress: number) => (
    <View style={[styles.progressBar, { backgroundColor: theme.colors.border }]}>
      <LinearGradient
        colors={['#FF6B35', '#FF8C42']}
        style={[
          styles.progressFill,
          { width: `${progress}%` },
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      />
    </View>
  );

  const renderStatCard = (title: string, value: number, subtitle: string, gradient: string[]) => (
    <LinearGradient
      colors={gradient}
      style={styles.statCard}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <Text style={[styles.statValue, { color: '#FFFFFF' }]}>{value}</Text>
      <Text style={[styles.statTitle, { color: '#FFFFFF' }]}>{title}</Text>
      <Text style={[styles.statSubtitle, { color: 'rgba(255, 255, 255, 0.8)' }]}>
        {subtitle}
      </Text>
    </LinearGradient>
  );

  const renderCourseCard = (course: any) => (
    <TouchableOpacity
      key={course.id}
      style={[styles.courseCard, { backgroundColor: theme.colors.glass }]}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={['rgba(255, 255, 255, 0.1)', 'rgba(255, 255, 255, 0.05)']}
        style={styles.courseCardGradient}
      >
        <Image source={course.image} style={styles.courseImage} />
        <View style={styles.courseContent}>
          <View style={styles.courseHeader}>
            <Text style={[styles.courseTitle, { color: theme.colors.text }]}>
              {course.title}
            </Text>
            <View style={[styles.categoryBadge, { backgroundColor: theme.colors.primary }]}>
              <Text style={[styles.categoryText, { color: '#FFFFFF' }]}>
                {course.category}
              </Text>
            </View>
          </View>
          <Text style={[styles.timeLeft, { color: theme.colors.textSecondary }]}>
            {course.timeLeft}
          </Text>
          <View style={styles.progressContainer}>
            <Text style={[styles.progressText, { color: theme.colors.textSecondary }]}>
              {course.progress}% Complete
            </Text>
            {renderProgressBar(course.progress)}
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  const renderQuickAction = (action: any) => (
    <TouchableOpacity
      key={action.title}
      style={styles.quickActionCard}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={action.gradient}
        style={styles.quickActionGradient}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
      >
        <Icon name={action.icon} size={32} color="#FFFFFF" />
        <Text style={[styles.quickActionTitle, { color: '#FFFFFF' }]}>
          {action.title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: '#000000' }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.headerContent}>
              <View>
                <Text style={styles.welcomeText}>Welcome</Text>
                <Text style={styles.userName}>{user?.name || 'Student'}</Text>
                <Text style={styles.statusText}>Student</Text>
              </View>
              <TouchableOpacity style={styles.notificationButton}>
                <Icon name="notifications" size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

            {/* Search Bar */}
            <View style={styles.searchSection}>
              <View style={styles.searchBar}>
                <Icon name="search" size={20} color="#666666" />
                <Text style={styles.searchPlaceholder}>Search courses, topics, mentor</Text>
              </View>
            </View>

            {/* Category Icons */}
            <View style={styles.categorySection}>
              <Text style={styles.sectionTitle}>Categories</Text>
              <View style={styles.categoryGrid}>
                <TouchableOpacity style={styles.categoryItem}>
                  <View style={[styles.categoryIcon, { backgroundColor: '#FF6B35' }]}>
                    <Icon name="brush" size={24} color="#FFFFFF" />
                  </View>
                  <Text style={styles.categoryText}>Washing</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.categoryItem}>
                  <View style={[styles.categoryIcon, { backgroundColor: '#4ECDC4' }]}>
                    <Icon name="build" size={24} color="#FFFFFF" />
                  </View>
                  <Text style={styles.categoryText}>Polishing</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.categoryItem}>
                  <View style={[styles.categoryIcon, { backgroundColor: '#A78BFA' }]}>
                    <Icon name="auto-fix-high" size={24} color="#FFFFFF" />
                  </View>
                  <Text style={styles.categoryText}>Correction</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.categoryItem}>
                  <View style={[styles.categoryIcon, { backgroundColor: '#00D4AA' }]}>
                    <Icon name="security" size={24} color="#FFFFFF" />
                  </View>
                  <Text style={styles.categoryText}>Coating</Text>
                </TouchableOpacity>
              </View>
            </View>

            {/* Featured Courses */}
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>Featured Courses</Text>
                <TouchableOpacity>
                  <Text style={styles.seeAllText}>See all</Text>
                </TouchableOpacity>
              </View>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {mockRecentCourses.map(renderCourseCard)}
              </ScrollView>
            </View>

            {/* Ongoing Courses */}
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Ongoing Courses</Text>
              {mockRecentCourses.map(renderCourseCard)}
            </View>
          </Animated.View>
        </ScrollView>
        
        {/* Floating Action Button */}
        <FloatingActionButton
          onPress={() => Alert.alert('Quick Action', 'Quick action triggered!')}
          icon="flash-on"
          label="Quick"
        />
      </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: 100, // Space for tab bar
  },
  header: {
    padding: 20,
    paddingBottom: 20,
    backgroundColor: '#2196F3',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.8)',
    marginBottom: 4,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  statusText: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.8)',
  },
  notificationButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchSection: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  searchPlaceholder: {
    marginLeft: 12,
    fontSize: 16,
    color: '#666666',
  },
  categorySection: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  categoryGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 16,
  },
  categoryItem: {
    alignItems: 'center',
    flex: 1,
  },
  categoryIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  seeAllText: {
    fontSize: 14,
    color: '#FF6B35',
    fontWeight: '600',
  },
  courseCard: {
    marginBottom: 16,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 16,
    elevation: 8,
  },
  courseCardGradient: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 20,
  },
  courseImage: {
    width: 70,
    height: 70,
    borderRadius: 15,
    marginRight: 16,
  },
  courseContent: {
    flex: 1,
    justifyContent: 'center',
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: '600',
    flex: 1,
    marginRight: 8,
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  categoryText: {
    fontSize: 12,
    fontWeight: '600',
  },
  timeLeft: {
    fontSize: 14,
    marginBottom: 12,
  },
  progressContainer: {
    marginTop: 8,
  },
  progressText: {
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },
  progressBar: {
    height: 6,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  quickActionCard: {
    width: '47%',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 8,
  },
  quickActionGradient: {
    padding: 20,
    alignItems: 'center',
    borderRadius: 20,
  },
  quickActionIcon: {
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  quickActionTitle: {
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default DashboardScreen; 