export const $ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = document) =>
  scope.querySelector<T>(selector);
export const $$ = <T extends Element = HTMLElement>(selector: string, scope: ParentNode = document) =>
  [...scope.querySelectorAll<T>(selector)];

export const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
export const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
