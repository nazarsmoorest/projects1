import React, { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Animated, ScrollView } from 'react-native';
import Svg, { Path } from 'react-native-svg';

function SmallHeart({ style, delay = 0 }) {
  const scale = useRef(new Animated.Value(1)).current;
  const opacity = useRef(new Animated.Value(0.8)).current;
  useEffect(() => {
    const t = setTimeout(() => {
      Animated.loop(
        Animated.sequence([
          Animated.timing(scale, { toValue: 1.2, duration: 800, useNativeDriver: true }),
          Animated.timing(scale, { toValue: 0.95, duration: 800, useNativeDriver: true }),
        ])
      ).start();
    }, delay);
    return () => clearTimeout(t);
  }, [delay]);
  return (
    <Animated.View style={[style, { transform: [{ scale }], opacity }]}>
      <Svg width={20} height={20} viewBox="0 0 24 24">
        <Path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" fill="#E53935" />
      </Svg>
    </Animated.View>
  );
}

const WISHES = [
  'Happy Valentine’s Day, Sonia. You make every day brighter.',
  'With you, every moment feels like a gift. Thank you for being you.',
  'Here’s to more laughter, hugs, and love with you.',
  'You are loved more than words can say.',
  'To the one who has my heart — happy Valentine’s Day.',
];

export default function ValentinesWishesScreen() {
  const fade = useRef(new Animated.Value(0)).current;
  const slide = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fade, { toValue: 1, duration: 700, useNativeDriver: true }),
      Animated.timing(slide, { toValue: 0, duration: 700, useNativeDriver: true }),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <SmallHeart style={[styles.deco, { top: 40, left: 20 }]} delay={0} />
      <SmallHeart style={[styles.deco, { top: 60, right: 24 }]} delay={200} />
      <SmallHeart style={[styles.deco, { bottom: 100, left: 16 }]} delay={100} />
      <SmallHeart style={[styles.deco, { bottom: 80, right: 20 }]} delay={300} />

      <Animated.View style={[styles.content, { opacity: fade, transform: [{ translateY: slide }] }]}>
        <Text style={styles.title}>Valentine’s Wishes</Text>
        <Text style={styles.subtitle}>For you, Sonia</Text>
        <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {WISHES.map((wish, i) => (
            <View key={i} style={styles.wishCard}>
              <Text style={styles.wishText}>{wish}</Text>
            </View>
          ))}
        </ScrollView>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    padding: 24,
  },
  deco: {
    position: 'absolute',
    zIndex: 0,
  },
  content: {
    flex: 1,
    zIndex: 1,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#f5e6e6',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 18,
    color: '#e8b4b8',
    textAlign: 'center',
    marginBottom: 24,
  },
  scroll: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 40,
  },
  wishCard: {
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: 'rgba(232, 180, 184, 0.3)',
  },
  wishText: {
    fontSize: 16,
    color: '#f0e6e6',
    lineHeight: 24,
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
