import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, TouchableOpacity, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, G } from 'react-native-svg';

// Red pulsing hearts
function PulsingHeart({ size = 24, style, delay = 0 }) {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.9)).current;
  useEffect(() => {
    const startDelay = delay;
    const timer = setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.parallel([
            Animated.timing(scale, { toValue: 1.25, duration: 600, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 1, duration: 600, useNativeDriver: true }),
          ]),
          Animated.parallel([
            Animated.timing(scale, { toValue: 0.92, duration: 600, useNativeDriver: true }),
            Animated.timing(opacity, { toValue: 0.75, duration: 600, useNativeDriver: true }),
          ]),
        ])
      ).start();
    }, startDelay);
    return () => clearTimeout(timer);
  }, [delay]);
  return (
    <Animated.View style={[styles.heartWrap, style, { transform: [{ scale }], opacity }]}>
      <Svg width={size} height={size} viewBox="0 0 24 24" style={styles.heartSvg}>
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

function FlowerLine({ delay, duration, reverse }) {
  const anim = useRef(new Animated.Value(0)).current;
  const entrance = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(entrance, { toValue: 1, duration: 800, useNativeDriver: true }).start();
    const a = Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0, duration, useNativeDriver: true }),
      ])
    );
    a.start();
    return () => a.stop();
  }, []);
  const rotate = anim.interpolate({ inputRange: [0, 1], outputRange: reverse ? ['0deg', '-360deg'] : ['0deg', '360deg'] });
  const scale = anim.interpolate({ inputRange: [0, 0.5, 1], outputRange: [0.88, 1.2, 0.88] });
  const opacity = anim.interpolate({ inputRange: [0, 0.3, 0.7, 1], outputRange: [0.5, 1, 1, 0.5] });
  const enterScale = entrance.interpolate({ inputRange: [0, 1], outputRange: [0.3, 1] });
  const enterOpacity = entrance.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });
  return (
    <Animated.View style={[styles.lineWrap, { transform: [{ rotate }, { scale: Animated.multiply(scale, enterScale) }], opacity: Animated.multiply(opacity, enterOpacity) }]}>
      <Svg width={120} height={120} viewBox="0 0 100 100" style={styles.svg}>
        <G stroke="#e8b4b8" strokeWidth="1.5" fill="none">
          <Path d="M50 20 Q70 40 50 50 Q30 40 50 20" />
          <Path d="M50 80 Q30 60 50 50 Q70 60 50 80" />
          <Path d="M20 50 Q40 30 50 50 Q40 70 20 50" />
          <Path d="M80 50 Q60 70 50 50 Q60 30 80 50" />
          <Path d="M35 35 Q55 35 50 50 Q35 55 35 35" />
          <Path d="M65 35 Q45 35 50 50 Q65 55 65 35" />
          <Path d="M65 65 Q45 65 50 50 Q65 45 65 65" />
          <Path d="M35 65 Q55 65 50 50 Q35 45 35 65" />
        </G>
      </Svg>
    </Animated.View>
  );
}

function FloatingLine({ delay, style }) {
  const move = useRef(new Animated.Value(0)).current;
  const rot = useRef(new Animated.Value(0)).current;
  const entrance = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.timing(entrance, { toValue: 1, duration: 600 + delay, useNativeDriver: true }).start();
    const duration = 3000 + delay;
    Animated.loop(
      Animated.sequence([
        Animated.timing(move, { toValue: 1, duration, useNativeDriver: true }),
        Animated.timing(move, { toValue: 0, duration, useNativeDriver: true }),
      ])
    ).start();
    Animated.loop(
      Animated.sequence([
        Animated.timing(rot, { toValue: 1, duration: 5000, useNativeDriver: true }),
        Animated.timing(rot, { toValue: 0, duration: 5000, useNativeDriver: true }),
      ])
    ).start();
  }, [delay]);
  const translateY = move.interpolate({ inputRange: [0, 1], outputRange: [0, 28] });
  const translateX = move.interpolate({ inputRange: [0, 1], outputRange: [0, 18] });
  const rotate = rot.interpolate({ inputRange: [0, 1], outputRange: ['0deg', '360deg'] });
  const enterOpacity = entrance.interpolate({ inputRange: [0, 1], outputRange: [0, 1] });
  return (
    <Animated.View style={[styles.floatingLine, style, { transform: [{ translateX }, { translateY }, { rotate }], opacity: enterOpacity }]}>
      <Svg width={60} height={8} viewBox="0 0 60 8">
        <Path d="M0 4 Q15 0 30 4 T60 4" stroke="#d4a5a5" strokeWidth="2" fill="none" />
      </Svg>
    </Animated.View>
  );
}

