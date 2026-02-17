# Salla Functions SDK Types (Corrected)

TypeScript type definitions for Salla Functions SDK with proper `Resp` type enforcement.

## Usage

```typescript
export default async (context: CompanyContext): Promise<Resp> => {
  return Resp.success().setMessage("Operation successful");
};
```

## CDN URL

```
https://cdn.jsdelivr.net/gh/muhammad-shaeel/salla-types-corrected@main/salla-functions-sdk.d.ts
```

## Changes

This version fixes the `Resp` type enforcement issues:
- `Resp` is now a proper union type (`SuccessResponse | ErrorResponse`)
- Builder methods return response types instead of `this`
- TypeScript properly catches invalid return values
