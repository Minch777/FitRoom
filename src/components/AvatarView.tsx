import React from 'react';
import { View, Image, Text, StyleSheet, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Look, OutfitPosition } from '../types/domain';
import { theme } from '../theme';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

interface AvatarViewProps {
  look?: Look;
}

const POSITION_MAP: Record<OutfitPosition, { top: string; left: string; width: string; height: string }> = {
  hat:       { top: '2%',  left: '28%', width: '44%', height: '8%' },
  top:       { top: '20%', left: '18%', width: '64%', height: '24%' },
  bottom:    { top: '46%', left: '22%', width: '56%', height: '26%' },
  shoes:     { top: '78%', left: '25%', width: '50%', height: '16%' },
  accessory: { top: '32%', left: '72%', width: '22%', height: '14%' },
  bag:       { top: '42%', left: '74%', width: '20%', height: '18%' },
};

const POSITION_ICONS: Record<OutfitPosition, keyof typeof Ionicons.glyphMap> = {
  hat: 'ribbon-outline',
  top: 'shirt-outline',
  bottom: 'cut-outline',
  shoes: 'footsteps-outline',
  accessory: 'watch-outline',
  bag: 'bag-handle-outline',
};

export const AvatarView: React.FC<AvatarViewProps> = ({ look }) => {
  return (
    <View style={styles.container}>
      {/* HUD Brackets */}
      <View style={styles.hudBracketLeft} />
      <View style={styles.hudBracketRight} />

      {/* Avatar Image */}
      <Image
        source={require('../../assets/a2.png')}
        style={styles.avatarImage}
        resizeMode="contain"
      />

      {/* Outfit Overlays */}
      {look && look.items.map((item, index) => {
        const pos = POSITION_MAP[item.position];
        return (
          <View
            key={index}
            style={[
              styles.overlayZone,
              {
                top: pos.top as any,
                left: pos.left as any,
                width: pos.width as any,
                height: pos.height as any,
              },
            ]}
          >
            <Ionicons name={POSITION_ICONS[item.position]} size={18} color={theme.colors.accent} />
            <Text style={styles.overlayLabel} numberOfLines={1}>{item.product.name}</Text>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: SCREEN_WIDTH * 0.6,
    height: SCREEN_WIDTH * 1.1,
    alignSelf: 'center',
    position: 'relative',
  },
  hudBracketLeft: {
    position: 'absolute',
    top: '10%',
    left: 0,
    width: 16,
    height: '55%',
    borderLeftWidth: 2,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
    borderColor: theme.colors.accent,
    opacity: 0.3,
    zIndex: 10,
  },
  hudBracketRight: {
    position: 'absolute',
    top: '10%',
    right: 0,
    width: 16,
    height: '55%',
    borderRightWidth: 2,
    borderTopWidth: 2,
    borderBottomWidth: 2,
    borderTopRightRadius: 16,
    borderBottomRightRadius: 16,
    borderColor: theme.colors.accent,
    opacity: 0.3,
    zIndex: 10,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
  },
  overlayZone: {
    position: 'absolute',
    borderWidth: 1,
    borderColor: theme.colors.accent,
    borderStyle: 'dashed',
    backgroundColor: 'rgba(204, 255, 0, 0.06)',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  overlayLabel: {
    fontSize: 8,
    fontWeight: '600',
    color: theme.colors.accent,
    marginTop: 2,
    textAlign: 'center',
  },
});
