import { v2 as cloudinary } from 'cloudinary';
import { env } from './env.js';

const parseCloudinaryUrl = (url) => {
  const match = url?.match(/^cloudinary:\/\/([^:]+):([^@]+)@([^/?]+)/);
  if (!match) return null;
  return { api_key: match[1], api_secret: match[2], cloud_name: match[3] };
};

export const configureCloudinary = () => {
  const fromUrl = parseCloudinaryUrl(env.cloudinary.url);

  if (fromUrl) {
    cloudinary.config({ ...fromUrl, secure: true });
    console.log(`[cloudinary] Connected to cloud: ${fromUrl.cloud_name}`);
    return true;
  }

  if (env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret) {
    cloudinary.config({
      cloud_name: env.cloudinary.cloudName,
      api_key: env.cloudinary.apiKey,
      api_secret: env.cloudinary.apiSecret,
      secure: true,
    });
    console.log(`[cloudinary] Connected to cloud: ${env.cloudinary.cloudName}`);
    return true;
  }

  console.warn('[cloudinary] Not configured — dev uploads use local storage');
  return false;
};

export const isCloudinaryReady = () =>
  Boolean(parseCloudinaryUrl(env.cloudinary.url) ||
    (env.cloudinary.cloudName && env.cloudinary.apiKey && env.cloudinary.apiSecret));

export { cloudinary };
