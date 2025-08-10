import React, { useState, useRef } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Modal,
  Dimensions,
  StatusBar,
  Platform,
  Share,
  ActivityIndicator,
} from 'react-native';
import Video from 'react-native-video';
import Icon from 'react-native-vector-icons/MaterialIcons';
import ThemedText from './common/ThemedText';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
import { useCustomDialog } from '../hooks/useCustomDialog';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface VideoPlayerProps {
  visible: boolean;
  videoUrl: string;
  title: string;
  onClose: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({
  visible,
  videoUrl,
  title,
  onClose,
}) => {
  const theme = useSelector((state: RootState) => state.theme.theme);
  const { showDialog, DialogComponent } = useCustomDialog();
  const videoRef = useRef<Video>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showControls, setShowControls] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleVideoLoad = (data: any) => {
    setDuration(data.duration);
    setIsLoading(false);
  };

  const handleVideoProgress = (data: any) => {
    setCurrentTime(data.currentTime);
  };

  const handleVideoError = (error: any) => {
    setIsLoading(false);
    showDialog({
      title: 'Video Error',
      message: 'Failed to load video. Please try again later.',
      type: 'error'
    });
  };

  const toggleControls = () => {
    setShowControls(!showControls);
    // Auto-hide controls after 3 seconds
    if (!showControls) {
      setTimeout(() => setShowControls(false), 3000);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleSeek = (value: number) => {
    const seekTime = (value / 100) * duration;
    videoRef.current?.seek(seekTime);
    setCurrentTime(seekTime);
  };

  const handleShareVideo = async () => {
    try {
      await Share.share({
        message: `Check out this video: ${title}\n${videoUrl}`,
        title: title,
      });
    } catch (error) {
      showDialog({
        title: 'Error',
        message: 'Failed to share video link.',
        type: 'error'
      });
    }
  };

  const handleClose = () => {
    setIsPlaying(false);
    setCurrentTime(0);
    setIsLoading(true);
    setShowControls(true);
    onClose();
  };

  if (!visible) return null;

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="fullScreen"
      statusBarTranslucent
    >
      <StatusBar hidden />
      <View style={[styles.container, { backgroundColor: '#000' }]}>
        {/* Video Player */}
        <TouchableOpacity 
          style={styles.videoContainer} 
          activeOpacity={1} 
          onPress={toggleControls}
        >
          <Video
            ref={videoRef}
            source={{ uri: videoUrl }}
            style={styles.video}
            resizeMode="contain"
            paused={!isPlaying}
            onLoad={handleVideoLoad}
            onProgress={handleVideoProgress}
            onError={handleVideoError}
            controls={false}
            repeat={false}
          />
          
          {/* Loading Indicator */}
          {isLoading && (
            <View style={styles.loadingOverlay}>
              <ActivityIndicator size="large" color="#fff" />
              <ThemedText variant="body1" color="inverse" style={{ marginTop: 10 }}>
                Loading video...
              </ThemedText>
            </View>
          )}

          {/* Controls Overlay */}
          {showControls && (
            <View style={styles.controlsOverlay}>
              {/* Top Bar */}
              <View style={styles.topBar}>
                <TouchableOpacity style={styles.closeButton} onPress={handleClose}>
                  <Icon name="close" size={24} color="#fff" />
                </TouchableOpacity>
                <ThemedText variant="h5" color="inverse" weight="bold" numberOfLines={1} style={styles.title}>
                  {title}
                </ThemedText>
                <TouchableOpacity style={styles.shareButton} onPress={handleShareVideo}>
                  <Icon name="share" size={24} color="#fff" />
                </TouchableOpacity>
              </View>

              {/* Center Play Button */}
              {(!isPlaying || isLoading) && (
                <TouchableOpacity style={styles.centerPlayButton} onPress={handlePlayPause}>
                  <Icon name={isPlaying ? "pause" : "play-arrow"} size={48} color="#fff" />
                </TouchableOpacity>
              )}

              {/* Bottom Controls */}
              <View style={styles.bottomControls}>
                <TouchableOpacity style={styles.playPauseButton} onPress={handlePlayPause}>
                  <Icon name={isPlaying ? "pause" : "play-arrow"} size={24} color="#fff" />
                </TouchableOpacity>
                
                {/* Progress Bar */}
                <View style={styles.progressContainer}>
                  <ThemedText variant="caption" color="inverse" style={styles.timeText}>
                    {formatTime(currentTime)}
                  </ThemedText>
                  <View style={styles.progressBar}>
                    <View 
                      style={[
                        styles.progressFill, 
                        { width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }
                      ]} 
                    />
                    <TouchableOpacity 
                      style={[
                        styles.progressThumb, 
                        { left: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }
                      ]}
                      onPress={(e) => {
                        const { locationX } = e.nativeEvent;
                        const progressBarWidth = 200; // Approximate width
                        const percentage = (locationX / progressBarWidth) * 100;
                        handleSeek(percentage);
                      }}
                    />
                  </View>
                  <ThemedText variant="caption" color="inverse" style={styles.timeText}>
                    {formatTime(duration)}
                  </ThemedText>
                </View>
                
                <TouchableOpacity style={styles.shareButton} onPress={handleShareVideo}>
                  <Icon name="share" size={24} color="#fff" />
                </TouchableOpacity>
              </View>
            </View>
          )}
        </TouchableOpacity>
      </View>
      <DialogComponent />
    </Modal>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoContainer: {
    width: screenWidth,
    height: screenHeight,
    position: 'relative',
    justifyContent: 'center',
  },
  video: {
    width: '100%',
    height: '100%',
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.7)',
  },
  controlsOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'space-between',
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: Platform.OS === 'ios' ? 50 : 20,
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  closeButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  shareButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    marginHorizontal: 20,
  },
  centerPlayButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
  },
  bottomControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingBottom: Platform.OS === 'ios' ? 40 : 20,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  playPauseButton: {
    padding: 10,
  },
  progressContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 15,
  },
  timeText: {
    minWidth: 40,
    textAlign: 'center',
  },
  progressBar: {
    flex: 1,
    height: 4,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
    marginHorizontal: 10,
    position: 'relative',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 2,
  },
  progressThumb: {
    position: 'absolute',
    top: -6,
    width: 16,
    height: 16,
    backgroundColor: '#fff',
    borderRadius: 8,
    marginLeft: -8,
  },
});

export default VideoPlayer;
