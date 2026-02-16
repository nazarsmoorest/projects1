import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Platform, Dimensions } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Video } from 'expo-av';
import { Animated } from 'react-native';
import Svg, { Path } from 'react-native-svg';

const { width: SCREEN_WIDTH, height: SCREEN_HEIGHT } = Dimensions.get('window');

// Flowing heart component
function FlowingHeart({ delay = 0, startX, startY }) {
  const translateY = useRef(new Animated.Value(startY)).current;
  const translateX = useRef(new Animated.Value(startX)).current;
  const opacity = useRef(new Animated.Value(0)).current;
  const scale = useRef(new Animated.Value(0.5)).current;
  const rotate = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const startDelay = delay;
    const timer = setTimeout(() => {
      // Fade in
      Animated.timing(opacity, { toValue: 1, duration: 500, useNativeDriver: true }).start();
      Animated.timing(scale, { toValue: 1, duration: 500, useNativeDriver: true }).start();

      // Continuous flow animation
      Animated.loop(
        Animated.parallel([
          Animated.sequence([
            Animated.timing(translateY, {
              toValue: -SCREEN_HEIGHT - 100,
              duration: 8000 + Math.random() * 2000,
              useNativeDriver: true,
            }),
            Animated.timing(translateY, {
              toValue: startY,
              duration: 0,
              useNativeDriver: true,
            }),
          ]),
          Animated.loop(
            Animated.sequence([
              Animated.timing(translateX, {
                toValue: startX + (Math.random() * 60 - 30),
                duration: 3000,
                useNativeDriver: true,
              }),
              Animated.timing(translateX, {
                toValue: startX - (Math.random() * 60 - 30),
                duration: 3000,
                useNativeDriver: true,
              }),
            ])
          ),
          Animated.loop(
            Animated.sequence([
              Animated.timing(rotate, {
                toValue: 1,
                duration: 4000,
                useNativeDriver: true,
              }),
              Animated.timing(rotate, {
                toValue: 0,
                duration: 4000,
                useNativeDriver: true,
              }),
            ])
          ),
        ])
      ).start();
    }, startDelay);

    return () => clearTimeout(timer);
  }, []);

  const rotation = rotate.interpolate({
    inputRange: [0, 1],
    outputRange: ['-15deg', '15deg'],
  });

  const size = 20 + Math.random() * 15;

  return (
    <Animated.View
      style={[
        styles.heartContainer,
        {
          transform: [
            { translateX },
            { translateY },
            { scale },
            { rotate: rotation },
          ],
          opacity,
        },
      ]}
    >
      <Svg width={size} height={size} viewBox="0 0 24 24">
        <Path
          d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"
          fill="#E53935"
          stroke="#B71C1C"
          strokeWidth={0.5}
        />
      </Svg>
    </Animated.View>
  );
}

export default function HomeScreen({ navigation }) {
  const videoRef = useRef(null);

  useEffect(() => {
    // Start video playback
    if (videoRef.current) {
      videoRef.current.playAsync();
    }
  }, []);

  // Generate flowing hearts
  const hearts = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    delay: i * 500,
    startX: Math.random() * SCREEN_WIDTH,
    startY: SCREEN_HEIGHT + 50 + Math.random() * 100,
  }));

  return (
    <View style={styles.container}>
      {/* Video Background */}
      {/* To use your own video:
          Option 1: Remote URL - Replace the uri below with your video URL
          Option 2: Local file - Use require('./path/to/video.mp4') instead of uri
          Example: source={require('./assets/video.mp4')}
      */}
      <Video
        ref={videoRef}
        source={{
          uri: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4', // Replace with your video URL or use require() for local file
        }}
        style={styles.video}
        shouldPlay
        isLooping
        isMuted
        resizeMode="cover"
        onError={(error) => {
          console.log('Video error:', error);
        }}
      />

      {/* Overlay gradient for better text visibility */}
      <LinearGradient
        colors={['rgba(255,254,247,0.3)', 'rgba(255,249,196,0.4)', 'rgba(255,248,225,0.3)']}
        style={styles.overlay}
      />

      {/* Flowing Hearts */}
      <View style={styles.heartsLayer} pointerEvents="none">
        {hearts.map((heart) => (
          <FlowingHeart
            key={heart.id}
            delay={heart.delay}
            startX={heart.startX}
            startY={heart.startY}
          />
        ))}
      </View>

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.header}>Are you Nazar's girlfriend?</Text>
        <View style={styles.buttons}>
          <TouchableOpacity
            style={styles.buttonWrap}
            onPress={() => navigation.navigate('YesResult')}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#D4AF37', '#B8860B', '#8B4513', '#A52A2A', '#8B0000']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradient}
            >
              <Text style={styles.buttonText}>Yes</Text>
            </LinearGradient>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.buttonWrap}
            onPress={() => navigation.navigate('NoResult')}
            activeOpacity={0.85}
          >
            <LinearGradient
              colors={['#D4AF37', '#B8860B', '#8B4513', '#A52A2A', '#8B0000']}
              start={{ x: 1, y: 0 }}
              end={{ x: 0, y: 1 }}
              style={styles.gradient}
            >
              <Text style={styles.buttonText}>No</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  video: {
    position: 'absolute',
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    width: SCREEN_WIDTH,
    height: SCREEN_HEIGHT,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1,
  },
  heartsLayer: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 2,
  },
  heartContainer: {
    position: 'absolute',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
    zIndex: 3,
  },
  header: {
    fontSize: 26,
    fontWeight: '700',
    color: '#2c2c2c',
    textAlign: 'center',
    marginBottom: 48,
    paddingHorizontal: 16,
    textShadowColor: 'rgba(255,255,255,0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 3,
  },
  buttons: {
    width: '100%',
    maxWidth: 280,
    gap: 20,
  },
  buttonWrap: {
    borderRadius: 14,
    overflow: 'hidden',
    ...Platform.select({
      web: { boxShadow: '0 4px 14px rgba(212, 175, 55, 0.35)' },
      default: { elevation: 8, shadowColor: '#D4AF37', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35, shadowRadius: 8 },
    }),
  },
  gradient: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 14,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
    textShadowColor: 'rgba(0,0,0,0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
});
