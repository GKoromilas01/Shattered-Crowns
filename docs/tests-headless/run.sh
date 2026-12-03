#!/bin/bash
# usage: run.sh script.py out
cd /home/claude/shattered-crowns
python3 -m http.server 8766 >/dev/null 2>&1 &
S=$!
sleep 2
cd /tmp
python3 "$1" > "$2" 2>&1
kill $S
