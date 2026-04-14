"use client";

import { FC, useRef, useState, useCallback } from "react";
import { fileService } from "@/lib/services/file";
import { addToast } from "@heroui/toast";
import CameraIcon from "@/components/ui/icons/CameraIcon";
import UploadImageIcon from "@/components/ui/icons/UploadImageIcon";
import KycOptionButton from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycOptionButton/KycOptionButton";
import KycGoBackButton from "@/features/dialogs/components/dialogs/KycVerificationDialog/components/KycGoBackButton/KycGoBackButton";

interface IProps {
  label: string;
  fieldName: string;
  onImageUploaded: (photoId: number) => void;
  onCancel: () => void;
  forceCameraOnly?: boolean;
}

const isMobileDevice = () => {
  if (typeof window === "undefined") return false;
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
    navigator.userAgent
  );
};

const MAX_IMAGE_DIMENSION = 1920;
const IMAGE_QUALITY = 0.8;

const compressImage = (file: File): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let { width, height } = img;

      if (width > MAX_IMAGE_DIMENSION || height > MAX_IMAGE_DIMENSION) {
        if (width > height) {
          height = (height / width) * MAX_IMAGE_DIMENSION;
          width = MAX_IMAGE_DIMENSION;
        } else {
          width = (width / height) * MAX_IMAGE_DIMENSION;
          height = MAX_IMAGE_DIMENSION;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        reject(new Error("Failed to get canvas context"));
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error("Failed to compress image"));
          }
        },
        "image/jpeg",
        IMAGE_QUALITY
      );
    };
    img.onerror = () => reject(new Error("Failed to load image"));
    img.src = URL.createObjectURL(file);
  });
};

const KycImageUploadStep: FC<IProps> = ({ label, fieldName, onImageUploaded, onCancel, forceCameraOnly = false }) => {
  const [showCamera, setShowCamera] = useState(false);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const uploadFile = async (file: Blob) => {
    try {
      const response = await fileService.uploadPrivateFile(file);
      if (response.ok && response.data?.id) {
        onImageUploaded(response.data.id);
      } else {
        addToast({
          title: "Failed to upload image. Please try again.",
          color: "danger",
        });
      }
    } catch (error) {
      console.error("Failed to upload image:", error);
      addToast({
        title: "Failed to upload image. Please try again.",
        color: "danger",
      });
    } finally {
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      const compressedBlob = await compressImage(file);
      const compressedFile = new File([compressedBlob], `${fieldName}.jpg`, { type: "image/jpeg" });
      await uploadFile(compressedFile);
    } catch (error) {
      console.error("Failed to compress image:", error);
      await uploadFile(file);
    }
  };

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setShowCamera(false);
  }, []);

  const handleTakePhoto = async () => {
    if (isMobileDevice()) {
      cameraInputRef.current?.click();
    } else {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: "user" },
        });
        streamRef.current = stream;
        setShowCamera(true);

        setTimeout(() => {
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
            videoRef.current.play();
          }
        }, 100);
      } catch (error) {
        console.error("Failed to access camera:", error);
        const isSecureContext = window.isSecureContext;
        addToast({
          title: isSecureContext
            ? "Camera not available. Please upload an image instead."
            : "Camera requires HTTPS. Please upload an image instead.",
          color: "danger",
        });
      }
    }
  };

  const handleCapture = async () => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    ctx.drawImage(video, 0, 0);
    stopCamera();

    canvas.toBlob(async (blob) => {
      if (blob) {
        const file = new File([blob], `${fieldName}.jpg`, { type: "image/jpeg" });
        await uploadFile(file);
      }
    }, "image/jpeg", 0.9);
  };

  const handleUploadImage = () => {
    fileInputRef.current?.click();
  };

  if (showCamera) {
    return (
      <div className="flex flex-col gap-3">
        <div className="relative w-full aspect-[4/3] bg-black rounded-[12px] overflow-hidden">
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover"
          />
        </div>
        <KycOptionButton
          icon={<CameraIcon color="#FBCE04" />}
          label="Capture"
          onPress={handleCapture}
        />
        <KycGoBackButton onPress={stopCamera} />
        <canvas ref={canvasRef} className="hidden" />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-3">
      <KycOptionButton
        icon={<CameraIcon color="#FBCE04" />}
        label="Take Photo"
        onPress={handleTakePhoto}
      />
      {!forceCameraOnly && (
        <KycOptionButton
          icon={<UploadImageIcon color="#FBCE04" />}
          label="Upload Document"
          onPress={handleUploadImage}
        />
      )}
      <input
        ref={cameraInputRef}
        type="file"
        accept="image/*"
        capture="user"
        onChange={handleFileChange}
        className="hidden"
      />
      {!forceCameraOnly && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />
      )}
      <KycGoBackButton onPress={onCancel} />
    </div>
  );
};

export default KycImageUploadStep;
