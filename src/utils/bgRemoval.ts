import { removeBackground as imglyRemoveBackground } from '@imgly/background-removal';
import type { Config } from '@imgly/background-removal';

export async function removeBackground(
  imageFile: File,
  onProgress?: (progress: number) => void
): Promise<Blob> {
  const config: Config = {
    progress: (_key: string, current: number, total: number) => {
      if (onProgress && total > 0) {
        // Calculate a rough overall progress
        const percentage = Math.round((current / total) * 100);
        onProgress(percentage);
      }
    },
    debug: false,
    output: {
      format: 'image/png',
      quality: 1,
    }
  };

  try {
    const blob = await imglyRemoveBackground(imageFile, config);
    return blob;
  } catch (error) {
    console.error("Error removing background:", error);
    throw error;
  }
}
