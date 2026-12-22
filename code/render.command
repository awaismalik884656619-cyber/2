#!/bin/bash
cd "$(dirname "$0")" && npm install && npm run gates && VIDEO=03_lantern_knocks npx remotion render src/index.ts Video out/03_lantern_knocks_2160x3840.mp4 --codec=h264 --concurrency=1
