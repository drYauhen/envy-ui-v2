import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { getSectionParameters } from '../../.storybook/preview';

// Import SVG files as React components
const FullLogoSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 90">
    <path fill="currentColor" d="M37.5 2 L73 19 L37.5 36 L2 19 Z"/><path fill="currentColor" d="M2 39 L37.5 56 L73 39 L73 47 L37.5 64 L2 47 Z"/><path fill="currentColor" d="M2 63 L37.5 80 L73 63 L73 71 L37.5 88 L2 71 Z"/><text x="92" y="64" fontSize="54" fontFamily="system-ui, -apple-system, Segoe UI, sans-serif" fontWeight="600" fill="currentColor">envy ui</text>
  </svg>
);

const IconOnlySVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 75 90">
    <path fill="currentColor" d="M37.5 2 L73 19 L37.5 36 L2 19 Z"/><path fill="currentColor" d="M2 39 L37.5 56 L73 39 L73 47 L37.5 64 L2 47 Z"/><path fill="currentColor" d="M2 63 L37.5 80 L73 63 L73 71 L37.5 88 L2 71 Z"/>
  </svg>
);

const FullColorLogoSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 93 31">
    <g transform="scale(0.3444)"><path fill="#364FC7" d="M37.5 2 L73 19 L37.5 36 L2 19 Z"/><path fill="#4C6EF5" d="M2 39 L37.5 56 L73 39 L73 47 L37.5 64 L2 47 Z"/><path fill="#91A7FF" d="M2 63 L37.5 80 L73 63 L73 71 L37.5 88 L2 71 Z"/></g><text x="31" y="22" fontSize="17" fontFamily="system-ui, -apple-system, Segoe UI, sans-serif" fontWeight="600" fill="#212529">envy ui</text>
  </svg>
);

const IconOnlyColorSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 8.96 10.6">
    <g transform="scale(0.1178)"><path fill="#364FC7" d="M37.5 2 L73 19 L37.5 36 L2 19 Z"/><path fill="#4C6EF5" d="M2 39 L37.5 56 L73 39 L73 47 L37.5 64 L2 47 Z"/><path fill="#91A7FF" d="M2 63 L37.5 80 L73 63 L73 71 L37.5 88 L2 71 Z"/></g>
  </svg>
);

const LoadingSVG = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 85.5 84.8">
    <style>{`.eui-logo-layer1{fill:#364FC7;animation:eui-logo-pulse 1.5s ease-in-out infinite;}.eui-logo-layer2{fill:#4C6EF5;animation:eui-logo-pulse 1.5s ease-in-out 0.2s infinite;}.eui-logo-layer3{fill:#91A7FF;animation:eui-logo-pulse 1.5s ease-in-out 0.4s infinite;}@keyframes eui-logo-pulse{0%,100%{opacity:1;}50%{opacity:0.25;}}`}</style><g transform="translate(7.5 0.4) scale(0.938)"><path className="eui-logo-layer1" d="M37.5 2 L73 19 L37.5 36 L2 19 Z"/><path className="eui-logo-layer2" d="M2 39 L37.5 56 L73 39 L73 47 L37.5 64 L2 47 Z"/><path className="eui-logo-layer3" d="M2 63 L37.5 80 L73 63 L73 71 L37.5 88 L2 71 Z"/></g>
  </svg>
);

const meta: Meta = {
  title: 'HTML + CSS/Components/Logo',
  tags: ['autodocs'],
  parameters: {
    // Apply section-specific parameters automatically
    ...getSectionParameters('HTML + CSS/Components/Logo'),
    layout: 'padded'
  }};

export default meta;

type Story = StoryObj;

export const Variants: Story = {
  name: 'Variants',
  render: () => {
    return (
      <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Icon Only</h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#" className="eui-logo" data-eui-variant="icon-only" data-eui-size="xs" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><IconOnlySVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="icon-only" data-eui-size="sm" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><IconOnlySVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="icon-only" data-eui-size="md" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><IconOnlySVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="icon-only" data-eui-size="lg" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><IconOnlySVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="icon-only" data-eui-size="xl" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><IconOnlySVG /></span>
            </a>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Full Logo</h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#" className="eui-logo" data-eui-variant="full" data-eui-size="xs" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><FullLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full" data-eui-size="sm" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><FullLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full" data-eui-size="md" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><FullLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full" data-eui-size="lg" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><FullLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full" data-eui-size="xl" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><FullLogoSVG /></span>
            </a>
          </div>
        </div>
      </div>
    );
  }
};

