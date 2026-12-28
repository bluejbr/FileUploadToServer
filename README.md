File Upload

A minimal Express project for uploading files, parsing them with formidable, and saving them safely to disk via fs.

A lightweight tool for quickly sending files from my phone to my PC. 🎃

Run Details

Install dependencies and start the server (bind to 0.0.0.0 so your phone can reach it over LAN):


node app.js


Find your PC's local IPv4 address:

ipconfig


Connect your phone and PC to the same Wi-Fi network, then open:

http://<IPv4-Address>:3000


Uploaded files are saved to uploads/. If the page does not load on your phone, allow TCP port 3000 for Private networks in Windows Defender Firewall.
