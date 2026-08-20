import { useEffect, useRef, useState } from 'react';

interface SpatialSound {
  id: string;
  x: number;
  y: number;
  z: number;
  volume: number;
  frequency: number;
  type: 'ambient' | 'effect' | 'voice' | 'music';
}

export const useSpatialAudio = () => {
  const audioContextRef = useRef<AudioContext | null>(null);
  const listenerRef = useRef<AudioListener | null>(null);
  const soundsRef = useRef<Map<string, AudioBufferSourceNode>>(new Map());
  const [isInitialized, setIsInitialized] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      listenerRef.current = audioContextRef.current.listener;
      setIsInitialized(true);
    }

    return () => {
      if (audioContextRef.current) {
        audioContextRef.current.close();
      }
    };
  }, []);

  const createSpatialSound = async (sound: SpatialSound): Promise<void> => {
    if (!audioContextRef.current || !listenerRef.current) return;

    // Create oscillator for procedural sound
    const oscillator = audioContextRef.current.createOscillator();
    const gainNode = audioContextRef.current.createGain();
    const pannerNode = audioContextRef.current.createPanner();

    // Configure panner for 3D spatial audio
    pannerNode.panningModel = 'HRTF';
    pannerNode.distanceModel = 'inverse';
    pannerNode.refDistance = 1;
    pannerNode.maxDistance = 10000;
    pannerNode.rolloffFactor = 1;
    pannerNode.coneInnerAngle = 360;
    pannerNode.coneOuterAngle = 0;
    pannerNode.coneOuterGain = 0;

    // Set position
    pannerNode.setPosition(sound.x, sound.y, sound.z);

    // Configure oscillator based on sound type
    switch (sound.type) {
      case 'ambient':
        oscillator.type = 'sine';
        oscillator.frequency.setValueAtTime(sound.frequency, audioContextRef.current.currentTime);
        gainNode.gain.setValueAtTime(sound.volume * 0.3, audioContextRef.current.currentTime);
        break;
      case 'effect':
        oscillator.type = 'sawtooth';
        oscillator.frequency.setValueAtTime(sound.frequency, audioContextRef.current.currentTime);
        gainNode.gain.setValueAtTime(sound.volume * 0.5, audioContextRef.current.currentTime);
        break;
      case 'voice':
        oscillator.type = 'triangle';
        oscillator.frequency.setValueAtTime(sound.frequency, audioContextRef.current.currentTime);
        gainNode.gain.setValueAtTime(sound.volume * 0.7, audioContextRef.current.currentTime);
        break;
      case 'music':
        oscillator.type = 'square';
        oscillator.frequency.setValueAtTime(sound.frequency, audioContextRef.current.currentTime);
        gainNode.gain.setValueAtTime(sound.volume * 0.4, audioContextRef.current.currentTime);
        break;
    }

    // Connect nodes
    oscillator.connect(gainNode);
    gainNode.connect(pannerNode);
    pannerNode.connect(audioContextRef.current.destination);

    // Store and start
    soundsRef.current.set(sound.id, oscillator as any);
    oscillator.start();
    setIsPlaying(true);
  };

  const updateListenerPosition = (x: number, y: number, z: number): void => {
    if (listenerRef.current) {
      listenerRef.current.setPosition(x, y, z);
    }
  };

  const updateSoundPosition = (id: string, x: number, y: number, z: number): void => {
    const sound = soundsRef.current.get(id);
    if (sound && 'setPosition' in sound) {
      (sound as any).setPosition(x, y, z);
    }
  };

  const stopSound = (id: string): void => {
    const sound = soundsRef.current.get(id);
    if (sound) {
      sound.stop();
      soundsRef.current.delete(id);
    }
  };

  const stopAllSounds = (): void => {
    soundsRef.current.forEach((sound, id) => {
      sound.stop();
    });
    soundsRef.current.clear();
    setIsPlaying(false);
  };

  const createAmbientSoundscape = async (): Promise<void> => {
    const ambientSounds: SpatialSound[] = [
      { id: 'ambient1', x: -5, y: 0, z: -10, volume: 0.1, frequency: 100, type: 'ambient' },
      { id: 'ambient2', x: 5, y: 0, z: -10, volume: 0.1, frequency: 150, type: 'ambient' },
      { id: 'ambient3', x: 0, y: 5, z: -15, volume: 0.05, frequency: 200, type: 'ambient' },
    ];

    for (const sound of ambientSounds) {
      await createSpatialSound(sound);
    }
  };

  const createEffectSound = async (x: number, y: number): Promise<void> => {
    const effectSound: SpatialSound = {
      id: `effect_${Date.now()}`,
      x,
      y,
      z: -5,
      volume: 0.3,
      frequency: 800 + Math.random() * 400,
      type: 'effect'
    };
    await createSpatialSound(effectSound);

    // Auto-stop after 1 second
    setTimeout(() => stopSound(effectSound.id), 1000);
  };

  return {
    isInitialized,
    isPlaying,
    createSpatialSound,
    updateListenerPosition,
    updateSoundPosition,
    stopSound,
    stopAllSounds,
    createAmbientSoundscape,
    createEffectSound
  };
};
