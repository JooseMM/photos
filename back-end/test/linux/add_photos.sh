#!/bin/bash

curl -sS -X POST \
  -F "photo=@/home/maurus/Pictures/images.jpg" \
  http://localhost:8000/photos | jq
