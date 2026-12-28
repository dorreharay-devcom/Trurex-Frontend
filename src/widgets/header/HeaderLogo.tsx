import React from 'react';
import { Image } from 'react-native';

const WORDMARK = require('@assets/truRexWordmark.png');
const WORDMARK_SIZE = { width: 52, height: 17 } as const;

const HeaderLogo = () => (
  <Image
    source={WORDMARK}
    style={WORDMARK_SIZE}
    resizeMode="contain"
    accessibilityLabel="TruRex"
    accessibilityIgnoresInvertColors
  />
);

export default HeaderLogo;
