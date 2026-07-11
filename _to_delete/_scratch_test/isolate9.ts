interface AsInterface { a: string; b: number; }
type Check1 = AsInterface extends Record<string, unknown> ? "OK_interface" : "BAD_interface";
const c1: Check1 = "OK_interface";

type AsTypeAlias = { a: string; b: number; };
type Check2 = AsTypeAlias extends Record<string, unknown> ? "OK_type" : "BAD_type";
const c2: Check2 = "OK_type";
