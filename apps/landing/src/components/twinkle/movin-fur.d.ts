/**
 * movin-fur.d.ts: types for movin-fur.js, the Fur characters' runtime from movin.design.
 */
export type Expression =
  | 'neutral' | 'listening' | 'thinking' | 'happy' | 'laughing' | 'excited' | 'calm' | 'sleepy'
  | 'wink' | 'smirk' | 'shy' | 'surprised' | 'scared' | 'sad' | 'angry' | 'confused';

/** Mouth shapes: rest, the vowels, M B P (lips pressed), F V (lip under the teeth), L, S T. */
export type Viseme = 'rest' | 'A' | 'E' | 'I' | 'O' | 'U' | 'MBP' | 'FV' | 'L' | 'S';

/** Which character and how it is dressed. */
export interface FurLook {
  /** The body: 1 pebble, 2 drop, 3 plus, 4 cube, 5 star, 6 cloud, 7 triangle, 8 pill. */
  shape: number;
  /** The coat from root to tip, three hex colours without the #. */
  ramp: [string, string, string];
  /** Glasses, visor or cheeks, where the body has them: a hex without the #. */
  trim?: string;
  /** Yawns now and then by itself. */
  yawn?: boolean;
}

export interface FurOptions {
  /** The mood it starts in. Default 'neutral'. */
  expression?: Expression;
  /** The head and eyes follow the pointer. Default true. */
  follow?: boolean;
  /** The mouth opens under the pointer and talks. Default true. */
  mouth?: boolean;
  /** A press makes it hop. Default false. */
  hop?: boolean;
  /** Told once, when the first frame is on screen (hide a poster then). */
  onReady?: () => void;
}

export interface FurCharacter {
  setLook(look: Partial<FurLook>): void;
  follow(on: boolean): void;
  mouth(on: boolean): void;
  /** Change mood; the face eases into it. */
  setExpression(name: Expression): void;
  /** Hold one mouth shape; null lets go. */
  viseme(name: Viseme | null): void;
  /** Lip-read a line. With { voice: true } the browser speaks it and the mouth follows each word. */
  say(text: string, options?: { voice?: boolean }): Promise<void>;
  /** Stop talking. */
  stop(): void;
  /** Drive the mouth from live audio, such as a microphone. */
  listen(source: MediaStream): Promise<void>;
  stopListening(): void;
  /** Remove the canvas and free its WebGL context. Call it when the element goes away. */
  destroy(): void;
}

/** Lays a canvas over `element` and starts the character; null where WebGL2 is missing. */
export function createFur(element: HTMLElement, look: FurLook, options?: FurOptions): FurCharacter | null;

/** One fine frame as a PNG, `size` px square, on a clear ground. */
export function renderFurStill(look: FurLook, size?: number, options?: { expression?: Expression; mouth?: boolean }): Promise<Blob>;
