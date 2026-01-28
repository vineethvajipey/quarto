// Characters that are easy to read and type (excluding 0/O, 1/I/L)
const CHARS = "ABCDEFGHJKMNPQRSTUVWXYZ23456789";

export function generateRoomCode(): string {
  let code = "";
  for (let i = 0; i < 4; i++) {
    code += CHARS[Math.floor(Math.random() * CHARS.length)];
  }
  return code;
}

export function isValidRoomCode(code: string): boolean {
  if (code.length !== 4) return false;
  return code.split("").every((char) => CHARS.includes(char.toUpperCase()));
}

export function normalizeRoomCode(code: string): string {
  return code.toUpperCase().trim();
}
