import { JwtPayload } from "jsonwebtoken";
import { ROLE_STATUS, ROLES } from "./Enums";

export interface StandardResponse {
  message: string;
  success: boolean;
}

export interface DataResponse extends StandardResponse {
  data: Object | string;
}

export interface TokenResponse extends StandardResponse {
  token: string;
}

export interface JwtDataResponse extends StandardResponse {
  decodedToken: decodedTokenPayload;
}

export interface decodedTokenPayload extends JwtPayload {
  role: ROLES;
  status: ROLE_STATUS;
  email: string;
  id: string;
}
