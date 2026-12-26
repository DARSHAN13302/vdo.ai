# VDO.ai Vercel entry bridge

The full VDO.ai application remains on its canonical AppDeploy origin because
AppDeploy injects the private `@appdeploy/client` runtime during its own build.
That module is intentionally not replaced with a fake SDK or a production CI shim.

This directory is the Vercel project's isolated root. It serves an HTTP 307
redirect to the verified production AppDeploy app:

- https://vidscope-ai-al7ecb.v2.appdeploy.ai/

The handoff preserves the AppDeploy authentication, API client, serverless
backend and media-upload flow on their intended first-party origin.

Do not change the Vercel root directory back to the repository root unless the
AppDeploy SDK has been ported and production-authenticated end-to-end tests pass.

## Vercel linked deployment

The linked Vercel project `vdo-ai-static-bridge` uses this directory as its root,
builds the fallback `index.html` into `dist/`, and keeps the full AppDeploy
application and private SDK source at the repository root untouched.
