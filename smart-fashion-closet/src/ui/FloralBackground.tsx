import { View } from 'react-native';
import Svg, { Defs, RadialGradient, Stop, Circle, G, Path } from 'react-native-svg';

export function FloralBackground() {
  return (
    <View style={{ position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: '#FFFFFF' }}>
      <Svg width="100%" height="100%" viewBox="0 0 400 800" preserveAspectRatio="xMidYMid slice" style={{ opacity: 0.35 }}>
        <Defs>
          <RadialGradient id="petal" cx="50%" cy="50%" r="50%">
            <Stop offset="0%" stopColor="#FADADD" stopOpacity="0.8" />
            <Stop offset="100%" stopColor="#FADADD" stopOpacity="0" />
          </RadialGradient>
        </Defs>
        <G>
          <Circle cx="60" cy="120" r="120" fill="url(#petal)" />
          <Circle cx="340" cy="200" r="140" fill="url(#petal)" />
          <Circle cx="80" cy="420" r="130" fill="url(#petal)" />
          <Circle cx="320" cy="560" r="150" fill="url(#petal)" />
        </G>
        <G opacity="0.25">
          <Path d="M100 300 C140 260, 200 260, 240 300 C200 340, 140 340, 100 300 Z" fill="#FADADD" />
          <Path d="M180 620 C220 580, 280 580, 320 620 C280 660, 220 660, 180 620 Z" fill="#FADADD" />
        </G>
      </Svg>
    </View>
  );
}

