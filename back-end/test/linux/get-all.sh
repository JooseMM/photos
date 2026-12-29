#!/bin/bash
curl "http://localhost:8000/photos?limit=5&&offset=0" -v | jq
