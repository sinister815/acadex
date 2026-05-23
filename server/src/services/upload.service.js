import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { env } from '../config/env.js';
import { isCloudinaryReady } from '../config/cloudinary.js';
import { uploadToCloudinary, deleteFromCloudinary } from './cloudinary.service.js';
import { ApiError } from '../utils/ApiError.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const UPLOAD_DIR = path.join(__dirname, '../../uploads');

export const isCloudinaryConfigured = () => isCloudinaryReady();

const ensureUploadDir = () => {
  if (!fs.existsSync(UPLOAD_DIR)) {
    fs.mkdirSync(UPLOAD_DIR, { recursive: true });
  }
};

export const uploadFile = async (file) => {
  const isPdf = file.mimetype === 'application/pdf';
  const ext = path.extname(file.originalname) || (isPdf ? '.pdf' : '.jpg');

  if (isCloudinaryConfigured()) {
    const result = await uploadToCloudinary(file.buffer, {
      folder: 'smart-notes/uploads',
      resourceType: isPdf ? 'raw' : 'image',
      format: isPdf ? 'pdf' : undefined,
    });
    return {
      url: result.secure_url,
      publicId: result.public_id,
      format: result.format,
      bytes: result.bytes,
      resourceType: result.resource_type,
      storage: 'cloudinary',
    };
  }

  if (env.nodeEnv === 'production') {
    throw ApiError.badRequest(
      'File storage not configured. Add Cloudinary credentials to .env'
    );
  }

  ensureUploadDir();
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}${ext}`;
  const filepath = path.join(UPLOAD_DIR, filename);
  fs.writeFileSync(filepath, file.buffer);

  return {
    url: `/uploads/${filename}`,
    publicId: filename,
    format: ext.replace('.', ''),
    bytes: file.size,
    resourceType: isPdf ? 'raw' : 'image',
    storage: 'local',
  };
};

export const deleteFile = async (fileMeta) => {
  if (!fileMeta?.publicId) return;

  if (fileMeta.storage === 'cloudinary' || isCloudinaryConfigured()) {
    await deleteFromCloudinary(fileMeta.publicId, fileMeta.resourceType || 'raw');
    return;
  }

  const filepath = path.join(UPLOAD_DIR, fileMeta.publicId);
  if (fs.existsSync(filepath)) fs.unlinkSync(filepath);
};
