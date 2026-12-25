#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "${BASH_SOURCE[0]}")/.."
case "${#}:${1:-}" in
  1:tokens)
    node scripts/validate-dtcg.mjs
    node scripts/contrast-check.mjs
    node --test test/tokens.test.mjs
    ;;
  *)
    echo "usage: agent-check.sh tokens" >&2
    exit 64
    ;;
esac
