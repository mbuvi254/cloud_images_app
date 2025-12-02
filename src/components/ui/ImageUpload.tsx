// components/ImageUpload.tsx
import React, { useState, ChangeEvent } from "react";
import { Button } from "../ui/button";
import axios from "axios";

// Vite 使用 import.meta.env
const CLOUD_NAME = import.meta.env.VITE_CLOUD_NAME;
const UPLOAD_PRESET = import.meta.env.VITE_UPLOAD_PRESET;

console.log("Cloud name:", CLOUD_NAME);
console.log("Upload preset:", UPLOAD_PRESET);

export default function ImageUpload() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadedUrl, setUploadedUrl] = useState<string>("");
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      
      // 简单的文件验证
      if (file.size > 10 * 1024 * 1024) { // 10MB 限制
        setError("File size must be less than 10MB");
        return;
      }
      
      setSelectedFile(file);
      setError("");
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setError("Please select a file first");
      return;
    }

    if (!CLOUD_NAME) {
      setError("Cloudinary cloud name is missing. Please check your environment configuration.");
      return;
    }

    if (!UPLOAD_PRESET) {
      setError("Upload preset is missing. Please check your environment configuration.");
      return;
    }

    setIsUploading(true);
    setError("");

    const formData = new FormData();
    formData.append("file", selectedFile);
    formData.append("upload_preset", UPLOAD_PRESET);
    
    // 可以添加额外的上传参数（可选）
    formData.append("folder", "react_uploads"); // 指定上传文件夹
    formData.append("tags", "react,web_app"); // 添加标签

    try {
      const response = await axios.post(
        `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          onUploadProgress: (progressEvent) => {
            if (progressEvent.total) {
              const percentCompleted = Math.round(
                (progressEvent.loaded * 100) / progressEvent.total
              );
              console.log(`Upload progress: ${percentCompleted}%`);
            }
          },
        }
      );
      
      setUploadedUrl(response.data.secure_url);
      console.log("Upload successful:", response.data);
      
      // 可以在这里将 URL 发送到你的后端保存
      // await saveImageUrlToBackend(response.data.secure_url);
      
    } catch (err: any) {
      console.error("Upload failed:", err);
      
      let errorMessage = "Upload failed. Please try again.";
      
      if (err.response?.status === 400) {
        if (err.response.data?.error?.message === "Invalid Upload Preset") {
          errorMessage = "Invalid upload preset. Please check your preset name in Cloudinary.";
        } else if (err.response.data?.error?.message?.includes("File size too large")) {
          errorMessage = "File is too large. Please select a smaller image.";
        }
      } else if (!navigator.onLine) {
        errorMessage = "No internet connection. Please check your network.";
      }
      
      setError(errorMessage);
      
      // 详细错误日志
      if (err.response?.data?.error) {
        console.error("Cloudinary error:", err.response.data.error);
      }
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-xl font-semibold mb-4">Upload Image to Cloudinary</h2>
      
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Select Image
        </label>
        <input
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4
                    file:rounded-lg file:border-0 file:text-sm file:font-semibold
                    file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100
                    border border-gray-300 rounded-lg p-2"
        />
        <p className="text-xs text-gray-500 mt-1">
          Supported formats: JPEG, PNG, GIF, WebP. Max size: 10MB
        </p>
      </div>

      <Button
        onClick={handleUpload}
        disabled={isUploading || !selectedFile}
        className="w-full"
      >
        {isUploading ? (
          <>
            <span className="animate-spin mr-2">⏳</span>
            Uploading...
          </>
        ) : (
          "Upload Image"
        )}
      </Button>

      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-md">
          <p className="text-sm font-medium">Error</p>
          <p className="text-sm">{error}</p>
        </div>
      )}

      {uploadedUrl && (
        <div className="mt-6 p-4 bg-gray-50 rounded-lg">
          <p className="text-gray-700 font-medium mb-2">Uploaded Successfully!</p>
          <div className="mb-3">
            <img
              src={uploadedUrl}
              alt="Uploaded preview"
              className="w-full h-auto rounded-lg shadow-sm"
              onError={(e) => {
                console.error("Failed to load image");
                e.currentTarget.style.display = 'none';
                setError("Failed to load uploaded image");
              }}
            />
          </div>
          
          <div className="space-y-2">
            <p className="text-sm text-gray-600">Image URL:</p>
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={uploadedUrl}
                readOnly
                className="flex-1 text-sm p-2 border border-gray-300 rounded bg-white truncate"
              />
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  navigator.clipboard.writeText(uploadedUrl);
                  alert("URL copied to clipboard!");
                }}
                className="whitespace-nowrap"
              >
                Copy
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}