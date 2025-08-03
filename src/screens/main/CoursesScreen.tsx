import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Image,
  Alert,
  Animated,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import Button from '../../components/common/Button';
import LinearGradient from 'react-native-linear-gradient';
import GlassCard from '../../components/common/GlassCard';
import Icon from 'react-native-vector-icons/MaterialIcons';

const CoursesScreen: React.FC = () => {
  const theme = useSelector((state: RootState) => state.theme.theme);
  const [selectedFilter, setSelectedFilter] = useState('all');
  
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

  // Mock courses data - replace with API data later
  const mockCourses = [
    {
      id: '1',
      title: 'Basic Car Washing Techniques',
      description: 'Learn the fundamentals of proper car washing and detailing.',
      duration: '4 hours',
      lessons: 12,
      level: 'Beginner',
      price: '$99',
      image: require('../../assets/logo.png'),
      isEnrolled: true,
      progress: 75,
    },
    {
      id: '2',
      title: 'Advanced Paint Correction',
      description: 'Master the art of paint correction and restoration.',
      duration: '6 hours',
      lessons: 18,
      level: 'Advanced',
      price: '$199',
      image: require('../../assets/logo.png'),
      isEnrolled: false,
      progress: 0,
    },
    {
      id: '3',
      title: 'Interior Detailing Mastery',
      description: 'Complete guide to interior cleaning and detailing.',
      duration: '5 hours',
      lessons: 15,
      level: 'Intermediate',
      price: '$149',
      image: require('../../assets/logo.png'),
      isEnrolled: true,
      progress: 30,
    },
    {
      id: '4',
      title: 'Ceramic Coating Application',
      description: 'Learn professional ceramic coating techniques.',
      duration: '8 hours',
      lessons: 24,
      level: 'Advanced',
      price: '$299',
      image: require('../../assets/logo.png'),
      isEnrolled: false,
      progress: 0,
    },
  ];

  const filters = [
    { key: 'all', label: 'All Courses' },
    { key: 'enrolled', label: 'Enrolled' },
    { key: 'beginner', label: 'Beginner' },
    { key: 'advanced', label: 'Advanced' },
  ];

  const filteredCourses = mockCourses.filter(course => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'enrolled') return course.isEnrolled;
    if (selectedFilter === 'beginner') return course.level === 'Beginner';
    if (selectedFilter === 'advanced') return course.level === 'Advanced';
    return true;
  });

  const handleEnroll = (courseId: string) => {
    Alert.alert(
      'Enroll in Course',
      'Your enrollment request will be sent to admin for approval.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Enroll', onPress: () => {
          // TODO: Implement enrollment API call
          Alert.alert('Success', 'Enrollment request sent successfully!');
        }},
      ]
    );
  };

  const handleContinue = (courseId: string) => {
    // TODO: Navigate to course content
    Alert.alert('Continue Learning', 'Opening course content...');
  };

  const renderFilterButton = (filter: any) => (
    <TouchableOpacity
      key={filter.key}
      style={styles.filterButton}
      onPress={() => setSelectedFilter(filter.key)}
      activeOpacity={0.8}
    >
      {selectedFilter === filter.key ? (
        <LinearGradient
          colors={['#FF6B35', '#FF8C42']}
          style={styles.filterButtonGradient}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
        >
          <Text style={[styles.filterButtonText, { color: '#FFFFFF' }]}>
            {filter.label}
          </Text>
        </LinearGradient>
      ) : (
        <View style={[styles.filterButtonPlain, { backgroundColor: theme.colors.glass }]}>
          <Text style={[styles.filterButtonText, { color: theme.colors.text }]}>
            {filter.label}
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );

  const renderCourseCard = (course: any) => (
    <GlassCard key={course.id} style={styles.courseCard}>
      <View style={styles.courseLayout}>
        <Image source={course.image} style={styles.courseImage} />
        
        <View style={styles.courseContent}>
          <View style={styles.courseHeader}>
            <Text style={[styles.courseTitle, { color: theme.colors.text }]}>
              {course.title}
            </Text>
            <LinearGradient
              colors={['#FF6B35', '#FF8C42']}
              style={styles.levelBadge}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={[styles.levelText, { color: '#FFFFFF' }]}>
                {course.level}
              </Text>
            </LinearGradient>
          </View>

          <Text style={[styles.courseDescription, { color: theme.colors.textSecondary }]}>
            {course.description}
          </Text>

          <View style={styles.courseStats}>
            <View style={styles.statItem}>
              <Icon name="schedule" size={16} color={theme.colors.primary} />
              <Text style={[styles.courseStat, { color: theme.colors.textSecondary }]}>
                {course.duration}
              </Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="book" size={16} color={theme.colors.primary} />
              <Text style={[styles.courseStat, { color: theme.colors.textSecondary }]}>
                {course.lessons} lessons
              </Text>
            </View>
            <Text style={[styles.coursePrice, { color: theme.colors.primary }]}>
              {course.price}
            </Text>
          </View>

          {course.isEnrolled && (
            <View style={styles.progressContainer}>
              <Text style={[styles.progressText, { color: theme.colors.textSecondary }]}>
                {course.progress}% Complete
              </Text>
              <View style={[styles.progressBar, { backgroundColor: theme.colors.border }]}>
                <LinearGradient
                  colors={['#FF6B35', '#FF8C42']}
                  style={[
                    styles.progressFill,
                    { width: `${course.progress}%` },
                  ]}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                />
              </View>
            </View>
          )}

          <View style={styles.actionContainer}>
            {course.isEnrolled ? (
              <LinearGradient
                colors={['#4ECDC4', '#44A08D']}
                style={styles.actionButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <TouchableOpacity
                  onPress={() => handleContinue(course.id)}
                  style={styles.buttonTouchable}
                >
                  <Text style={[styles.buttonText, { color: '#FFFFFF' }]}>
                    Continue Learning
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            ) : (
              <LinearGradient
                colors={['#FF6B35', '#FF8C42']}
                style={styles.actionButton}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
              >
                <TouchableOpacity
                  onPress={() => handleEnroll(course.id)}
                  style={styles.buttonTouchable}
                >
                  <Text style={[styles.buttonText, { color: '#FFFFFF' }]}>
                    Enroll Now
                  </Text>
                </TouchableOpacity>
              </LinearGradient>
            )}
          </View>
        </View>
      </View>
    </GlassCard>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <LinearGradient
        colors={theme.colors.background === '#FAFAFA' 
          ? ['#FAFAFA', '#F0F0F0'] 
          : ['#0A0A0A', '#1A1A1A']
        }
        style={styles.backgroundGradient}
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
          {/* Filters */}
          <View style={styles.filtersContainer}>
            <ScrollView 
              horizontal 
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.filtersScroll}
            >
              {filters.map(renderFilterButton)}
            </ScrollView>
          </View>

          {/* Courses List */}
          <ScrollView 
            style={styles.coursesList}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.coursesContent}
          >
            {filteredCourses.length > 0 ? (
              filteredCourses.map(renderCourseCard)
            ) : (
              <View style={styles.emptyState}>
                <Text style={[styles.emptyStateText, { color: theme.colors.textSecondary }]}>
                  No courses found for the selected filter.
                </Text>
              </View>
            )}
          </ScrollView>
        </Animated.View>
      </LinearGradient>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  backgroundGradient: {
    flex: 1,
  },
  content: {
    flex: 1,
    paddingBottom: 120, // Space for floating tab bar
  },
  filtersContainer: {
    paddingVertical: 20,
    paddingHorizontal: 20,
  },
  filtersScroll: {
    gap: 12,
  },
  filterButton: {
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  filterButtonGradient: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  filterButtonPlain: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    textAlign: 'center',
  },
  coursesList: {
    flex: 1,
  },
  coursesContent: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  courseCard: {
    marginBottom: 20,
  },
  courseLayout: {
    flexDirection: 'row',
  },
  courseImage: {
    width: 80,
    height: 80,
    borderRadius: 15,
    marginRight: 16,
  },
  courseContent: {
    flex: 1,
  },
  courseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 12,
    lineHeight: 24,
  },
  levelBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  levelText: {
    fontSize: 12,
    fontWeight: '600',
  },
  courseDescription: {
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  courseStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statIcon: {
    marginRight: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
  courseStat: {
    fontSize: 12,
  },
  coursePrice: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  progressContainer: {
    marginBottom: 16,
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
  actionContainer: {
    marginTop: 8,
  },
  actionButton: {
    borderRadius: 12,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  buttonTouchable: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 60,
  },
  emptyStateText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default CoursesScreen; 