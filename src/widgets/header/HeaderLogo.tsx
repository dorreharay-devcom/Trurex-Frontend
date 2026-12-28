import React from 'react';
import { Image } from 'react-native';
import { BRAND_WORDMARK_SIZE } from '~/shared/config/layout';

const WORDMARK = require('@assets/truRexWordmark.png');

const HeaderLogo = () => (
  <Image
    source={WORDMARK}
    style={BRAND_WORDMARK_SIZE}
    resizeMode="contain"
    accessibilityLabel="TruRex"
    accessibilityIgnoresInvertColors
  />
);

export default HeaderLogo;
