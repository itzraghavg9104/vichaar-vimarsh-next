// Cloudinary configuration and utilities

export interface CloudinaryConfig {
    cloudName: string;
    uploadPreset: string;
}

export interface CloudinaryUploadResult {
    public_id: string;
    secure_url: string;
    url: string;
    width: number;
    height: number;
    format: string;
    bytes: number;
    resource_type: 'image' | 'video';
}

// Get Cloudinary configuration from environment variables
export const getCloudinaryConfig = (): CloudinaryConfig => {
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const uploadPreset = process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET;

    if (!cloudName || !uploadPreset) {
        throw new Error('Cloudinary configuration is incomplete. Please check your environment variables.');
    }

    return { cloudName, uploadPreset };
};

// Generate Cloudinary upload URL
export const getUploadUrl = (resourceType: 'image' | 'video' = 'auto' as 'image' | 'video'): string => {
    const { cloudName } = getCloudinaryConfig();
    return `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;
};

// Generate optimized delivery URL
export const getOptimizedUrl = (
    publicId: string,
    options: {
        width?: number;
        height?: number;
        quality?: 'auto' | number;
        format?: 'auto' | 'webp' | 'jpg' | 'png';
        crop?: 'fill' | 'fit' | 'scale' | 'crop' | 'thumb' | 'limit' | 'pad';
        gravity?: 'auto' | 'face' | 'center';
    } = {}
): string => {
    const { cloudName } = getCloudinaryConfig();

    const {
        width,
        height,
        quality = 'auto',
        format = 'auto',
        crop = 'fill',
        gravity,
    } = options;

    const transforms: string[] = [];

    if (width) transforms.push(`w_${width}`);
    if (height) transforms.push(`h_${height}`);
    if (crop) transforms.push(`c_${crop}`);
    if (gravity) transforms.push(`g_${gravity}`);
    if (quality) transforms.push(`q_${quality}`);
    if (format) transforms.push(`f_${format}`);

    const transformString = transforms.length > 0 ? `/${transforms.join(',')}` : '';

    return `https://res.cloudinary.com/${cloudName}/image/upload${transformString}/${publicId}`;
};

// Generate video URL
export const getVideoUrl = (
    publicId: string,
    options: {
        width?: number;
        height?: number;
        quality?: 'auto' | number;
        format?: 'auto' | 'mp4' | 'webm';
    } = {}
): string => {
    const { cloudName } = getCloudinaryConfig();

    const { width, height, quality = 'auto', format = 'auto' } = options;

    const transforms: string[] = [];

    if (width) transforms.push(`w_${width}`);
    if (height) transforms.push(`h_${height}`);
    if (quality) transforms.push(`q_${quality}`);
    if (format) transforms.push(`f_${format}`);

    const transformString = transforms.length > 0 ? `/${transforms.join(',')}` : '';

    return `https://res.cloudinary.com/${cloudName}/video/upload${transformString}/${publicId}`;
};

// Validate file before upload
export const validateFile = (file: File): { valid: boolean; error?: string } => {
    const maxSize = 50 * 1024 * 1024; // 50MB
    const allowedImageTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp', 'image/gif'];
    const allowedVideoTypes = ['video/mp4', 'video/webm', 'video/mov', 'video/avi'];
    const allowedTypes = [...allowedImageTypes, ...allowedVideoTypes];

    if (!file) {
        return { valid: false, error: 'No file selected' };
    }

    if (!allowedTypes.includes(file.type.toLowerCase())) {
        return {
            valid: false,
            error: `Invalid file type. Allowed: ${allowedTypes.map(type => type.split('/')[1]).join(', ')}`
        };
    }

    if (file.size > maxSize) {
        return {
            valid: false,
            error: `File too large. Maximum size: ${maxSize / (1024 * 1024)}MB`
        };
    }

    return { valid: true };
};

// Get resource type from file
export const getResourceType = (file: File): 'image' | 'video' => {
    return file.type.startsWith('video/') ? 'video' : 'image';
};

// Upload file to Cloudinary
export const uploadToCloudinary = async (
    file: File,
    folder: string = 'vichaar-vimarsh',
    onProgress?: (progress: number) => void
): Promise<CloudinaryUploadResult> => {
    const validation = validateFile(file);
    if (!validation.valid) {
        throw new Error(validation.error);
    }

    const { cloudName, uploadPreset } = getCloudinaryConfig();
    const resourceType = getResourceType(file);
    const uploadUrl = `https://api.cloudinary.com/v1_1/${cloudName}/${resourceType}/upload`;

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', uploadPreset);
    formData.append('folder', folder);

    return new Promise((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.upload.addEventListener('progress', (event) => {
            if (event.lengthComputable && onProgress) {
                const progress = Math.round((event.loaded / event.total) * 100);
                onProgress(progress);
            }
        });

        xhr.addEventListener('load', () => {
            if (xhr.status >= 200 && xhr.status < 300) {
                const result = JSON.parse(xhr.responseText);
                resolve(result as CloudinaryUploadResult);
            } else {
                reject(new Error(`Upload failed: ${xhr.statusText}`));
            }
        });

        xhr.addEventListener('error', () => {
            reject(new Error('Upload failed'));
        });

        xhr.open('POST', uploadUrl);
        xhr.send(formData);
    });
};
