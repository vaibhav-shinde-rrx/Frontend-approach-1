# AssetHealthTrend

Decorative landing-panel trend strip used on the login page.

## Purpose

- Represent screenshot composition for asset-health bars.
- Keep styling token-based and reusable.

## Props

- None (v1 static display for decorative use).

## Usage

```tsx
import { AssetHealthTrend } from "@/components/shared/login/AssetHealthTrend"
```

## Token rules

- Bar colors must use semantic token classes (`bg-primary/*`, `bg-success`).
- Text must use `text-muted-foreground` and `text-success`.
- No raw hex/rgb values.
