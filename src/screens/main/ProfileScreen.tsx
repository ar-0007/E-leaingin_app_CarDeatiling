import React from 'react';
import { View, Text, ScrollView, Alert, Switch } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../../store';
import { logout } from '../../store/slices/authSlice';
import { toggleTheme } from '../../store/slices/themeSlice';
import Button from '../../components/common/Button';

const ProfileScreen: React.FC = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state: RootState) => state.theme.theme);
  const { isDarkMode } = useSelector((state: RootState) => state.theme);
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Logout', onPress: () => dispatch(logout()) },
      ]
    );
  };

  const containerStyle = {
    flex: 1,
    backgroundColor: theme.colors.background,
  };

  const contentStyle = {
    padding: theme.spacing.lg,
  };

  const titleStyle = {
    ...theme.typography.h2,
    color: theme.colors.text,
    marginBottom: theme.spacing.lg,
  };

  const cardStyle = {
    backgroundColor: theme.colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.small,
  };

  const cardTitleStyle = {
    ...theme.typography.h5,
    color: theme.colors.text,
    marginBottom: theme.spacing.sm,
  };

  const cardTextStyle = {
    ...theme.typography.body2,
    color: theme.colors.textSecondary,
  };

  return (
    <View style={containerStyle}>
      <ScrollView contentContainerStyle={contentStyle}>
        <Text style={titleStyle}>Profile</Text>

        <View style={cardStyle}>
          <Text style={cardTitleStyle}>User Information</Text>
          <Text style={cardTextStyle}>Name: {user?.name || 'N/A'}</Text>
          <Text style={cardTextStyle}>Email: {user?.email || 'N/A'}</Text>
        </View>

        <View style={cardStyle}>
          <Text style={cardTitleStyle}>Account Status</Text>
          <Text style={cardTextStyle}>
            Status: {user?.isBlocked ? 'Blocked' : 'Active'}
          </Text>
          <Text style={cardTextStyle}>
            Enrolled Courses: {user?.enrolledCourses.length || 0}
          </Text>
        </View>

        <View style={cardStyle}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <Text style={cardTitleStyle}>Dark Theme</Text>
            <Switch
              value={isDarkMode}
              onValueChange={() => dispatch(toggleTheme())}
              trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
              thumbColor={isDarkMode ? theme.colors.background : theme.colors.text}
            />
          </View>
        </View>

        <Button
          title="Logout"
          onPress={handleLogout}
          variant="outline"
          style={{ marginTop: theme.spacing.lg }}
        />
      </ScrollView>
    </View>
  );
};

export default ProfileScreen; 