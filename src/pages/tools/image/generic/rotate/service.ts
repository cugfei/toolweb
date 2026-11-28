import { InitialValuesType } from './type';
import { getFileExtension } from '@utils/file';

export const processImage = async (
  file: File,
  options: InitialValuesType
): Promise<File | null> => {
  const { rotateAngle } = options;
  if (file.type === 'image/svg+xml') {
    try {
      // Read the SVG file
      const fileText = await file.text();
      const parser = new DOMParser();
      const svgDoc = parser.parseFromString(fileText, 'image/svg+xml');
      const svgElement = svgDoc.documentElement as unknown as SVGSVGElement;

      // Get current transform attribute or create new one
      let currentTransform = svgElement.getAttribute('transform') || '';

      const angle = parseInt(rotateAngle);

      // Add rotation if needed
      if (angle !== 0) {
        // Get SVG dimensions
        const bbox = svgElement.getBBox();
        const centerX = bbox.x + bbox.width / 2;
        const centerY = bbox.y + bbox.height / 2;

        currentTransform += ` rotate(${angle} ${centerX} ${centerY})`;
      }

      // Apply transform
      svgElement.setAttribute('transform', currentTransform.trim());

      // Convert back to file
      const serializer = new XMLSerializer();
      const svgString = serializer.serializeToString(svgDoc);
      const blob = new Blob([svgString], { type: 'image/svg+xml' });
      return new File([blob], file.name, { type: 'image/svg+xml' });
    } catch (error) {
      console.error('Error processing SVG:', error);
      return null;
    }
  }

  // For non-SVG images, rotate via canvas (transparent background preserved)
  const blobURL = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = blobURL;
    await img.decode();

    const radians = (Number(rotateAngle) * Math.PI) / 180;
    const sin = Math.abs(Math.sin(radians));
    const cos = Math.abs(Math.cos(radians));

    const newWidth = Math.round(img.width * cos + img.height * sin);
    const newHeight = Math.round(img.width * sin + img.height * cos);

    const canvas = document.createElement('canvas');
    canvas.width = newWidth;
    canvas.height = newHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.translate(newWidth / 2, newHeight / 2);
    ctx.rotate(radians);
    ctx.drawImage(img, -img.width / 2, -img.height / 2);

    const extension = getFileExtension(file.name) ?? 'png';
    const outputType =
      file.type === 'image/jpeg' || file.type === 'image/jpg'
        ? 'image/jpeg'
        : 'image/png';
    const outputName = `rotated_${file.name.replace(/\.[^/.]+$/, '')}.${
      outputType === 'image/jpeg'
        ? 'jpg'
        : extension === 'jpg' || extension === 'jpeg'
          ? 'jpg'
          : 'png'
    }`;

    return await new Promise<File | null>((resolve) => {
      canvas.toBlob((blob) => {
        resolve(
          blob ? new File([blob], outputName, { type: outputType }) : null
        );
      }, outputType);
    });
  } catch (error) {
    console.error('Error rotating image:', error);
    return null;
  } finally {
    URL.revokeObjectURL(blobURL);
  }
};
