#!/bin/bash

curl -sS -X POST \
  -F "photo=@/root/projects/photos/back-end/test/image-1.jpg" \
  -F "photo=@/root/projects/photos/back-end/test/image-1.jpg" \
  -F "photo=@/root/projects/photos/back-end/test/image-1.jpg" \
  -F "photo=@/root/projects/photos/back-end/test/image-1.jpg" \
  http://localhost:8000/photos | jq
