# Changelog

## 1.5.2

### Fixed

- The server uses version 3.4 of the TypeScript SDK. Many errors from the API that showed `[unknown]` show their category now, such as `[validation]` or `[provider]`.
- `run` no longer gives up on a task when the API has had no record of it for 30 seconds. The API took the task, which keeps running and is billed, so `run` waits for its result.

## 1.5.1

### Fixed

- The server reports its own version to the client. It said 1.0.0.

## 1.5.0

### Added

- `list_models` gives each model's starting price, worked out from its rates, in place of the pricing summary.

### Fixed

- A request that timed out could be sent again and run, and be billed, twice. The server now uses version 2.1 of the TypeScript SDK, which sends a request again only when that cannot run it twice. An error after a task was accepted gives its `taskUUID` and how to read the result.
- The tool descriptions no longer give `google:gemma@4-31b` as an example, since that model is served only on the OpenAI-compatible endpoints.

## 1.4.0

### Server instructions

The server now sends instructions describing what it is for, so a client can
tell an agent how to use these tools without being told separately.

### Idempotent hints

Read-only tools are annotated as idempotent. A client that retries a failed
call can now tell which tools are safe to retry on their own.

## Earlier versions

Releases before 1.4.0 predate this file and have no entry here. The commit
history on GitHub is the record for those.
