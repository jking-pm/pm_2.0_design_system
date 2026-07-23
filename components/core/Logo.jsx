import React from 'react';

const SRC = {
  white: 'assets/logo-white.png',
  'light-bg': 'assets/logo-light-bg.svg',
  'dark-bg': 'assets/logo-dark-bg.svg',
  'secondary-white': 'assets/logo-secondary-white.png',
  mark: 'assets/logomark-white.png',
};

/** ProcessMiner lockup — pick the variant matching the surface it sits on. */
export function Logo({ variant = 'white', height = 56 }) {
  return <img src={SRC[variant] || SRC.white} alt="ProcessMiner" style={{ height, width: 'auto', display: 'block', objectFit: 'contain' }} />;
}
