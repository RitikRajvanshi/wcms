const express = require('express'); // Correct spelling
const router = express.Router(); // Correct spelling
const path = require('path');
const multer = require('multer');
const fs = require('fs'); // Required to check and create directories
const db = require('../dbconfig');

// // Base upload directory
// const uploadDir = path.join(__dirname, 'files');

// // Multer setup: configure storage for uploaded images
// const storage = multer.diskStorage({
//     destination: async(req, file, cb) => {
//       try { 
//         const { id } = req.params;   
//         const componentId = parseInt(id, 10);
//         console.log(req.params.id, typeof componentId, "parameter")
//         const query = `SELECT component_name FROM tbl_component WHERE component_id = $1`;
//         console.log(query, "result.values");

//         const result = await db.query(query, [6]);
//         console.log(result, "result.values");

//         if (result.rows.length > 0) {
//             const foldername = result.rows[0].component_name;
//             const newFolderName = '' + foldername.trim();
//             console.log(newFolderName, "foldername")
//             cb(null, path.join(uploadDir, 'mainslider')); // Set the upload directory
//         } else {
//             cb(new Error('Component not found'), null); // Handle no result
//         }
//     } catch (error) {
//         cb(error, null); // Handle query error
//     }
//     },
//     filename: (req, file, cb) => {
//        // Use Date.now() to get a unique timestamp
//     const uniqueName = new Date().valueOf() + '_' + file.originalname;
//     cb(null, uniqueName);
//     }
//   });

// //   // Multer file filter to allow only image uploads
// const fileFilter = (req, file, cb) => {
//     const allowedTypes = ['image/jpg', 'image/jpeg', 'image/png', 'image/gif', 'image/webp'];
//     if (allowedTypes.includes(file.mimetype)) {
//       cb(null, true); // Accept file
//     } else {
//       cb(new Error('Invalid file type. Only JPG, PNG, and GIF files are allowed!'), false); // Reject file
//     }
//   };
  
//   // Multer setup
//   const upload = multer({
//     storage: storage,
//     limits: { fileSize: 1024 * 1024 * 2 }, // 2MB size limit
//     fileFilter: fileFilter
//   });


// const upload = multer({
//   dest: './files/mainSlider/',
//   limits: { fieldSize: 25 * 1024 * 1024 },
//   fileFilter(req, file, cb) {
//     if (!file.originalname.match(/\.(jpg|JPG|jpeg|JPEG|png|PNG)$/)) {
//       return cb(new Error('Only image files are allowed!'));
//     }
//     cb(null, true);
//   }
// });

// Example route for mainslider upload
// router.post('/:id', upload.single('files'), (req, res) => {
//   // if(err){
//   //   console.error(err);
//   // }

//   //   if (!req.file) {
//   //     return res.status(400).json({ message: 'No file uploaded or file type invalid' });
//   //   }
//   //   const filepath = req.file.path;
//   //   return res.status(200).json({
//   //     message: 'File uploaded successfully',
//   //     filename: req.file.filename,
//   //     filepath: filepath,
//   //   });

//   if (req.file) {
//     const filepath = req.file.path;
//     return res.status(200).json({
//       message: 'File uploaded successfully',
//       filename: req.file.filename,
//       filepath: filepath,
//     });
//   } else {
//     return res.status(400).json({ message: 'No file uploaded or file type invalid' });
//   }
//   });

// Route for file upload
// router.post('/:id', (req, res) => {
//   upload.single('files')(req, res, function (err) {
//     if (err instanceof multer.MulterError) {
//       // Handle Multer-specific errors (file too large, invalid file type, etc.)
//       return res.status(400).json({ message: err.message });
//     } else if (err) {
//       // Handle other errors (e.g., DB query errors)
//       return res.status(500).json({ message: err.message });
//     }

//     // If no file uploaded
//     if (!req.file) {
//       return res.status(400).json({ message: 'No file uploaded or file type invalid' });
//     }

//     // Success response with file details
//     const filepath = req.file.path;
//     return res.status(200).json({
//       message: 'File uploaded successfully',
//       filename: req.file.filename,
//       filepath: filepath,
//     });
//   });
// });

// Base upload directory
const uploadDir = path.join(__dirname, '../files');