export const ColorVariants: Story = {
  name: 'Color Variants',
  render: () => {
    return (
      <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ background: '#fff', padding: '1rem', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '1rem' }}>Light Background</h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#" className="eui-logo" data-eui-variant="full" data-eui-size="md" data-eui-color="default" aria-label="Home">
              <span className="eui-logo__svg"><FullLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full" data-eui-size="md" data-eui-color="grayscale" aria-label="Home">
              <span className="eui-logo__svg"><FullLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full" data-eui-size="md" data-eui-color="monochrome" style={{ color: '#e11d48' }} aria-label="Home">
              <span className="eui-logo__svg"><FullLogoSVG /></span>
            </a>
          </div>
        </div>

        <div style={{ background: '#0f172a', padding: '1rem', borderRadius: '8px' }}>
          <h3 style={{ marginBottom: '1rem', color: 'white' }}>Dark Background</h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#" className="eui-logo" data-eui-variant="full" data-eui-size="md" data-eui-color="inverse" aria-label="Home">
              <span className="eui-logo__svg"><FullLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full" data-eui-size="md" data-eui-color="grayscale" aria-label="Home">
              <span className="eui-logo__svg"><FullLogoSVG /></span>
            </a>
          </div>
        </div>
      </div>
    );
  }
};

export const ColoredVariants: Story = {
  name: 'Colored Variants',
  render: () => {
    return (
      <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Full Color Logo</h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#" className="eui-logo" data-eui-variant="full-color" data-eui-size="xs" aria-label="Home">
              <span className="eui-logo__svg"><FullColorLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full-color" data-eui-size="sm" aria-label="Home">
              <span className="eui-logo__svg"><FullColorLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full-color" data-eui-size="md" aria-label="Home">
              <span className="eui-logo__svg"><FullColorLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full-color" data-eui-size="lg" aria-label="Home">
              <span className="eui-logo__svg"><FullColorLogoSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="full-color" data-eui-size="xl" aria-label="Home">
              <span className="eui-logo__svg"><FullColorLogoSVG /></span>
            </a>
          </div>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Icon Only Color</h3>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <a href="#" className="eui-logo" data-eui-variant="icon-only-color" data-eui-size="xs" aria-label="Home">
              <span className="eui-logo__svg"><IconOnlyColorSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="icon-only-color" data-eui-size="sm" aria-label="Home">
              <span className="eui-logo__svg"><IconOnlyColorSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="icon-only-color" data-eui-size="md" aria-label="Home">
              <span className="eui-logo__svg"><IconOnlyColorSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="icon-only-color" data-eui-size="lg" aria-label="Home">
              <span className="eui-logo__svg"><IconOnlyColorSVG /></span>
            </a>
            <a href="#" className="eui-logo" data-eui-variant="icon-only-color" data-eui-size="xl" aria-label="Home">
              <span className="eui-logo__svg"><IconOnlyColorSVG /></span>
            </a>
          </div>
        </div>
      </div>
    );
  }
};

export const Loading: Story = {
  name: 'Loading Animation',
  render: () => {
    return (
      <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Animated Loading Logo</h3>
          <p style={{ marginBottom: '1rem', color: '#64748b' }}>This variant shows an animated loading state with color cycling.</p>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="eui-logo" data-eui-variant="loading" data-eui-size="xs" aria-label="Loading">
              <span className="eui-logo__svg"><LoadingSVG /></span>
            </div>
            <div className="eui-logo" data-eui-variant="loading" data-eui-size="sm" aria-label="Loading">
              <span className="eui-logo__svg"><LoadingSVG /></span>
            </div>
            <div className="eui-logo" data-eui-variant="loading" data-eui-size="md" aria-label="Loading">
              <span className="eui-logo__svg"><LoadingSVG /></span>
            </div>
            <div className="eui-logo" data-eui-variant="loading" data-eui-size="lg" aria-label="Loading">
              <span className="eui-logo__svg"><LoadingSVG /></span>
            </div>
            <div className="eui-logo" data-eui-variant="loading" data-eui-size="xl" aria-label="Loading">
              <span className="eui-logo__svg"><LoadingSVG /></span>
            </div>
          </div>
        </div>
      </div>
    );
  }
};
