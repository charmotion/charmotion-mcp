#!/bin/sh
# Search Charmotion's guides over MCP. No account needed for this tool.
#   sh examples/curl.sh "add rive animation to next.js"
QUERY="${1:-rive vs lottie}"
curl -s https://charmotion.app/mcp \
  -H 'content-type: application/json' \
  -H 'accept: application/json, text/event-stream' \
  -d "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"tools/call\",\"params\":{\"name\":\"find_animation_guide\",\"arguments\":{\"query\":\"$QUERY\"}}}"
echo
