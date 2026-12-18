import { db } from '../db/db';

const ALLOWED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'image/gif',
  'image/heic',
  'image/heif'
];

const ALLOWED_VIDEO_TYPES = [
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/ogg',
  'video/x-m4v',
  'video/3gpp'
];

const MAX_IMAGE_BYTES = 10 * 1024 * 1024; // 10 MB
const MAX_VIDEO_BYTES = 50 * 1024 * 1024; // 50 MB

export function isVideoMimeType(mimeType?: string): boolean {
  return Boolean(mimeType && mimeType.toLowerCase().startsWith('video/'));
}

export function validateMediaFile(
  file: File,
  options: { allowVideo?: boolean } = {}
): { valid: boolean; error?: string } {
  const { allowVideo = false } = options;
  const type = (file.type || '').toLowerCase();

  const isImage = type.startsWith('image/') || ALLOWED_IMAGE_TYPES.includes(type);
  const isVideo = type.startsWith('video/') || ALLOWED_VIDEO_TYPES.includes(type);

  if (isImage) {
    if (file.size > MAX_IMAGE_BYTES) {
      return { valid: false, error: 'Image size must be 10 MB or less.' };
    }
    return { valid: true };
  }

  if (allowVideo && isVideo) {
    if (file.size > MAX_VIDEO_BYTES) {
      return { valid: false, error: 'Video size must be 50 MB or less.' };
    }
    return { valid: true };
  }

  return {
    valid: false,
    error: allowVideo
      ? 'Please select a valid photo (JPEG, PNG, WebP) or video (MP4, WebM, MOV).'
      : 'Only JPEG, PNG, and WebP images are supported.'
  };
}

export function validateImageFile(file: File): { valid: boolean; error?: string } {
  return validateMediaFile(file, { allowVideo: false });
}

export async function saveLocalPhoto(
  file: File,
  relatedType: 'exercise' | 'food',
  relatedId: number,
  existingPhotoId?: number,
  options?: { allowVideo?: boolean }
): Promise<number> {
  const allowVideo = options?.allowVideo ?? relatedType === 'exercise';
  const check = validateMediaFile(file, { allowVideo });
  if (!check.valid) {
    throw new Error(check.error);
  }

  return await db.transaction('rw', [db.localPhotos], async () => {
    if (existingPhotoId) {
      await db.localPhotos.delete(existingPhotoId);
    }
    const id = await db.localPhotos.add({
      relatedType,
      relatedId,
      blob: file,
      mimeType: file.type || (allowVideo ? 'application/octet-stream' : 'image/jpeg'),
      fileName: file.name,
      createdAt: new Date().toISOString()
    });
    return Number(id);
  });
}

export async function deleteLocalPhoto(photoId: number) {
  await db.localPhotos.delete(photoId);
}
