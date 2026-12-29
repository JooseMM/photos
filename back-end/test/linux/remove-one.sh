#!/bin/bash
id=$1
curl -X DELETE "http://localhost:8000/photos/$id" -v
