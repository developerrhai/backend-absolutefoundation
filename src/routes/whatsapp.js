// const express = require("express");
// const router  = express.Router();
// const { sendReport, sendInvoice, uploadInvoiceImage } = require("../controllers/whatsappController");
// const multer  = require("multer");
// const path    = require("path");
// const { v4: uuidv4 } = require("uuid");

// Multer config — saves to /public/invoices/
// const storage = multer.diskStorage({
//  destination: (req, file, cb) => {
//    const dir = path.join(__dirname, "../public/invoices");
    // Create folder if it doesn't exist
 //   require("fs").mkdirSync(dir, { recursive: true });
 //   cb(null, dir);
//  },
//  filename: (req, file, cb) => {
//    cb(null, `invoice-${uuidv4()}.png`);
//  },
// });
//  const upload = multer({ storage });

  
//  router.post("/send-report", sendReport);
//  router.post("/upload-invoice",    upload.single("image"), uploadInvoiceImage);
//  router.post("/send-invoice",      sendInvoice);
 
//  module.exports = router;



const express  = require("express");
const router   = express.Router();
const multer   = require("multer");
const path     = require("path");
const fs       = require("fs");
const { v4: uuidv4 } = require("uuid");
const { sendReport, sendInvoice, uploadInvoiceImage } = require("../controllers/whatsappController");

// Ensure upload folder exists
const uploadDir = path.join(process.cwd(), "uploads/invoices");
fs.mkdirSync(uploadDir, { recursive: true });

// Multer — save uploaded invoice images to /public/invoices/
const storage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, uploadDir),
  filename:    (_req, _file, cb) => cb(null, `invoice-${uuidv4()}.png`),
});
const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB max
  fileFilter: (_req, file, cb) => {
    if (file.mimetype.startsWith("image/")) cb(null, true);
    else cb(new Error("Only image files allowed"));
  },
});

router.post("/send-report",    sendReport);
router.post("/upload-invoice", upload.single("image"), uploadInvoiceImage);
router.post("/send-invoice",   sendInvoice);

module.exports = router;
