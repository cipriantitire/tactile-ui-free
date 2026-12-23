import type { Odometer } from './odometer.mjs';

/** `<tactile-odometer>`. Every option is an attribute of the same name; `maxSpin` is `max-spin`. */
export declare class TactileOdometer extends HTMLElement {
  /** The Odometer inside, once the element is on the page. */
  get odometer(): Odometer | null;
  get value(): number;
  set value(value: number);
}

declare global {
  interface HTMLElementTagNameMap {
    'tactile-odometer': TactileOdometer;
  }
}

export default TactileOdometer;