// Multer setup: configure storage for uploaded images
const storage = multer.diskStorage({
  destination: async (req, file, cb) => {
    try {
      console.log(req.params, "request parameters"); // Log all request parameters
      const id = req.params.id;

      const componentId = parseInt(id.replace(':', ''), 10); // Remove colon and convert to number
      console.log(id, "request parameters"); // Log all request parameters

      if (!id || isNaN(id)) {
        console.log('Invalid id')
      }
      console.log(componentId, typeof componentId, "parsed componentId");

      const query = `SELECT component_name FROM tbl_component WHERE component_id = $1`;

      const result = await db.query(query, [componentId]);
      console.log(result.rows[0], "result.values");

      if (result.rows.length > 0) {
        const foldername = result.rows[0].component_name;
        const newFolderName = foldername.replace(/\s+/g, '');
        const uploadDirPath = path.join(uploadDir, newFolderName);

       // Ensure the 'files' and component-specific folder exist
       if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir); // Create 'files' directory if it doesn't exist
      }
      if (!fs.existsSync(uploadDirPath)) {
        fs.mkdirSync(uploadDirPath); // Create component-specific directory if it doesn't exist
      }

        console.log(uploadDirPath, "uploadDirPath");
        cb(null, uploadDirPath); // Set the upload directory
      } else {
        cb(new Error('Component not found'), null); // Handle no result
      }
    } catch (error) {
      console.log(error);

      cb(error, null); // Handle query error
    }
  },
  filename: (req, file, cb) => {
    // Use Date.now() to get a unique timestamp
    const uniqueName = new Date().valueOf() + '_' + file.originalname;
    cb(null, uniqueName);
  }
});

// Multer file filter to allow only image uploads
const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpg', 'image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true); // Accept file
  } else {
    cb(new Error('Invalid file type. Only JPG, PNG, and GIF files are allowed!'), false); // Reject file
  }
};

// Multer setup
const upload = multer({
  storage: storage,
  limits: { fileSize: 1024 * 1024 * 2 }, // 2MB size limit
  fileFilter: fileFilter
});

// Route for file upload
router.post('/:id', (req, res) => {
  upload.single('files')(req, res, function (err) {
    if (err instanceof multer.MulterError) {
      console.log(err)
      // Handle Multer-specific errors (file too large, invalid file type, etc.)
      return res.status(400).json({ message: err.message });
    } else if (err) {
      console.log(err)

      // Handle other errors (e.g., DB query errors)
      return res.status(500).json({ message: err.message });
    }

    // If no file uploaded
    if (!req.file) {
      console.log(err);
      return res.status(400).json({ message: 'No file uploaded or file type invalid' });
    }

    // Success response with file details
    const filepath = req.file.path;
    return res.status(200).json({
      message: 'File uploaded successfully',
      filename: req.file.filename,
      filepath: filepath,
    });
  });
});

// updating an existing image
router.post('/updateImage/:id/:itemId', async (req, res) => {
  // Multer middleware to handle file upload
  upload.single('files')(req, res, async function (err) {

    if (err instanceof multer.MulterError) {
      return res.status(400).json({ message: err.message });
    } else if (err) {
      return res.status(500).json({ message: err.message });
    }

    // Check if a file was uploaded
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded or file type invalid' });
    }

    try {
      const itemId = req.params.itemId;

      const item_id = parseInt(itemId.replace(':', ''), 10); // Remove colon and convert to number
      console.log(item_id, "request parameters"); // Log all request parameters


      // const itemId = parseInt(req.params.itemId, 10);
      // console.log(req.params, "itemId");
      // Retrieve existing image from DB
      const query = `SELECT image FROM tbl_component_details WHERE item_id = $1`;
      const result = await db.query(query, [item_id]);

      if (result.rows.length > 0) {
        const oldImagePath = result.rows[0].image;
        console.log(oldImagePath);
        console.log(fs.existsSync(oldImagePath))

        // Delete old image if it exists
        // this code is not working
        // if (oldImagePath && fs.existsSync(oldImagePath)) {
        //   fs.unlinkSync(oldImagePath); // Remove old image file
        //   console.log(`Old image ${oldImagePath} deleted`);
        // }
        // // Update the database with the new image path
        const filepath = req.file.path;
        // const updateQuery = `UPDATE tbl_component_details SET image = $1 WHERE item_id = $2`;
        // await db.query(updateQuery, [newImagePath, componentId]);

        return res.status(200).json({
          message: 'Image updated successfully',
          filename: req.file.filename,
          filepath: filepath,
        });
      } else {
        return res.status(404).json({ message: 'Component not found' });
      }
    } catch (error) {
      console.log(error);
      return res.status(500).json({ message: 'Failed to update image' });
    }
  });
});



module.exports = router