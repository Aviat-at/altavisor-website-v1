/**
 * Size limits for the public forms. Every chat message is billed by length and
 * the whole history is sent again each turn, so an unlimited message or history
 * would let one visitor run up the bill.
 */
export const MAX_NAME = 100;
export const MAX_EMAIL = 254;
export const MAX_FIELD = 200;
export const MAX_ENQUIRY = 5_000;
export const MAX_CHAT_MESSAGE = 1_500;
/** Greeting plus the two exchanges Morgan needs, with room to spare. */
export const MAX_CHAT_TURNS = 12;
export const MAX_TRANSCRIPT = 25_000;
