curl.exe -sS -X POST `
  -F "photo=@C:\Users\jose.moreno\Pictures\image-1.jpg" `
  -F "photo=@C:\Users\jose.moreno\Pictures\image-2.jpg" `
  -F "photo=@C:\Users\jose.moreno\Pictures\image-3.gif" `
  http://localhost:8000/photos
