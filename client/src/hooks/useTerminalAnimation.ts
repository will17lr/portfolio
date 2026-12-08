import { useEffect, useRef, useState } from "react";
import type { TerminalScenario } from "@/data/terminalHistory";

interface UseTerminalAnimationOptions {
  scenario: TerminalScenario | undefined;
  enabled?: boolean;
  loop?: boolean;
  reducedMotion?: boolean;
  onComplete?: () => void;
}

export function useTerminalAnimation({
  scenario,
  enabled = true,
  loop = true,
  reducedMotion = false,
  onComplete,
}: UseTerminalAnimationOptions) {
  const [text, setText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isComplete, setIsComplete] = useState(false);

  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    setText("");
    setIsTyping(false);
    setIsComplete(false);

    if (!scenario || !enabled) return;

    let cancelled = false;
    let actionIndex = 0;
    let charIndex = 0;

    let timer: ReturnType<typeof setTimeout>;

    const schedule = (
      callback: () => void,
      delay: number
    ) => {
      timer = setTimeout(() => {
        if (!cancelled) callback();
      }, delay);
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

      if (!loop) {
        schedule(() => {
          onCompleteRef.current?.();
        }, scenario.loopDelay);
      }

      return () => {
        cancelled = true;
        clearTimeout(timer);
      };
    }

    const runAction = () => {
      if (cancelled) return;

      // Fin du scénario
      if (actionIndex >= scenario.actions.length) {
        setIsTyping(false);
        setIsComplete(true);

        schedule(() => {
          if (loop) {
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

              setText((previous) => previous + character);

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

    // Nettoyage lors d'un changement d'époque
    // ou du démontage du composant
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [scenario, enabled, loop, reducedMotion]);

  return {
    text,
    isTyping,
    isComplete,
  };
}