const express = require('express'); // Correct spelling
const router = express.Router(); // Correct spelling
const path = require('path');
const multer = require('multer');
const fs = require('fs'); // Required to check and create directories
const db = require('../dbconfig');




// Base upload directory
const uploadDir = path.join(__dirname, '../files');

// Set up Multer for file uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // const { parentId, menuname } = req.params.id; // Ensure these parameters are in req.body
        const uploadDirPath = path.join(uploadDir,'helloworld');

        //console.log(uploadDirPath, "uploadDirPath");
        // Ensure the 'files' and component-specific folder exist
        //   if (!fs.existsSync(uploadDir)) {
        //    fs.mkdirSync(uploadDir); // Create 'files' directory if it doesn't exist
        //  }
        //  if (!fs.existsSync(uploadDirPath)) {
        //    fs.mkdirSync(uploadDirPath); // Create component-specific directory if it doesn't exist
        //  }
        // Ensure that the folder exists, creating it if necessary
        fs.mkdirSync(uploadDirPath, { recursive: true });

        cb(null, uploadDirPath); // Specify the directory to save the uploaded files
    },
    filename: (req, file, cb) => {
        const timestamp = Date.now().toString(36);
        const randomNum = Math.floor(Math.random() * 1000).toString(36);
        const fileExt = path.extname(file.originalname);

        cb(null, `${timestamp}-${randomNum}${fileExt}`);
    },
});

const upload = multer({ storage: storage });

router.post('/uploadimage', (req, res) => {
    //console.log(req.body, "req.protocol");

    const uploadHandler =  upload.array('file', 10) ;

    uploadHandler(req, res, (err) => {
        //console.log(req.body.id, "id");
        //console.log(req.files.length, "req");

        if (err) {
            return res.status(500).json({ error: 'File upload failed!', details: err.message });
        }

        // Handle single or multiple files consistently
        const files = req.file ? [req.file] : [];
        if (files.length === 0) {
            return res.status(400).json({ error: 'No file uploaded' });
        }

        // Construct file paths based on uploaded files
        const filePaths = files.map(file => `/interior_images/${req.body.menuname}_${req.body.parentId}/${file.filename}`);

        // Respond with success and file paths
        res.status(200).json({
            message: 'File(s) uploaded successfully',
            filePaths: filePaths
        });
    });


    // //console.log('Request Body:', req);
    // //console.log('Uploaded File:', req.file);

    // if (req.file) {
    //   res.status(200);
    // } else {
    //   res.status(400).json({ message: 'File upload failed' });
    // }
});


module.exports = router