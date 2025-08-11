import { Types } from "mongoose";

export function validateObjectIds(arr: any[]) {
  if (!Array.isArray(arr)) return false;
  return arr.every((item) => Types.ObjectId.isValid(item));
}
