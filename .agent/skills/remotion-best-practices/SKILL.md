---
name: remotion-best-practices
description: Best practices for Remotion - Video creation in React
metadata:
  tags: [remotion, video, react, animation, composition]
---

# Remotion Best Practices

Use this skill whenever you are dealing with Remotion code to obtain domain-specific knowledge.

## Core Principles

- **Programmatic Video**: Focus on creating videos using React components and animations.
- **Composition**: Define your video structure using Compositions.
- **Media Handling**: Efficiently import and manage assets (images, videos, audio).

## Specific Guides

### Captions and Subtitles

When dealing with captions or subtitles, follow standards for high-performance rendering and accessibility.

### Using FFmpeg

For advanced video operations like:

- Trimming videos
- Detecting silence
- Complex encoding/decoding
  Use FFmpeg commands within your Remotion workflow or via Mediabunny.

### Audio Visualization

When needing to visualize audio:

- **Spectrum Bars**: Visualizing frequency data.
- **Waveforms**: Rendering the audio wave.
- **Bass-Reactive Effects**: Making animations pulse with the beat.

## Recommended Rule Modules

For detailed explanations and code examples, consult these specific topics:

- **3D Content**: Using Three.js and React Three Fiber.
- **Animations**: Fundamental animation patterns in Remotion.
- **Assets**: Loading external media and fonts.
- **Timing**: Use interpolation curves (linear, easing, spring).
- **Transitions**: Scene transitions and sequencing.
- **TailwindCSS**: Integrating Tailwind for styling video components.
- **Parameters**: Making videos customizable with Zod schemas.
- **Voiceover**: Integrating TTS (e.g., ElevenLabs) into your videos.
