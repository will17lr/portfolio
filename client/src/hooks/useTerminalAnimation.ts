
import { useEffect, useRef, useState } from "react";
import type { TerminalScenario } from "@/data/terminalHistory";

interface UseTerminalAnimationOptions {
  scenario: TerminalScenario | undefined;
  enabled?: boolean;
  loop?: boolean;
  paused?: boolean;
  restartKey?: number;
  reducedMotion?: boolean;
  onComplete?: () => void;
}

export function useTerminalAnimation({
  scenario,
  enabled = true,
  loop = true,
  paused = false,
  restartKey = 0,
  reducedMotion = false,
  onComplete,
}: UseTerminalAnimationOptions) {
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const onCompleteRef = useRef(onComplete);
  const loopRef = useRef(loop);
  const pausedRef = useRef(paused);

  const controllerRef = useRef<{
    pause: () => void;
    resume: () => void;
  } | null>(null);

  useEffect(() => {
    onCompleteRef.current = onComplete;
    loopRef.current = loop;
  }, [onComplete, loop]);

  useEffect(() => {
    pausedRef.current = paused;

    if (paused) {
      controllerRef.current?.pause();
    } else {
      controllerRef.current?.resume();
    }
  }, [paused]);

  useEffect(() => {
    setText("");
    setIsTyping(false);
    setIsComplete(false);

    if (!scenario || !enabled) return;

    let cancelled = false;
    let actionIndex = 0;
    let charIndex = 0;

    let timer: ReturnType<typeof setTimeout> | null = null;
    let pendingCallback: (() => void) | null = null;
    let remainingDelay = 0;
    let startedAt = 0;

    const startTimer = () => {
      if (
        cancelled ||
        pausedRef.current ||
        !pendingCallback ||
        timer !== null
      ) {
        return;
      }

      startedAt = performance.now();

      timer = setTimeout(() => {
        timer = null;

        const callback = pendingCallback;
        pendingCallback = null;

        if (!cancelled) {
          callback?.();
        }
      }, remainingDelay);
    };

    const schedule = (
      callback: () => void,
      delay: number
    ) => {
      pendingCallback = callback;
      remainingDelay = delay;

      startTimer();
    };

    controllerRef.current = {
      pause: () => {
        if (timer !== null) {
          clearTimeout(timer);
          timer = null;

          remainingDelay = Math.max(
            0,
            remainingDelay -
              (performance.now() - startedAt)
          );
        }
      },

      resume: () => {
        startTimer();
      },
    };

    const cleanup = () => {
      cancelled = true;

      if (timer !== null) {
        clearTimeout(timer);
      }

      pendingCallback = null;
      controllerRef.current = null;
    };

    // Accessibilité : affichage sans animation
    if (reducedMotion) {
      let finalText = "";

      for (const action of scenario.actions) {
        if (action.type === "clear") {
          finalText = "";
        } else if (
          action.type === "print" ||
          action.type === "type"
        ) {
          finalText += action.text;
        }
      }

      setText(finalText);
      setIsComplete(true);

      const checkCompletion = () => {
        if (!loopRef.current) {
          onCompleteRef.current?.();
        } else {
          schedule(
            checkCompletion,
            scenario.loopDelay
          );
        }
      };

      schedule(checkCompletion, scenario.loopDelay);

      return cleanup;
    }

    const runAction = () => {
      if (cancelled) return;

      // Fin du scénario
      if (actionIndex >= scenario.actions.length) {
        setIsTyping(false);
        setIsComplete(true);

        schedule(() => {
          if (loopRef.current) {
            actionIndex = 0;
            charIndex = 0;

            setText("");
            setIsComplete(false);

            runAction();
          } else {
            onCompleteRef.current?.();
          }
        }, scenario.loopDelay);

        return;
      }

      const action = scenario.actions[actionIndex];

      const nextAction = () => {
        actionIndex++;
        charIndex = 0;
        schedule(runAction, 0);
      };

      switch (action.type) {
        case "clear":
          setText("");
          setIsTyping(false);
          nextAction();
          break;

        case "print":
          setText((previous) => previous + action.text);
          setIsTyping(false);
          nextAction();
          break;

        case "wait":
          setIsTyping(false);
          schedule(nextAction, action.duration);
          break;

        case "type": {
          setIsTyping(true);

          const typeCharacter = () => {
            if (cancelled) return;

            if (charIndex < action.text.length) {
              const character = action.text[charIndex];

              charIndex++;

              setText(
                (previous) => previous + character
              );

              schedule(
                typeCharacter,
                action.speed ?? 60
              );
            } else {
              setIsTyping(false);
              nextAction();
            }
          };

          typeCharacter();
          break;
        }
      }
    };

    schedule(runAction, 150);

    return cleanup;
  }, [
    scenario,
    enabled,
    restartKey,
    reducedMotion,
  ]);

  return {
    text,
    isTyping: isTyping && !paused,
    isComplete,
  };
}
