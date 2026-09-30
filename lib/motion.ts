import { transform, useTransform, type MotionValue } from "motion/react";

// O Motion 12 transfere o useTransform em forma de array sobre o progresso do
// useScroll para scroll timelines nativas quando a saída é opacity, filter ou
// clipPath. Dentro das seções sticky esse caminho congela o valor no primeiro
// keyframe, então o mapeamento vai como função e fica no caminho em JS.
export function useScrollMap<T>(
  progress: MotionValue<number>,
  input: number[],
  output: T[],
) {
  return useTransform(progress, (v) => transform(v, input, output));
}
