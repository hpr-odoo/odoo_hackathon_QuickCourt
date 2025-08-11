import { Query } from "mongoose";
import { COMMON_ENUM, ROLE_STATUS, VENUE_STATUS } from "../Types/Enums";

export function adminCheckForIncludes(this: Query<any, any>, next: () => void) {
  const options = this.getOptions();
  const query = this.getQuery();

  // Only modify query if include_inactive flag is set
  if (options?.[COMMON_ENUM.INCLUDE_INACTIVE]) {
    if (query["status"] && typeof query["status"] === "object") {
      // If $nin exists → remove INACTIVE from exclusions
      if (Array.isArray(query["status"]["$nin"])) {
        query["status"]["$nin"] = query["status"]["$nin"].filter(
          (val) => val !== ROLE_STATUS.INACTIVE
        );
      }

      // If $in exists → add INACTIVE to allowed list
      if (Array.isArray(query["status"]["$in"])) {
        if (!query["status"]["$in"].includes(ROLE_STATUS.INACTIVE)) {
          query["status"]["$in"].push(ROLE_STATUS.INACTIVE);
        }
      }

      // If $ne exists and is INACTIVE → remove the exclusion
      if (query["status"]["$ne"] === ROLE_STATUS.INACTIVE) {
        delete query["status"]["$ne"];
      }
    } else if (query["status"] !== undefined) {
      // Single status value → turn it into $in with INACTIVE included
      query["status"] = { $in: [query["status"], ROLE_STATUS.INACTIVE] };
    }
  } else {
    if (!query["status"]) {
      query["status"] = { $ne: ROLE_STATUS.INACTIVE };
    } else if (typeof query["status"] === "object") {
      if (Array.isArray(query["status"].$nin)) {
        if (!query["status"].$nin.includes(ROLE_STATUS.INACTIVE)) {
          query["status"].$nin.push(ROLE_STATUS.INACTIVE);
        }
      } else {
        query["status"].$nin = [ROLE_STATUS.INACTIVE];
      }
    } else {
      // status is a single value, exclude inactive explicitly
      query["status"] = { $nin: [query["status"], ROLE_STATUS.INACTIVE] };
    }
  }

  next();
}

export function userCheckForIncludes(this: Query<any, any>, next: () => void) {
  const options = this.getOptions();
  const query = this.getQuery();

  // Only modify query if include_inactive flag is set
  if (options?.[COMMON_ENUM.INCLUDE_INACTIVE]) {
    if (query["status"] && typeof query["status"] === "object") {
      // If $nin exists → remove INACTIVE from exclusions
      if (Array.isArray(query["status"]["$nin"])) {
        query["status"]["$nin"] = query["status"]["$nin"].filter(
          (val) => val !== ROLE_STATUS.INACTIVE
        );
      }

      // If $in exists → add INACTIVE to allowed list
      if (Array.isArray(query["status"]["$in"])) {
        if (!query["status"]["$in"].includes(ROLE_STATUS.INACTIVE)) {
          query["status"]["$in"].push(ROLE_STATUS.INACTIVE);
        }
      }

      // If $ne exists and is INACTIVE → remove the exclusion
      if (query["status"]["$ne"] === ROLE_STATUS.INACTIVE) {
        delete query["status"]["$ne"];
      }
    } else if (query["status"] !== undefined) {
      // Single status value → turn it into $in with INACTIVE included
      query["status"] = { $in: [query["status"], ROLE_STATUS.INACTIVE] };
    }
  } else {
    if (!query["status"]) {
      query["status"] = { $ne: ROLE_STATUS.INACTIVE };
    } else if (typeof query["status"] === "object") {
      if (Array.isArray(query["status"].$nin)) {
        if (!query["status"].$nin.includes(ROLE_STATUS.INACTIVE)) {
          query["status"].$nin.push(ROLE_STATUS.INACTIVE);
        }
      } else {
        query["status"].$nin = [ROLE_STATUS.INACTIVE];
      }
    } else {
      // status is a single value, exclude inactive explicitly
      query["status"] = { $nin: [query["status"], ROLE_STATUS.INACTIVE] };
    }
  }

  next();
}

export function ownerCheckForIncludes(this: Query<any, any>, next: () => void) {
  const options = this.getOptions();
  const query = this.getQuery();

  // Only modify query if include_inactive flag is set
  if (options?.[COMMON_ENUM.INCLUDE_INACTIVE]) {
    if (query["status"] && typeof query["status"] === "object") {
      // If $nin exists → remove INACTIVE from exclusions
      if (Array.isArray(query["status"]["$nin"])) {
        query["status"]["$nin"] = query["status"]["$nin"].filter(
          (val) => val !== ROLE_STATUS.INACTIVE
        );
      }

      // If $in exists → add INACTIVE to allowed list
      if (Array.isArray(query["status"]["$in"])) {
        if (!query["status"]["$in"].includes(ROLE_STATUS.INACTIVE)) {
          query["status"]["$in"].push(ROLE_STATUS.INACTIVE);
        }
      }

      // If $ne exists and is INACTIVE → remove the exclusion
      if (query["status"]["$ne"] === ROLE_STATUS.INACTIVE) {
        delete query["status"]["$ne"];
      }
    } else if (query["status"] !== undefined) {
      // Single status value → turn it into $in with INACTIVE included
      query["status"] = { $in: [query["status"], ROLE_STATUS.INACTIVE] };
    }
  } else {
    if (!query["status"]) {
      query["status"] = { $ne: ROLE_STATUS.INACTIVE };
    } else if (typeof query["status"] === "object") {
      if (Array.isArray(query["status"].$nin)) {
        if (!query["status"].$nin.includes(ROLE_STATUS.INACTIVE)) {
          query["status"].$nin.push(ROLE_STATUS.INACTIVE);
        }
      } else {
        query["status"].$nin = [ROLE_STATUS.INACTIVE];
      }
    } else {
      // status is a single value, exclude inactive explicitly
      query["status"] = { $nin: [query["status"], ROLE_STATUS.INACTIVE] };
    }
  }

  next();
}

