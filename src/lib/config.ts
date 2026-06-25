// ---------------------------------------------------------------------------
// Nova configuration
// ---------------------------------------------------------------------------
// Edit this file when dropping the template into a new project.

import {
  Fingerprint,
  KeyRound,
  Network,
  Shield,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export type Guide = {
  icon: LucideIcon;
  title: string;
  body: string;
  accent: "pulsar" | "nebula" | "teal" | "supernova";
};

export type ErrorCode = {
  code: string;
  status: string;
  meaning: string;
};

export type NavItem = {
  id: string;
  label: string;
};

export const projectName = "Nova";
export const projectTagline = "Reusable documentation for your API";
export const projectDescription =
  "Nova turns a live OpenAPI spec into a brutalist, interactive documentation site. Drop it in, point it at your spec, and ship.";

export const baseUrl =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.example.com";

export const specUrl = `${baseUrl}/docs/swagger.json`;

export const projectLinks = {
  github: "https://github.com/byescaleira/nova",
  website: "https://byescaleira.com",
  twitter: "https://x.com/byescaleira",
};

export const navItems: NavItem[] = [
  { id: "intro", label: "Introduction" },
  { id: "guides", label: "Getting started" },
  { id: "models", label: "Data models" },
  { id: "reference", label: "API reference" },
  { id: "errors", label: "Errors" },
];

export const guides: Guide[] = [
  {
    icon: Fingerprint,
    title: "Authentication",
    body: "Understand how clients authenticate against your API.",
    accent: "pulsar",
  },
  {
    icon: Shield,
    title: "Authorization",
    body: "Roles, scopes, and permissions modeled in your spec.",
    accent: "teal",
  },
  {
    icon: Network,
    title: "Introspection",
    body: "Validate tokens and sessions from any downstream service.",
    accent: "teal",
  },
  {
    icon: KeyRound,
    title: "Service tokens",
    body: "Machine-to-machine credentials and scoped access.",
    accent: "pulsar",
  },
];

export const errorCodes: ErrorCode[] = [
  {
    code: "invalid_body",
    status: "400",
    meaning: "Malformed request body or missing fields.",
  },
  {
    code: "missing_field",
    status: "400",
    meaning: "A required field is empty.",
  },
  {
    code: "invalid_value",
    status: "400",
    meaning: "One of the values is not valid.",
  },
  {
    code: "unauthorized",
    status: "401",
    meaning: "Not authenticated or session expired.",
  },
  {
    code: "forbidden",
    status: "403",
    meaning: "Authenticated but not allowed.",
  },
  {
    code: "not_found",
    status: "404",
    meaning: "Resource does not exist.",
  },
  {
    code: "conflict",
    status: "409",
    meaning: "Resource already exists or conflicts.",
  },
  {
    code: "internal_error",
    status: "500",
    meaning: "Unexpected server error.",
  },
];
