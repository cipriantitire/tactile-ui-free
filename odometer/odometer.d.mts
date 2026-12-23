/** Every option has a default; the README lists them all. */
export interface OdometerOptions {
  /** The number to start on. */
  value?: number;
  /** Drums after the decimal point, 0 to 6. */
  decimals?: number;
  /** Printed on the plate before the window, such as `$`. */
  prefix?: string;
  /** Printed on the plate after the window, such as `km`. */
  suffix?: string;
  /** Group and decimal marks, grouping pattern and digit glyphs, from `Intl.NumberFormat`. */
  locale?: string;
  /** Fixed plates between drums: 1,099 rather than 1099. */
  grouping?: boolean;
  /** Whole-number drums to reserve, so a growing number doesn't move the layout. */
  digits?: number;
  /** Print 001,099 like a car odometer, instead of blanks. */
  zeros?: boolean;
  finish?: 'ink' | 'bone' | 'steel' | 'brass';
  /** Signal-red drums: the last one, or all the decimals. */
  red?: 'none' | 'last' | 'decimals';
  /** One slot across the drums, cells like a tally counter, or bare to sit in a line of text. */
  bezel?: 'slot' | 'cells' | 'bare';
  /** How hard the value is pulled to a new number. */
  stiffness?: number;
  /** Below 1 it overshoots and winds back; 1 and above it arrives without passing. */
  damping?: number;
  /** Digits per second; past this a drum spins at the cap, blurred, instead of strobing. */
  maxSpin?: number;
  /** A live tally per second, in steps of the last drum; negative counts down. */
  count?: number;
  /** 0 to 1: drums a little off their detents, figures a little off register. */
  wear?: number;
  /** Where the lamp is, in degrees: 0 is above, clockwise. */
  light?: number;
  /** `fit` fills the host and follows it; a number is the numeral size in px. */
  size?: 'fit' | number;
  /** Engraved into the plate under the window. */
  label?: string;
  /** A soft tick per step of the last drum, once the page has had a click or key press. */
  sound?: boolean;
  /** Announce the landed value to screen readers. */
  announce?: boolean;
}

export declare class Odometer {
  /** Throws when there is no host element. */
  constructor(host: HTMLElement, options?: OdometerOptions);
  /** The value the drums are going to, or showing once landed. */
  get value(): number;
  get state(): 'running' | 'asleep';
  /** Roll to a new value, or jump there with `instant`. */
  setValue(value: number, options?: { instant?: boolean }): this;
  /** Add `rate` a second, in whole steps of the last drum, until `count(0)`. */
  count(rate?: number): this;
  /** Change options in place; a `value` rolls to it. */
  update(options?: OdometerOptions): this;
  /** Stop, and remove everything it added. */
  destroy(): void;
}

/** Where each drum stands for one continuous value, last drum first: the carry rule, as a pure function. */
export declare function drumPositions(value: number, count: number, decimals?: number, carry?: number): number[];
/** |value| in units of the last drum, without float dust: 10.1 at two decimals is 1010. */
export declare function scaled(value: number, decimals?: number): number;

export default Odometer;
