import React, { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { UploadCloud, FileText, Image as ImageIcon, Music, X } from "lucide-react";
import { cn } from "../lib/utils";

export default function Vault() {
  const [files, setFiles] = useState<File[]>([]);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles((prev) => [...prev, ...acceptedFiles]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop } as any);

  const removeFile = (name: string) => {
    setFiles(files.filter(f => f.name !== name));
  };

  return (
    <div className="max-w-5xl w-full mx-auto flex-1 flex flex-col">
      <div className="mb-6 md:mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-white mb-2 tracking-tight">The Vault</h1>
        <p className="text-slate-400 text-base md:text-lg">
          Upload your entire semester's knowledge base. PDFs, MP3s, and images supported.
        </p>
      </div>

      <div
        {...getRootProps()}
        className={cn(
          "border-2 border-dashed rounded-3xl p-8 md:p-12 text-center cursor-pointer transition-all duration-300",
          isDragActive
            ? "border-blue-500 bg-blue-500/10 shadow-[0_0_40px_rgba(59,130,246,0.2)]"
            : "border-white/10 bg-[#12141D]/50 hover:bg-[#12141D]/80 hover:border-white/20"
        )}
      >
        <input {...getInputProps()} />
        <div className="w-16 h-16 md:w-20 md:h-20 mx-auto bg-blue-500/20 rounded-full flex items-center justify-center mb-4 md:mb-6">
          <UploadCloud className="w-8 h-8 md:w-10 md:h-10 text-blue-400" />
        </div>
        <h3 className="text-xl md:text-2xl font-semibold text-white mb-2">
          {isDragActive ? "Drop to upload..." : "Drag & drop files here"}
        </h3>
        <p className="text-slate-400 text-sm md:text-base">or click to browse from your computer</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3 md:gap-4 text-xs md:text-sm text-slate-500">
          <span className="flex items-center gap-1"><FileText className="w-4 h-4" /> PDFs</span>
          <span className="flex items-center gap-1"><ImageIcon className="w-4 h-4" /> Images</span>
          <span className="flex items-center gap-1"><Music className="w-4 h-4" /> MP3s</span>
        </div>
      </div>

      {files.length > 0 && (
        <div className="mt-8 md:mt-12">
          <h3 className="text-lg md:text-xl font-semibold text-white mb-4 md:mb-6 flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            Active Context ({files.length})
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
            {files.map((file) => (
              <div key={file.name} className="bg-[#1A1D27] border border-white/5 rounded-2xl p-3 md:p-4 flex items-start gap-3 md:gap-4 group">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-white/5 flex items-center justify-center flex-shrink-0">
                  {file.type.includes('pdf') ? <FileText className="w-5 h-5 md:w-6 md:h-6 text-blue-400" /> :
                   file.type.includes('image') ? <ImageIcon className="w-5 h-5 md:w-6 md:h-6 text-purple-400" /> :
                   file.type.includes('audio') ? <Music className="w-5 h-5 md:w-6 md:h-6 text-emerald-400" /> :
                   <FileText className="w-5 h-5 md:w-6 md:h-6 text-slate-400" />}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-200 truncate">{file.name}</p>
                  <p className="text-xs text-slate-500 mt-1">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                </div>
                <button
                  onClick={(e) => { e.stopPropagation(); removeFile(file.name); }}
                  className="p-2 text-slate-500 hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
