export const PASSCODE = "240127";
export const UNLOCK_KEY = "scrapbook-unlocked";

export function isCorrectPasscode(input: string): boolean {
  return input.trim() === PASSCODE;
}
