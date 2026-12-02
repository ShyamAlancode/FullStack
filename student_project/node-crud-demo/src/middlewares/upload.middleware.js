const multer = require("multer");
const path = require("path");

const storage = multer.memoryStorage();

const allowed_extensions = [".jpg", ".jpeg", ".png", ".webp"];

const file_filter = (req, file, cb) => {
  const extension = path.extname(file.originalname).toLowerCase();

  const allowed_mime_types = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (
    allowed_extensions.includes(extension) &&
    allowed_mime_types.includes(file.mimetype)
  ) {
    cb(null, true);
  } else {
    cb(new Error("Only .jpg, .jpeg, .png, and .webp image files are allowed."), false);
  }
};

const upload = multer({
  storage,
  fileFilter: file_filter,
  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

module.exports = upload;