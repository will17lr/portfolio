import { useCallback, useEffect, useRef } from "react";

export const SKILL_NOTES = {
  DO: 261.63,
  RE: 293.66,
  MI: 329.63,
  FA: 349.23,
  SOL: 392.0,
  LA: 440.0,
  SI: 493.88,
  DO_HIGH: 523.25,
} as const;

export function useSkillSound(enabled = true) {
  const audioContextRef = useRef<AudioContext | null>(null);

  const playNote = useCallback(
    async (frequency: number) => {
      if (!enabled) return;

      try {
        if (!audioContextRef.current) {
          audioContextRef.current = new AudioContext();
        }

        const context = audioContextRef.current;

        if (context.state === "suspended") {
          await context.resume();
        }

        const oscillator = context.createOscillator();
        const gain = context.createGain();
        const merger = context.createChannelMerger(2);

        const now = context.currentTime;

        oscillator.type = "triangle";
        oscillator.frequency.setValueAtTime(frequency, now);

        // Attaque douce et extinction progressive
        gain.gain.setValueAtTime(0.001, now);

        gain.gain.exponentialRampToValueAtTime(
          1,
          now + 0.015
        );

        gain.gain.exponentialRampToValueAtTime(
          0.001,
          now + 0.25
        );

        oscillator.connect(gain);

        // Distribution identique sur les deux canaux
        gain.connect(merger, 0, 0);
        gain.connect(merger, 0, 1);

        merger.connect(context.destination);

        oscillator.start(now);
        oscillator.stop(now + 0.26);

        oscillator.onended = () => {
          oscillator.disconnect();
          gain.disconnect();
          merger.disconnect();
        };
      } catch {
        // Le portfolio reste utilisable sans audio.
      }
    },
    [enabled]
  );

  useEffect(() => {
    return () => {
      const context = audioContextRef.current;
      audioContextRef.current = null;

      if (context && context.state !== "closed") {
        void context.close().catch(() => {});
      }
    };
  }, []);

  return { playNote };
}