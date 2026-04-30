"use client";

import { useEffect, useRef, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import {
  Upload,
  Copy,
  Trash2,
  Loader2,
  Image as ImgIcon,
  CheckCheck,
} from "lucide-react";
import toast from "react-hot-toast";

interface Media {
  id: string;
  filename: string;
  url: string;
  alt: string;
  size: number;
  folder: string;
  createdAt: string;
}

const FOLDERS = ["general", "products", "services", "about", "logos"];

export default function MediaPage() {
  const [files, setFiles] = useState<Media[]>([]);
  const [folder, setFolder] = useState("general");
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  async function load() {
    setLoading(true);
    const res = await fetch(`/api/cms/upload?folder=${folder}`);
    setFiles(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, [folder]);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploading(true);

    const fd = new FormData();
    fd.append("file", file);
    fd.append("folder", folder);

    const res = await fetch("/api/cms/upload", { method: "POST", body: fd });
    const data = await res.json();

    if (res.ok) {
      toast.success("Uploaded");
      await load();
    } else toast.error(data.error || "Upload failed");

    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  }

  async function copyUrl(url: string) {
    await navigator.clipboard.writeText(window.location.origin + url);
    setCopied(url);
    toast.success("URL copied!");
    setTimeout(() => setCopied(null), 2000);
  }

  function formatBytes(bytes: number) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  }

  return (
    <AdminShell
      title="Media Library"
      subtitle="Upload and manage images for all pages"
    >
      {/* Folder tabs + upload */}
      <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
        <div className="flex gap-0 border border-gray-800">
          {FOLDERS.map((f) => (
            <button
              key={f}
              onClick={() => setFolder(f)}
              className={`px-4 py-2 text-xs capitalize border-r border-gray-800 last:border-r-0 transition-colors ${
                folder === f
                  ? "bg-white text-gray-950 font-black"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        <label
          className={`flex items-center gap-2 px-4 py-2.5 bg-white text-gray-950 text-sm font-black tracking-widest uppercase cursor-pointer hover:bg-gray-100 transition-colors ${uploading ? "opacity-50 cursor-not-allowed" : ""}`}
        >
          {uploading ? (
            <Loader2 size={16} className="animate-spin" />
          ) : (
            <Upload size={16} />
          )}
          {uploading ? "Uploading…" : "Upload Image"}
          <input
            ref={inputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>
      </div>

      {/* Grid */}
      {loading ? (
        <div className="flex items-center gap-3 py-16 text-gray-500">
          <Loader2 size={18} className="animate-spin" /> Loading…
        </div>
      ) : files.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-gray-800 text-gray-600">
          <ImgIcon size={32} className="mx-auto mb-3 opacity-30" />
          No files in {folder}. Upload one above.
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
          {files.map((file) => (
            <div
              key={file.id}
              className="group bg-gray-900 border border-gray-800 hover:border-gray-600 transition-colors"
            >
              {/* Image */}
              <div className="aspect-square bg-gray-800 overflow-hidden relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={file.url}
                  alt={file.alt || file.filename}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Info */}
              <div className="p-3">
                <p className="text-xs text-gray-300 truncate">
                  {file.filename}
                </p>
                <p className="text-[10px] text-gray-600 mt-0.5">
                  {formatBytes(file.size)}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <button
                    onClick={() => copyUrl(file.url)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-1.5 bg-gray-800 text-xs text-gray-400 hover:text-white transition-colors"
                    title="Copy URL"
                  >
                    {copied === file.url ? (
                      <CheckCheck size={12} className="text-green-400" />
                    ) : (
                      <Copy size={12} />
                    )}
                    <span className="text-[10px]">
                      {copied === file.url ? "Copied" : "Copy URL"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </AdminShell>
  );
}
