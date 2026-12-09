'use client';
/**
 * Twinkle, a furry animated character from movin.design: https://movin.design/characters/twinkle/
 * Needs movin-fur.js and movin-fur.d.ts (the runtime) in the same folder. WebGL2.
 *
 *   <Twinkle />                           starts neutral, follows the pointer
 *   <Twinkle expression="thinking" />     change the mood at any time
 *   ref.current?.say('Hello!', { voice: true })   lip-syncs (with the browser's voice)
 */
import { forwardRef, useEffect, useImperativeHandle, useRef, useState, type CSSProperties } from 'react';
import { createFur, type Expression, type FurCharacter, type FurLook } from './movin-fur';

const LOOK: FurLook = {
  shape: 5,
  ramp: ['04463c', '17b89c', '9ff5e2'],
  trim: 'ff7aa8',
};

/** What the ref can do. */
export type FurHandle = Pick<FurCharacter, 'setExpression' | 'viseme' | 'say' | 'stop' | 'listen' | 'stopListening'>;

export interface TwinkleProps {
  /** The mood. */
  expression?: Expression;
  /** The head and eyes follow the pointer. */
  follow?: boolean;
  /** The mouth opens under the pointer and talks. */
  mouth?: boolean;
  /** A press makes it hop. */
  hop?: boolean;
  /** A picture shown until the first frame (and where WebGL2 is missing), such as twinkle.png. */
  poster?: string;
  /** Hide it from screen readers, when text beside it already names it. */
  decorative?: boolean;
  className?: string;
  style?: CSSProperties;
}

export const Twinkle = forwardRef<FurHandle, TwinkleProps>(function Twinkle(
  { expression = "neutral", follow = true, mouth = true, hop = false, poster, decorative = false, className, style },
  ref,
) {
  const root = useRef<HTMLDivElement>(null);
  const character = useRef<FurCharacter | null>(null);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const c = createFur(root.current!, LOOK, { expression, follow, mouth, hop, onReady: () => setLive(true) });
    character.current = c;
    return () => {
      c?.destroy();
      character.current = null;
    };
  }, []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => character.current?.setExpression(expression), [expression]);
  useEffect(() => character.current?.follow(follow), [follow]);
  useEffect(() => character.current?.mouth(mouth), [mouth]);

  useImperativeHandle(
    ref,
    () => ({
      setExpression: (mood) => character.current?.setExpression(mood),
      viseme: (shape) => character.current?.viseme(shape),
      say: (text, options) => character.current?.say(text, options) ?? Promise.resolve(),
      stop: () => character.current?.stop(),
      listen: (source) => character.current?.listen(source) ?? Promise.resolve(),
      stopListening: () => character.current?.stopListening(),
    }),
    [],
  );

  return (
    <div
      ref={root}
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : "Twinkle"}
      aria-hidden={decorative || undefined}
      className={className}
      style={{ position: 'relative', aspectRatio: '1 / 1', ...style }}
    >
      {poster && !live && <img src={poster} alt="" style={{ display: 'block', width: '100%', height: '100%' }} />}
    </div>
  );
});

export default Twinkle;
