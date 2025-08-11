export enum ROLES {
  ADMIN = "ADMIN",
  OWNER = "OWNER",
  USER = "USER",
}

export enum COMMON_ENUM {
  INCLUDE_INACTIVE = "INCLUDE_INACTIVE",
  INCLUDE_PENDING = "INCLUDE_PENDING",
  INCLUDE_REJECTED = "INCLUDE_REJECTED",
}

export const HOOKS = [
  "find",
  "findOne",
  "findOneAndUpdate",
  "deleteOne",
  "deleteMany",
  "updateOne",
  "updateMany",
] as const;

export enum SPORTS {
  BADMINTON = "BADMINTON",
  CRICKET = "CRICKET",
  FOOTBALL = "FOOTBALL",
}

export enum VENUE_STATUS {
  PENDING = "PENDING",
  ACCEPTED = "ACCEPTED ",
  REJECTED = "REJECTED",
}

export enum BOOKING_STATUS {
  CONFIRMED = "CONFIRMED",
  CANCELLED = "CANCELLED ",
}

export enum ROLE_STATUS {
  ACTIVE = "ACTIVE",
  INACTIVE = "INACTIVE",
}
