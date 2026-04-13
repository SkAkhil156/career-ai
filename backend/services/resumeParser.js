import pdfParse from 'pdf-parse';
import fs from 'fs';

/**
 * Extract raw text from a PDF buffer or file path
 */
export const extractTextFromPDF = async (filePathOrBuffer) => {
  try {
    const buffer =
      typeof filePathOrBuffer === 'string'
        ? fs.readFileSync(filePathOrBuffer)
        : filePathOrBuffer;

    const data = await pdfParse(buffer);
    return data.text.trim();
  } catch (error) {
    throw new Error(`Failed to parse PDF: ${error.message}`);
  }
};

/**
 * Clean up uploaded temp file
 */
export const cleanupFile = (filePath) => {
  try {
    if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
  } catch {
    // silent cleanup failure
  }
};
