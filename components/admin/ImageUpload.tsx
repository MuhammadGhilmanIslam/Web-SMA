"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { UploadCloud, X, ImageIcon } from "lucide-react";

interface ImageUploadProps {
  value?: string; // existing image URL for edit mode
  onChange: (file: File | null, previewUrl: string) => void;
  label?: string;
}

export default function ImageUpload({ value, onChange, label = "Upload Gambar" }: ImageUploadProps) {
  const [preview, setPreview] = useState(value || "");
  const inputRef = useRef<HTMLInputElement>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setPreview(url);
    onChange(file, url);
  };

  const handleClear = () => {
    setPreview("");
    onChange(null, "");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <div>
      <label className="block text-sm font-medium text-gray-400 mb-2">{label}</label>

      {preview ? (
        <div className="relative w-full h-48 rounded-xl overflow-hidden border border-gray-700 group">
          <Image src={preview} alt="Preview" fill className="object-cover" unoptimized />
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="px-3 py-1.5 bg-blue-600 text-white text-xs font-semibold rounded-lg hover:bg-blue-500 transition-colors"
            >
              Ganti
            </button>
            <button
              type="button"
              onClick={handleClear}
              className="p-1.5 bg-red-600 text-white rounded-lg hover:bg-red-500 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full h-48 rounded-xl border-2 border-dashed border-gray-700 bg-gray-800/50 hover:bg-gray-800 hover:border-gray-600 transition-all flex flex-col items-center justify-center gap-3 text-gray-500"
        >
          <div className="w-12 h-12 rounded-xl bg-gray-800 flex items-center justify-center">
            <UploadCloud size={22} />
          </div>
          <div className="text-center">
            <p className="text-sm font-medium text-gray-400">Klik untuk upload</p>
            <p className="text-xs text-gray-600">JPG, PNG max 2MB</p>
          </div>
        </button>
      )}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleChange}
        className="hidden"
      />
    </div>
  );
}
