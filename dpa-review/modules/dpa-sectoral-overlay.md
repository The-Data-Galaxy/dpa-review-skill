# DPA Sectoral Overlay Gate

Run before term-by-term review when the data type is known or can be asked. This is optional in the sense that ordinary DPA review can continue when data is unknown, but the gap must be visible.

## Ask / Check

Does the processing involve:

- financial account data, nonpublic personal information, payment or credit data;
- protected health information or health-related regulated data;
- education records or student data;
- children's data;
- biometric, precise location, government ID, communications metadata, video-viewing, carrier, DMV, call/SMS consent, or other regulated categories;
- China sensitive personal information, important data, CIIO-related data, or large-scale personal information;
- employee data or other data subject category with special handling.

## Output Values

```text
sectoral_overlay_status: none_identified / possible / confirmed / unknown
overlay_tracks:
effect_on_dpa_review:
current_law_verification_needed:
```

## Rules

- If confirmed or possible, treat the overlay as a separate issue track. Do not say the DPA is adequate merely because it is generally GDPR-style complete.
- If unknown, include it in missing facts and avoid final signing confidence.
- For open-source-lite review, flag current-law verification needs instead of claiming live regulatory currency.
