#!/bin/bash
# PostToolUse hook: auto-format files with Prettier after Edit/Write tool calls.
# Receives a JSON payload on stdin with tool_input.file_path.

FILE=$(jq -r '.tool_input.file_path // empty' 2>/dev/null)

if [ -n "$FILE" ] && [ -f "$FILE" ]; then
  npx prettier --write "$FILE" --log-level silent 2>/dev/null || true
fi
