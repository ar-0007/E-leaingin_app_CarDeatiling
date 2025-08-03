import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import Button from '../../components/common/Button';

const MentorshipScreen: React.FC = () => {
  const theme = useSelector((state: RootState) => state.theme.theme);
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  // Mock data
  const mockSlots = [
    { id: '1', date: '2024-01-15', time: '10:00 AM', available: true },
    { id: '2', date: '2024-01-15', time: '2:00 PM', available: true },
    { id: '3', date: '2024-01-16', time: '11:00 AM', available: false },
    { id: '4', date: '2024-01-16', time: '3:00 PM', available: true },
  ];

  const mockBookedSessions = [
    {
      id: '1',
      date: '2024-01-10',
      time: '2:00 PM',
      mentor: 'John Smith',
      topic: 'Paint Correction Techniques',
      status: 'confirmed',
    },
  ];

  const handleBookSession = (slotId: string) => {
    Alert.alert(
      'Book Session',
      'Are you sure you want to book this mentorship session?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Book', onPress: () => {
          Alert.alert('Success', 'Session booked successfully!');
        }},
      ]
    );
  };

  const renderTimeSlot = (slot: any) => (
    <TouchableOpacity
      key={slot.id}
      style={[
        styles.timeSlot,
        {
          backgroundColor: slot.available ? theme.colors.card : theme.colors.border,
          opacity: slot.available ? 1 : 0.5,
        },
      ]}
      onPress={() => slot.available && handleBookSession(slot.id)}
      disabled={!slot.available}
    >
      <Text style={[styles.timeText, { color: theme.colors.text }]}>
        {slot.time}
      </Text>
      <Text style={[styles.availabilityText, { color: theme.colors.textSecondary }]}>
        {slot.available ? 'Available' : 'Booked'}
      </Text>
    </TouchableOpacity>
  );

  const renderBookedSession = (session: any) => (
    <View key={session.id} style={[styles.sessionCard, { backgroundColor: theme.colors.card }]}>
      <View style={styles.sessionHeader}>
        <Text style={[styles.sessionDate, { color: theme.colors.text }]}>
          {session.date} at {session.time}
        </Text>
        <View style={[styles.statusBadge, { backgroundColor: theme.colors.success }]}>
          <Text style={[styles.statusText, { color: theme.colors.background }]}>
            {session.status}
          </Text>
        </View>
      </View>
      
      <Text style={[styles.mentorName, { color: theme.colors.text }]}>
        Mentor: {session.mentor}
      </Text>
      <Text style={[styles.sessionTopic, { color: theme.colors.textSecondary }]}>
        Topic: {session.topic}
      </Text>
      
      <Button
        title="Join Meeting"
        onPress={() => Alert.alert('Join Meeting', 'Opening Zoom meeting...')}
        style={{ marginTop: 12 }}
      />
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Available Slots */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Available Sessions
          </Text>
          <Text style={[styles.sectionSubtitle, { color: theme.colors.textSecondary }]}>
            Book a one-on-one session with our expert mentors
          </Text>
          
          <View style={styles.slotsGrid}>
            {mockSlots.map(renderTimeSlot)}
          </View>
        </View>

        {/* Booked Sessions */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>
            Your Sessions
          </Text>
          
          {mockBookedSessions.length > 0 ? (
            mockBookedSessions.map(renderBookedSession)
          ) : (
            <View style={styles.emptyState}>
              <Text style={[styles.emptyStateText, { color: theme.colors.textSecondary }]}>
                No booked sessions yet.
              </Text>
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    padding: 20,
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  sectionSubtitle: {
    fontSize: 14,
    marginBottom: 16,
  },
  slotsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  timeSlot: {
    width: '47%',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  timeText: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  availabilityText: {
    fontSize: 12,
  },
  sessionCard: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sessionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sessionDate: {
    fontSize: 16,
    fontWeight: '600',
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  mentorName: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 4,
  },
  sessionTopic: {
    fontSize: 14,
  },
  emptyState: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyStateText: {
    fontSize: 16,
    textAlign: 'center',
  },
});

export default MentorshipScreen; 