import type { Property } from "../types/property";

type WithoutImages = Omit<Property, "property_images">;
type Check1 = WithoutImages extends Record<string, unknown> ? "OK1" : "BAD1";
const c1: Check1 = "OK1";

interface PlainCopy {
  id: string;
  title: string;
  price: number;
  negotiable: boolean;
  features: string[];
}
type Check2 = PlainCopy extends Record<string, unknown> ? "OK2" : "BAD2";
const c2: Check2 = "OK2";
