// Shared shapes for the course exercises. The data formats are in docs/course-engine.md.

export interface FbItem { ok: boolean; word: string; title: string; text?: string }
export interface Result { right: number; total: number; ok: boolean; msg: string; fb: FbItem[] }

export interface Ctx {
  id: string;
  ex: any;
  /** the [data-ex] element */
  root: HTMLElement;
  /** the container the exercise draws into (it may already hold server-drawn parts, like the front page) */
  live: HTMLElement;
  /** announce a short message to screen readers (and show it as plain text under the buttons) */
  say(msg: string): void;
  /** put the keyboard focus on the Check button (or the Try again button if the exercise is already checked) */
  focusCheck(): void;
  /** for exercises that draw their own check button: show the result, save if right */
  complete(r: Result): void;
  /** can this browser save anything? */
  storage: boolean;
}

export interface Hooks {
  el: HTMLElement;
  /** returns null (after saying why) when the answer is not complete yet */
  check(): Result | null;
  reset(): void;
  /** show the finished, correct state (used when the learner did this exercise earlier) */
  solve(): Result | null;
  focusFirst(): void;
  /** the exercise draws its own check button and calls ctx.complete */
  own?: boolean;
  /** notes: the exercise stays editable after checking; no Try again */
  keepActive?: boolean;
  doneMsg?: string;
}