export function venueCheckForIncludes(this: Query<any, any>, next: () => void) {
  const options = this.getOptions();
  const query = this.getQuery();

  if (
    !options?.[COMMON_ENUM.INCLUDE_PENDING] &&
    !options?.[COMMON_ENUM.INCLUDE_REJECTED]
  ) {
    if (!query["venueStatus"]) {
      query["venueStatus"] = {
        $nin: [VENUE_STATUS.PENDING, VENUE_STATUS.REJECTED],
      };
    } else if (typeof query["venueStatus"] === "object") {
      if (Array.isArray(query["venueStatus"].$nin)) {
        VENUE_STATUS.PENDING !== undefined &&
          !query["venueStatus"].$nin.includes(VENUE_STATUS.PENDING) &&
          query["venueStatus"].$nin.push(VENUE_STATUS.PENDING);
        VENUE_STATUS.REJECTED !== undefined &&
          !query["venueStatus"].$nin.includes(VENUE_STATUS.REJECTED) &&
          query["venueStatus"].$nin.push(VENUE_STATUS.REJECTED);
      } else {
        query["venueStatus"].$nin = [
          VENUE_STATUS.PENDING,
          VENUE_STATUS.REJECTED,
        ];
      }
    } else {
      query["venueStatus"] = {
        $nin: [
          query["venueStatus"],
          VENUE_STATUS.PENDING,
          VENUE_STATUS.REJECTED,
        ],
      };
    }
  }

  // Only modify query if include_inactive flag is set
  if (options?.[COMMON_ENUM.INCLUDE_PENDING]) {
    if (query["venueStatus"] && typeof query["venueStatus"] === "object") {
      // If $nin exists → remove INACTIVE from exclusions
      if (Array.isArray(query["venueStatus"]["$nin"])) {
        query["venueStatus"]["$nin"] = query["venueStatus"]["$nin"].filter(
          (val) => val !== VENUE_STATUS.PENDING
        );
      }

      // If $in exists → add INACTIVE to allowed list
      if (Array.isArray(query["venueStatus"]["$in"])) {
        if (!query["venueStatus"]["$in"].includes(VENUE_STATUS.PENDING)) {
          query["venueStatus"]["$in"].push(VENUE_STATUS.PENDING);
        }
      }

      // If $ne exists and is INACTIVE → remove the exclusion
      if (query["venueStatus"]["$ne"] === VENUE_STATUS.PENDING) {
        delete query["venueStatus"]["$ne"];
      }
    } else if (query["venueStatus"] !== undefined) {
      // Single status value → turn it into $in with INACTIVE included
      query["venueStatus"] = {
        $in: [query["venueStatus"], VENUE_STATUS.PENDING],
      };
    }
  }

  if (options?.[COMMON_ENUM.INCLUDE_REJECTED]) {
    if (query["venueStatus"] && typeof query["venueStatus"] === "object") {
      // If $nin exists → remove INACTIVE from exclusions
      if (Array.isArray(query["venueStatus"]["$nin"])) {
        query["venueStatus"]["$nin"] = query["venueStatus"]["$nin"].filter(
          (val) => val !== VENUE_STATUS.REJECTED
        );
      }

      // If $in exists → add INACTIVE to allowed list
      if (Array.isArray(query["venueStatus"]["$in"])) {
        if (!query["venueStatus"]["$in"].includes(VENUE_STATUS.REJECTED)) {
          query["venueStatus"]["$in"].push(VENUE_STATUS.REJECTED);
        }
      }

      // If $ne exists and is INACTIVE → remove the exclusion
      if (query["venueStatus"]["$ne"] === VENUE_STATUS.REJECTED) {
        delete query["venueStatus"]["$ne"];
      }
    } else if (query["venueStatus"] !== undefined) {
      // Single status value → turn it into $in with INACTIVE included
      query["venueStatus"] = {
        $in: [query["venueStatus"], VENUE_STATUS.REJECTED],
      };
    }
  }

  next();
}

export function courtCheck(this: Query<any, any>, next: () => void) {
  // Base filter: exclude courts whose venue has status REJECTED or PENDING
  // Unless INCLUDE_REJECTED flag is set
  let venueMatchFilter = {
    venueStatus: { $nin: [VENUE_STATUS.REJECTED, VENUE_STATUS.PENDING] },
  };

  this.populate({
    path: "vid",
    match: venueMatchFilter,
  });

  // IMPORTANT: Since courts whose venue don't match will have vid=null, exclude those
  this.where("vid").ne(null);

  next();
}
