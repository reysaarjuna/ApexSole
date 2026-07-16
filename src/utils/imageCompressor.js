/**
 * Compresses an image file and converts it to a Base64 string.
 * This is used as a workaround to store images directly in Firestore (max 1MB limit)
 * without needing a paid Firebase Storage bucket.
 * 
 * @param {File} file - The image file from an input element
 * @param {number} maxWidth - Max width of the compressed image (default 600)
 * @param {number} quality - Quality of the JPEG from 0 to 1 (default 0.7)
 * @returns {Promise<string>} - A Promise that resolves to the Base64 Data URL
 */
export const compressImageToBase64 = (file, maxWidth = 600, quality = 0.7) => {
  return new Promise((resolve, reject) => {
    if (!file) {
      reject(new Error("No file provided"));
      return;
    }

    if (!file.type.startsWith('image/')) {
      reject(new Error("File is not an image"));
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate new dimensions while maintaining aspect ratio
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);

        // Convert back to base64 (JPEG is usually much smaller than PNG)
        const base64String = canvas.toDataURL('image/jpeg', quality);
        resolve(base64String);
      };
      
      img.onerror = (error) => reject(error);
    };
    
    reader.onerror = (error) => reject(error);
  });
};
