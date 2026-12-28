const exp = require('express');
const fs = require('fs');
const path = require('path');
const bodyParser = require('body-parser');
const formidable = require('formidable'); 

const app = exp();


app.use(bodyParser.urlencoded({ extended: true }))
app.use(exp.static(path.join(__dirname, 'public')));

app.get('/', (req,res) => {
    return res.sendFile(path.join(__dirname, 'index.html'));
})

app.post('/file', (req, res) => {
    const form = new formidable.IncomingForm();
  
    form.parse(req, async (err, fields, files) => {
      if (err) {
        console.error(err);
        return res.status(400).send('Error processing the file upload.');
      }
  
      const uploaded = Array.isArray(files.email) ? files.email[0] : files.email;
      if (!uploaded) {
        return res.status(400).send('No file uploaded.');
      }
  
      const tempPath = uploaded.filepath;
      const uploadDir = path.join(__dirname, 'uploads');
      const safeName = `${Date.now()}-${path.basename(uploaded.originalFilename || 'upload.bin')}`;
      const destPath = path.join(uploadDir, safeName);
  
      try {
        await fs.promises.mkdir(uploadDir, { recursive: true });
  
    
        try {
          await fs.promises.rename(tempPath, destPath);
        } catch (moveErr) {
          if (moveErr.code !== 'EXDEV') throw moveErr;
          await fs.promises.copyFile(tempPath, destPath);
          await fs.promises.unlink(tempPath);
        }
  
        return res.status(200).json({
          message: 'File uploaded successfully',
          filename: safeName,
          path: destPath,
        });
      } catch (saveErr) {
        console.error(saveErr);
        return res.status(500).send('Failed to save file.');
      }
    });
});

app.get('/database',(req,res) => {
    return res.sendFile(path.join(__dirname,'uploads', 'database.html'));
})

app.listen(3000, () => {
    console.log('Server is running on port 3000');
})