# Ingest service (Sprint 3)

Always-on service that receives photos from the photographer's camera during a
session and files them into the right booking's album.

Planned design:

1. The camera (for example a Sony a7 IV, FTP "auto transfer when shot") joins a
   pocket 5G router and sends each JPEG by FTP to this service.
2. The service checks which booking is "in session" for that photographer.
3. It uploads the original to Cloudflare R2, makes a thumbnail, and records the
   photo (album, size, taken time) in Supabase.
4. The customer's vault updates live.

Hosting: Render (a normal always-on server; serverless hosting cannot keep an
FTP server listening). See docs/decisions/0003-hosting.md.
