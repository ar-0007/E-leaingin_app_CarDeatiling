import React, { useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../../store';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';

const { width } = Dimensions.get('window');

interface TabBarProps {
  state: any;
  descriptors: any;
  navigation: any;
}

const CustomTabBar: React.FC<TabBarProps> = ({ state, descriptors, navigation }) => {
  const theme = useSelector((state: RootState) => state.theme.theme);
  const animatedValues = state.routes.map(() => new Animated.Value(0));
  const scaleValues = state.routes.map(() => new Animated.Value(1));

  const tabConfig = [
    { name: 'Dashboard', icon: 'home', label: 'Home' },
    { name: 'Courses', icon: 'book', label: 'Courses' },
    { name: 'Mentorship', icon: 'mail', label: 'Inbox' },
    { name: 'Profile', icon: 'person', label: 'Profile' },
  ];

  const handleTabPress = (route: any, index: number) => {
    const event = navigation.emit({
      type: 'tabPress',
      target: route.key,
      canPreventDefault: true,
    });

    if (!event.defaultPrevented) {
      navigation.navigate(route.name);
      
      // Enhanced animation sequence
      Animated.sequence([
        // Scale down
        Animated.timing(scaleValues[index], {
          toValue: 0.8,
          duration: 100,
          useNativeDriver: true,
        }),
        // Scale up with bounce
        Animated.spring(scaleValues[index], {
          toValue: 1.1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
        // Return to normal
        Animated.timing(scaleValues[index], {
          toValue: 1,
          duration: 150,
          useNativeDriver: true,
        }),
      ]).start();

      // Animate other tabs
      state.routes.forEach((_: any, i: number) => {
        if (i !== index) {
          Animated.timing(animatedValues[i], {
            toValue: 0,
            duration: 200,
            useNativeDriver: true,
          }).start();
        }
      });
    }
  };

  const renderTab = (route: any, index: number) => {
    const { options } = descriptors[route.key];
    const isFocused = state.index === index;
    const tabConfigItem = tabConfig.find(tab => tab.name === route.name);

    const scale = scaleValues[index];
    const opacity = animatedValues[index].interpolate({
      inputRange: [0, 1],
      outputRange: [0.6, 1],
    });

    return (
      <TouchableOpacity
        key={route.key}
        style={styles.tabButton}
        onPress={() => handleTabPress(route, index)}
        activeOpacity={0.9}
      >
        <Animated.View
          style={[
            styles.tabContent,
            {
              transform: [{ scale }],
              opacity,
            },
          ]}
        >
          {isFocused ? (
            <View style={styles.activeTabContainer}>
              <View style={styles.activeIconContainer}>
                <Icon name={tabConfigItem?.icon} size={24} color="#2196F3" />
              </View>
              <Text style={[styles.activeLabel, { color: '#2196F3' }]}>
                {tabConfigItem?.label}
              </Text>
            </View>
          ) : (
            <View style={styles.inactiveTabContainer}>
              <View style={styles.inactiveIconContainer}>
                <Icon name={tabConfigItem?.icon} size={24} color="#666666" />
              </View>
              <Text style={[styles.inactiveLabel, { color: '#666666' }]}>
                {tabConfigItem?.label}
              </Text>
            </View>
          )}
        </Animated.View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.tabBarContainer}>
        {state.routes.map(renderTab)}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: '#000000',
    borderTopWidth: 1,
    borderTopColor: '#333333',
  },
  tabBarContainer: {
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  activeTabContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveTabContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  inactiveIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  activeIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  inactiveIcon: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeLabel: {
    fontSize: 10,
    fontWeight: '600',
    marginTop: 2,
  },
  inactiveLabel: {
    fontSize: 10,
    fontWeight: '400',
    marginTop: 2,
  },
  activeUnderline: {
    width: 20,
    height: 2,
    backgroundColor: '#FF6B35',
    borderRadius: 1,
    marginTop: 2,
  },
});

export default CustomTabBar; 