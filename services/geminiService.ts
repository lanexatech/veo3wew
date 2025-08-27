import { GoogleGenAI } from "@google/genai";

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      }
    };
    reader.readAsDataURL(file);
  });
  return {
    inlineData: { data: await base64EncodedDataPromise, mimeType: file.type },
  };
};

export const generateVideo = async (
  prompt: string,
  image: File | null,
  onStatusUpdate: (statusKey: string) => void,
  apiKey: string | null
): Promise<string> => {
  const effectiveApiKey = apiKey || process.env.API_KEY;

  if (!effectiveApiKey) {
    const errorMessage = "API Key is missing. Please provide one in the application or set the environment variable.";
    onStatusUpdate(`error:${errorMessage}`);
    throw new Error(errorMessage);
  }

  try {
    const ai = new GoogleGenAI({ apiKey: effectiveApiKey });
    
    onStatusUpdate("preparing");

    const generateVideosParams: any = {
      model: 'veo-3.0-generate-preview',
      prompt: prompt,
      config: {
        numberOfVideos: 1,
      },
    };

    if (image) {
        onStatusUpdate("converting");
        const imagePart = await fileToGenerativePart(image);
        generateVideosParams.image = {
            imageBytes: imagePart.inlineData.data,
            mimeType: imagePart.inlineData.mimeType
        };
    }
    
    onStatusUpdate("started");
    let operation = await ai.models.generateVideos(generateVideosParams);
    
    onStatusUpdate("checking");
    let pollCount = 0;
    while (!operation.done) {
      pollCount++;
      await new Promise(resolve => setTimeout(resolve, 10000)); // Poll every 10 seconds
      
      const statusKeys = [
          "checking",
          "stillFocusing",
          "almostThere",
          "finalTouches"
      ];
      onStatusUpdate(statusKeys[pollCount % statusKeys.length]);

      operation = await ai.operations.getVideosOperation({ operation: operation });
    }

    onStatusUpdate("complete");
    const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;

    if (!downloadLink) {
        throw new Error("Video generation succeeded, but no download link was found.");
    }

    const videoResponse = await fetch(`${downloadLink}&key=${effectiveApiKey}`);
    if (!videoResponse.ok) {
        throw new Error(`Failed to download video: ${videoResponse.statusText}`);
    }

    const videoBlob = await videoResponse.blob();
    const videoUrl = URL.createObjectURL(videoBlob);
    
    onStatusUpdate("ready");
    return videoUrl;

  } catch (error) {
    console.error("Error generating video:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred.";
    onStatusUpdate(`error:${errorMessage}`);
    throw new Error(errorMessage);
  }
};
