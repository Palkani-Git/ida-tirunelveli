/** Helpers handed to each page DOM behaviour (see the pages folder, *.legacy.ts files). */
export interface PageCtx {
  /** Show the small toast message at the bottom of the screen. */
  say(message: string): void;
  /** (Re)scan the DOM for `.reveal` and `[data-count]` elements that should animate in. */
  scan(): void;
  /** Fill a marquee strip with words. */
  fillMarq(id: string, words: string[]): void;
  /** addEventListener on a global target (window/document) that is removed on dispose(). */
  listen(
    target: EventTarget,
    type: string,
    fn: EventListenerOrEventListenerObject,
    opts?: AddEventListenerOptions | boolean,
  ): void;
  /** Remove every listener registered through listen(). */
  dispose(): void;
}
