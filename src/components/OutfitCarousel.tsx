import React, { useRef } from 'react';
import { StyleSheet, Animated, PanResponder } from 'react-native';
import { Look } from '../types/domain';
import { AvatarView } from './AvatarView';

interface OutfitCarouselProps {
  looks: Look[];
  currentIndex: number;
  onNext: () => void;
  onPrevious: () => void;
}

const SWIPE_THRESHOLD = 80;

export const OutfitCarousel: React.FC<OutfitCarouselProps> = ({
  looks, currentIndex, onNext, onPrevious,
}) => {
  const pan = useRef(new Animated.Value(0)).current;

  const panResponder = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, gestureState) =>
        Math.abs(gestureState.dx) > 10,
      onPanResponderMove: (_, gestureState) => {
        pan.setValue(gestureState.dx * 0.3);
      },
      onPanResponderRelease: (_, gestureState) => {
        if (gestureState.dx < -SWIPE_THRESHOLD) {
          onNext();
        } else if (gestureState.dx > SWIPE_THRESHOLD) {
          onPrevious();
        }
        Animated.spring(pan, {
          toValue: 0,
          useNativeDriver: true,
          damping: 20,
          stiffness: 200,
        }).start();
      },
    })
  ).current;

  const currentLook = looks[currentIndex];

  const animatedStyle = {
    transform: [{ translateX: pan }],
    opacity: pan.interpolate({
      inputRange: [-300, 0, 300],
      outputRange: [0.5, 1, 0.5],
    }),
  };

  return (
    <Animated.View
      style={[styles.container, animatedStyle]}
      {...panResponder.panHandlers}
    >
      <AvatarView look={currentLook} />
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
});
