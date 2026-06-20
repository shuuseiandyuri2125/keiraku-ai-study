#!/bin/zsh

APP_FILE="/Users/shuusei/Documents/Codex/2026-06-20/1-7-1-ai-ai-3/outputs/keiraku-ai-study/index.html"
APP_URL="file://${APP_FILE}"

if [ -x "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" ]; then
  nohup "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --new-window "$APP_URL" >/tmp/keiraku-ai-study-open.log 2>&1 &
  exit 0
fi

if [ -x "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" ]; then
  nohup "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge" --new-window "$APP_URL" >/tmp/keiraku-ai-study-open.log 2>&1 &
  exit 0
fi

if [ -x "/Applications/Safari.app/Contents/MacOS/Safari" ]; then
  nohup "/Applications/Safari.app/Contents/MacOS/Safari" "$APP_URL" >/tmp/keiraku-ai-study-open.log 2>&1 &
  exit 0
fi

open "$APP_FILE"
