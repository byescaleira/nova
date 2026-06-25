export interface ApiError {
  code: string;
  message: string;
}

export function isApiError(err: unknown): err is ApiError {
  return (
    typeof err === "object" &&
    err !== null &&
    typeof (err as ApiError).code === "string" &&
    typeof (err as ApiError).message === "string"
  );
}

export function toApiError(err: unknown): ApiError {
  if (isApiError(err)) {
    return err;
  }
  return {
    code: "unknown",
    message:
      err instanceof Error
        ? err.message
        : "Something went wrong. Please try again.",
  };
}

export const errorMessages: Record<string, string> = {
  invalid_body: "The request was malformed. Try refreshing the page.",
  missing_field: "Please fill in all required fields.",
  invalid_value: "One of the values you entered is not valid.",
  unauthorized: "You need to be authenticated to do that.",
  forbidden: "You don't have permission to do that.",
  conflict: "That already exists or conflicts with the current state.",
  internal_error: "Something went wrong on our side. Please try again.",
  not_found: "The requested resource was not found.",
  unknown: "Something went wrong. Please try again.",
};

export function friendlyError(err: unknown): string {
  const api = toApiError(err);
  return errorMessages[api.code] || api.message || errorMessages.unknown;
}
