import path from "path";
import { mistralClient } from "../../config/mistralClient.js";
import fs from "fs";

export const ocrService = {
  async ocrResponse() {
    const response = await mistralClient.ocr.process({
      model: "mistral-ocr-latest",
      document: {
        type: "document_url",
        documentUrl: "https://arxiv.org/pdf/2201.04234",
      },
      includeImageBase64: true,
    });

    return response;
  },

  async ocrLocalPdf() {
    const localImagePath = path.resolve(__dirname, "../../../public/local.pdf");
    const pdfBuffer = fs.readFileSync(localImagePath);
    const base64Pdf = pdfBuffer.toString("base64");

    return mistralClient.ocr.process({
      model: "mistral-ocr-latest",
      document: {
        type: "document_url",
        documentUrl: "data:application/pdf;base64," + base64Pdf,
      },
      includeImageBase64: true,
    });
  },

  async ocrFromUploadedPdf() {
    const localImagePath = path.resolve(__dirname, "../../../public/local.pdf");
    const pdfBuffer = fs.readFileSync(localImagePath);
    const uploadedPdf = await mistralClient.files.upload({
      file: { fileName: "local.pdf", content: pdfBuffer },
      purpose: "ocr",
    });

    const signedUrl = await mistralClient.files.getSignedUrl({
      fileId: uploadedPdf.id,
    });

    return mistralClient.ocr.process({
      model: "mistral-ocr-latest",
      document: { type: "document_url", documentUrl: signedUrl.url },
      includeImageBase64: true,
    });
  },

  async ocrFromImageUrl() {
    const imageUrl = "https://cdn.statcdn.com/Infographic/images/normal/30322.jpeg";
    return mistralClient.ocr.process({
      model: "mistral-ocr-latest",
      document: { type: "image_url", imageUrl },
      includeImageBase64: true,
    });
  },

  // OCR from local image (Base64)
  async ocrFromLocalImage() {
     const localImagePath = path.resolve(__dirname, "../../../public/image.jpg");
    const imageBuffer = fs.readFileSync(localImagePath);
    const base64Image = imageBuffer.toString("base64");

    return mistralClient.ocr.process({
      model: "mistral-ocr-latest",
      document: {
        type: "image_url",
        imageUrl: "data:image/jpeg;base64," + base64Image,
      },
      includeImageBase64: true,
    });
  },
};
