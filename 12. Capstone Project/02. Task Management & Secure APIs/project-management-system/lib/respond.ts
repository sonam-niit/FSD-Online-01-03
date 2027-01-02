// Every endpoint answers in one of two shapes:
//   { success: true,  data }
//   { success: false, error: { code, message, details? } }
import { NextResponse } from "next/server";
import { ApiError } from "./errors";

export const ok = (data: unknown, status = 200) =>
  NextResponse.json({ success: true, data }, { status });

export function errorResponse(error: unknown) {
  const e = toApiError(error);
  return NextResponse.json(
    { success: false, error: { code: e.code, message: e.message, details: e.details } },
    { status: e.status }
  );
}

// Central error strategy: known errors keep their message, unknown ones are hidden
function toApiError(error: unknown): ApiError {
  if (error instanceof ApiError) return error;
  const e = error as { name?: string; code?: number };
  if (e?.name === "ValidationError") return new ApiError("VALIDATION_ERROR", "Invalid data");
  if (e?.name === "CastError") return new ApiError("BAD_REQUEST", "Invalid value or ID");
  if (e?.code === 11000) return new ApiError("CONFLICT", "That record already exists");
  console.error(error);
  return new ApiError("INTERNAL_ERROR", "Something went wrong");
}
