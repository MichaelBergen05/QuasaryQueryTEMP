#!/bin/bash

# Simple Celestia config updater
OBJECT_NAME="$1"
CONFIG_FILE="/usr/share/celestia/start.cel"

echo "Setting Celestia to: $OBJECT_NAME"

# Backup the config
sudo cp "$CONFIG_FILE" "$CONFIG_FILE.backup"

# Update the select line
sudo sed -i "s|select {object \".*\"|select {object \"$OBJECT_NAME\"|" "$CONFIG_FILE"

mpv --af=lavfi=[adelay=3000] ~/Programing/QuasarQuery/backend/outputs/audio/story.mp3 &
MUSIC_PID=$!
mpv --loop-file=inf --volume=50 ~/Programing/QuasarQuery/backend/outputs/audio/soundtrack.mp3 &
MUSIC_PID2=$!
celestia 
kill $MUSIC_PID
kill $MUSIC_PID2