export default function YesResultScreen({ navigation }) {
  const messageScale = useRef(new Animated.Value(0.5)).current;
  const messageOpacity = useRef(new Animated.Value(0)).current;
  const messagePulse = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.spring(messageScale, { toValue: 1, useNativeDriver: true, friction: 8, tension: 40 }),
      Animated.timing(messageOpacity, { toValue: 1, duration: 900, useNativeDriver: true }),
    ]).start();
    // Gentle continuous pulse on message
    Animated.loop(
      Animated.sequence([
        Animated.timing(messagePulse, { toValue: 1.04, duration: 1200, useNativeDriver: true }),
        Animated.timing(messagePulse, { toValue: 0.98, duration: 1200, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.linesLayer} pointerEvents="none">
        <View style={[styles.abs, { top: '15%', left: '5%' }]}><FlowerLine delay={0} duration={8000} reverse={false} /></View>
        <View style={[styles.abs, { top: '20%', right: '10%' }]}><FlowerLine delay={200} duration={10000} reverse={true} /></View>
        <View style={[styles.abs, { bottom: '25%', left: '8%' }]}><FlowerLine delay={400} duration={9000} reverse={false} /></View>
        <View style={[styles.abs, { bottom: '30%', right: '5%' }]}><FlowerLine delay={600} duration={11000} reverse={true} /></View>
        <View style={[styles.abs, { top: '45%', left: '2%' }]}><FlowerLine delay={300} duration={9500} reverse={true} /></View>
        <View style={[styles.abs, { top: '50%', right: '3%' }]}><FlowerLine delay={500} duration={8500} reverse={false} /></View>
        <FloatingLine delay={0} style={{ position: 'absolute', top: '18%', left: '20%' }} />
        <FloatingLine delay={400} style={{ position: 'absolute', top: '70%', right: '15%' }} />
        <FloatingLine delay={800} style={{ position: 'absolute', bottom: '40%', left: '25%' }} />
      </View>

      {/* Red pulsing hearts */}
      <View style={styles.heartsLayer} pointerEvents="none">
        <PulsingHeart size={28} delay={0} style={[styles.abs, { top: '12%', right: '18%' }]} />
        <PulsingHeart size={20} delay={150} style={[styles.abs, { top: '25%', left: '12%' }]} />
        <PulsingHeart size={32} delay={300} style={[styles.abs, { top: '38%', right: '8%' }]} />
        <PulsingHeart size={22} delay={100} style={[styles.abs, { bottom: '35%', left: '15%' }]} />
        <PulsingHeart size={26} delay={250} style={[styles.abs, { bottom: '22%', right: '20%' }]} />
        <PulsingHeart size={18} delay={400} style={[styles.abs, { bottom: '45%', right: '12%' }]} />
        <PulsingHeart size={24} delay={50} style={[styles.abs, { top: '55%', left: '10%' }]} />
        <PulsingHeart size={20} delay={200} style={[styles.abs, { top: '8%', left: '22%' }]} />
        <PulsingHeart size={30} delay={350} style={[styles.abs, { bottom: '15%', left: '8%' }]} />
      </View>

      <View style={styles.messageBlock}>
        <Animated.Text
          style={[
            styles.message,
            {
              opacity: Animated.multiply(messageOpacity, messagePulse),
              transform: [
                { scale: Animated.multiply(messageScale, messagePulse) },
              ],
            },
          ]}
        >
          Then he loves you very much
        </Animated.Text>
        <TouchableOpacity
          style={styles.confirmButtonWrap}
          onPress={() => navigation.navigate('ValentinesWishes')}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={['#D4AF37', '#B8860B', '#A52A2A', '#8B0000']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.confirmButton}
          >
            <Text style={styles.confirmButtonText}>Confirm you are Sonia Ispanka</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  linesLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  heartsLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  abs: {
    position: 'absolute',
  },
  lineWrap: {
    position: 'absolute',
  },
  svg: {
    opacity: 0.9,
  },
  floatingLine: {
    position: 'absolute',
  },
  heartWrap: {
    position: 'absolute',
  },
  heartSvg: {},
  messageBlock: {
    zIndex: 10,
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  message: {
    fontSize: 26,
    fontWeight: '700',
    color: '#f5e6e6',
    textAlign: 'center',
    marginBottom: 28,
  },
  confirmButtonWrap: {
    borderRadius: 14,
    overflow: 'hidden',
    ...Platform.select({
      web: { boxShadow: '0 4px 14px rgba(212, 175, 55, 0.4)' },
      default: { elevation: 8, shadowColor: '#D4AF37', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.4, shadowRadius: 8 },
    }),
  },
  confirmButton: {
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 14,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
});
