import React, { useRef, useEffect, useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import LinearGradient from 'react-native-linear-gradient';
import ThemedText from '../../components/common/ThemedText';
import ThemedCard from '../../components/common/ThemedCard';
import ThemedButton from '../../components/common/ThemedButton';
import ThemeToggle from '../../components/common/ThemeToggle';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

const DashboardScreen: React.FC = () => {
  const theme = useSelector((state: RootState) => state.theme.theme);
  const { user } = useSelector((state: RootState) => state.auth);
  const [selectedFilter, setSelectedFilter] = useState('all');
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const headerSlideAnim = useRef(new Animated.Value(-50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 80,
        friction: 8,
        useNativeDriver: true,
      }),
      Animated.timing(headerSlideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Mock data
  const mockStats = {
    totalCourses: 12,
    completedCourses: 4,
    inProgressCourses: 3,
    totalHours: 24,
  };

  const mockCourses = [
    {
      id: '1',
      title: 'Basic Car Washing Techniques',
      progress: 75,
      category: 'Beginner',
      timeLeft: '2 hours left',
      instructor: 'John Smith',
      rating: 4.8,
      students: 1240,
    },
    {
      id: '2',
      title: 'Advanced Paint Correction',
      progress: 30,
      category: 'Advanced',
      timeLeft: '4 hours left',
      instructor: 'Sarah Johnson',
      rating: 4.9,
      students: 856,
    },
    {
      id: '3',
      title: 'Interior Detailing Mastery',
      progress: 90,
      category: 'Intermediate',
      timeLeft: '1 hour left',
      instructor: 'Mike Davis',
      rating: 4.7,
      students: 2103,
    },
  ];

  const filterOptions = [
    { id: 'all', label: 'All Courses' },
    { id: 'beginner', label: 'Beginner' },
    { id: 'intermediate', label: 'Intermediate' },
    { id: 'advanced', label: 'Advanced' },
  ];

  const renderProgressBar = (progress: number) => (
    <View style={[styles.progressBar, { backgroundColor: theme.colors.border }]}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.accent]}
        style={[
          styles.progressFill,
          { width: `${progress}%` },
        ]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
      />
    </View>
  );

  const renderStatCard = (title: string, value: number, icon: string, color: string) => (
    <ThemedCard variant="glass" style={styles.statCard}>
      <View style={styles.statContent}>
        <View style={[styles.statIcon, { backgroundColor: `${color}20` }]}>
          <Icon name={icon} size={24} color={color} />
        </View>
        <View style={styles.statText}>
          <ThemedText variant="h3" color="primary" weight="bold">
            {value}
          </ThemedText>
          <ThemedText variant="caption" color="secondary" align="center">
            {title}
          </ThemedText>
        </View>
      </View>
    </ThemedCard>
  );

  const renderCourseCard = (course: any) => (
    <ThemedCard variant="elevated" style={styles.courseCard}>
      <View style={styles.courseHeader}>
        <View style={styles.courseInfo}>
          <ThemedText variant="h5" color="primary" weight="semibold">
            {course.title}
          </ThemedText>
          <ThemedText variant="body2" color="secondary">
            by {course.instructor}
          </ThemedText>
        </View>
        <View style={styles.courseMeta}>
          <View style={styles.ratingContainer}>
            <Icon name="star" size={16} color={theme.colors.warning} />
            <ThemedText variant="caption" color="secondary">
              {course.rating}
            </ThemedText>
          </View>
          <ThemedText variant="caption" color="secondary">
            {course.students} students
          </ThemedText>
        </View>
      </View>
      
      <View style={styles.courseProgress}>
        <View style={styles.progressInfo}>
          <ThemedText variant="body2" color="primary" weight="semibold">
            {course.progress}% Complete
          </ThemedText>
          <ThemedText variant="caption" color="secondary">
            {course.timeLeft}
          </ThemedText>
        </View>
        {renderProgressBar(course.progress)}
      </View>
      
      <View style={styles.courseFooter}>
        <View style={[styles.categoryBadge, { backgroundColor: `${theme.colors.primary}20` }]}>
          <ThemedText variant="caption" color="primary" weight="medium">
            {course.category}
          </ThemedText>
        </View>
        <ThemedButton
          title="Continue"
          onPress={() => {}}
          variant="primary"
          size="small"
        />
      </View>
    </ThemedCard>
  );

  const renderFilterPill = (filter: any) => (
    <TouchableOpacity
      key={filter.id}
      style={[
        styles.filterPill,
        {
          backgroundColor: selectedFilter === filter.id 
            ? theme.colors.primary 
            : theme.colors.surface,
          borderColor: selectedFilter === filter.id 
            ? theme.colors.primary 
            : theme.colors.border,
        },
      ]}
      onPress={() => setSelectedFilter(filter.id)}
      activeOpacity={0.8}
    >
      <ThemedText
        variant="buttonSmall"
        color={selectedFilter === filter.id ? 'inverse' : 'primary'}
        align="center"
      >
        {filter.label}
      </ThemedText>
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <StatusBar 
        barStyle={theme.colors.text === '#FFFFFF' ? 'light-content' : 'dark-content'}
        backgroundColor={theme.colors.background}
      />
      
      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          {
            backgroundColor: theme.colors.surface,
            transform: [{ translateY: headerSlideAnim }],
          },
        ]}
      >
        <View style={styles.headerContent}>
          <View style={styles.headerLeft}>
            <ThemedText variant="h4" color="primary" weight="bold">
              Welcome back,
            </ThemedText>
            <ThemedText variant="h3" color="primary" weight="bold">
              {user?.name || 'John Doe'}
            </ThemedText>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.notificationButton}>
              <Icon name="notifications" size={24} color={theme.colors.primary} />
              <View style={[styles.notificationBadge, { backgroundColor: theme.colors.error }]} />
            </TouchableOpacity>
            <ThemeToggle />
          </View>
        </View>
      </Animated.View>

      <ScrollView 
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Search and Filters */}
          <View style={styles.searchSection}>
            <ThemedCard variant="glass" style={styles.searchCard}>
              <View style={styles.searchBar}>
                <Icon name="search" size={20} color={theme.colors.textSecondary} />
                <ThemedText variant="body1" color="secondary" style={styles.searchPlaceholder}>
                  Search courses, topics, mentor...
                </ThemedText>
              </View>
            </ThemedCard>
            
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              style={styles.filtersContainer}
              contentContainerStyle={styles.filtersContent}
            >
              {filterOptions.map(renderFilterPill)}
            </ScrollView>
          </View>

          {/* Stats Cards */}
          <View style={styles.statsSection}>
            <ThemedText variant="h4" color="primary" weight="bold" style={styles.sectionTitle}>
              Your Progress
            </ThemedText>
            <View style={styles.statsGrid}>
              {renderStatCard('Total Courses', mockStats.totalCourses, 'school', theme.colors.primary)}
              {renderStatCard('Completed', mockStats.completedCourses, 'check-circle', theme.colors.success)}
              {renderStatCard('In Progress', mockStats.inProgressCourses, 'trending-up', theme.colors.warning)}
              {renderStatCard('Hours Learned', mockStats.totalHours, 'schedule', theme.colors.info)}
            </View>
          </View>

          {/* Featured Courses */}
          <View style={styles.coursesSection}>
            <View style={styles.sectionHeader}>
              <ThemedText variant="h4" color="primary" weight="bold">
                Continue Learning
              </ThemedText>
              <TouchableOpacity>
                <ThemedText variant="body2" color="primary" weight="semibold">
                  See all
                </ThemedText>
              </TouchableOpacity>
            </View>
            
            <View style={styles.coursesList}>
              {mockCourses.map(renderCourseCard)}
            </View>
          </View>

          {/* Quick Actions */}
          <View style={styles.quickActionsSection}>
            <ThemedText variant="h4" color="primary" weight="bold" style={styles.sectionTitle}>
              Quick Actions
            </ThemedText>
            <View style={styles.quickActionsGrid}>
              <TouchableOpacity style={styles.quickActionCard}>
                <LinearGradient
                  colors={[theme.colors.primary, theme.colors.accent]}
                  style={styles.quickActionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Icon name="school" size={32} color={theme.colors.textInverse} />
                  <ThemedText variant="body2" color="inverse" weight="semibold" align="center">
                    Browse Courses
                  </ThemedText>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.quickActionCard}>
                <LinearGradient
                  colors={[theme.colors.success, theme.colors.info]}
                  style={styles.quickActionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Icon name="person" size={32} color={theme.colors.textInverse} />
                  <ThemedText variant="body2" color="inverse" weight="semibold" align="center">
                    Find Mentor
                  </ThemedText>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.quickActionCard}>
                <LinearGradient
                  colors={[theme.colors.warning, theme.colors.tertiary]}
                  style={styles.quickActionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Icon name="headphones" size={32} color={theme.colors.textInverse} />
                  <ThemedText variant="body2" color="inverse" weight="semibold" align="center">
                    Listen Podcasts
                  </ThemedText>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity style={styles.quickActionCard}>
                <LinearGradient
                  colors={[theme.colors.purple, theme.colors.pink]}
                  style={styles.quickActionGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                >
                  <Icon name="assignment" size={32} color={theme.colors.textInverse} />
                  <ThemedText variant="body2" color="inverse" weight="semibold" align="center">
                    View Assignments
                  </ThemedText>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingTop: 50,
    paddingBottom: 20,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {
    flex: 1,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  notificationButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 20,
  },
  searchSection: {
    marginBottom: 32,
  },
  searchCard: {
    marginBottom: 16,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  searchPlaceholder: {
    marginLeft: 12,
  },
  filtersContainer: {
    marginBottom: 8,
  },
  filtersContent: {
    paddingHorizontal: 4,
  },
  filterPill: {
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    marginHorizontal: 4,
  },
  statsSection: {
    marginBottom: 32,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
  },
  statContent: {
    alignItems: 'center',
  },
  statIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statText: {
    alignItems: 'center',
  },
  coursesSection: {
    marginBottom: 32,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  coursesList: {
    gap: 16,
  },
  courseCard: {
    marginBottom: 0,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  courseInfo: {
    flex: 1,
  },
  courseMeta: {
    alignItems: 'flex-end',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  courseProgress: {
    marginBottom: 16,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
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
  courseFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 12,
  },
  quickActionsSection: {
    marginBottom: 32,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  quickActionCard: {
    width: '47%',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  quickActionGradient: {
    padding: 20,
    alignItems: 'center',
    borderRadius: 16,
  },
});

export default DashboardScreen; 