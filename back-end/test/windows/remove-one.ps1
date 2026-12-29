param([string] $id)
curl -X DELETE "http://localhost:8000/photos/$id" -v
