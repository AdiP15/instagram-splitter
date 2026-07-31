"use client";

import { useState, useRef, ChangeEvent } from "react";
import JSZip from "jszip";
import { UploadSimple, DownloadSimple, Image as ImageIcon } from "@phosphor-icons/react";

type GridOption = {
  id: string;
  label: string;
  cols: number;
  rows: number;
};

const GRID_OPTIONS: GridOption[] = [
  { id: "3x1", label: "3x1 (Panorama)", cols: 3, rows: 1 },
  { id: "2x2", label: "2x2 (Four Square)", cols: 2, rows: 2 },
  { id: "3x3", label: "3x3 (Full Grid)", cols: 3, rows: 3 },
  { id: "3x4", label: "3x4 (Extended)", cols: 3, rows: 4 },
];

export function Splitter() {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [selectedGrid, setSelectedGrid] = useState<GridOption>(GRID_OPTIONS[2]); // Default 3x3
  const [isProcessing, setIsProcessing] = useState(false);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  const handleFileSelect = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      setImageSrc(event.target?.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDownload = async () => {
    if (!imageSrc || !imgRef.current) return;
    
    setIsProcessing(true);
    
    try {
      const zip = new JSZip();
      const img = new Image();
      img.src = imageSrc;
      
      await new Promise((resolve) => {
        img.onload = resolve;
      });

      const { cols, rows } = selectedGrid;
      const cellWidth = img.width / cols;
      const cellHeight = img.height / rows;
      const totalCells = cols * rows;

      const canvas = document.createElement("canvas");
      canvas.width = cellWidth;
      canvas.height = cellHeight;
      const ctx = canvas.getContext("2d");

      if (!ctx) throw new Error("Could not get canvas context");

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          ctx.clearRect(0, 0, cellWidth, cellHeight);
          ctx.drawImage(
            img,
            c * cellWidth,
            r * cellHeight,
            cellWidth,
            cellHeight,
            0,
            0,
            cellWidth,
            cellHeight
          );

          const blob = await new Promise<Blob | null>((resolve) => {
            canvas.toBlob(resolve, "image/jpeg", 1.0);
          });

          if (blob) {
            // Instagram posting order: bottom-right first
            const readingOrderIndex = r * cols + c;
            const uploadOrderNumber = totalCells - readingOrderIndex;
            
            // Format number to be 2 digits, e.g., 01, 02
            const paddedNumber = uploadOrderNumber.toString().padStart(2, "0");
            zip.file(`${paddedNumber}.jpg`, blob);
          }
        }
      }

      const zipBlob = await zip.generateAsync({ type: "blob" });
      const downloadUrl = URL.createObjectURL(zipBlob);
      
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = `gridsnap_${selectedGrid.id}.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(downloadUrl);

    } catch (error) {
      console.error("Error generating ZIP:", error);
      alert("Something went wrong while splitting the image.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadSingle = async (index: number) => {
    if (!imageSrc || !imgRef.current) return;
    
    setIsProcessing(true);
    
    try {
      const img = new Image();
      img.src = imageSrc;
      
      await new Promise((resolve) => {
        img.onload = resolve;
      });

      const { cols, rows } = selectedGrid;
      const cellWidth = img.width / cols;
      const cellHeight = img.height / rows;
      const totalCells = cols * rows;

      const r = Math.floor(index / cols);
      const c = index % cols;

      const canvas = document.createElement("canvas");
      canvas.width = cellWidth;
      canvas.height = cellHeight;
      const ctx = canvas.getContext("2d");

      if (!ctx) throw new Error("Could not get canvas context");

      ctx.drawImage(
        img,
        c * cellWidth,
        r * cellHeight,
        cellWidth,
        cellHeight,
        0,
        0,
        cellWidth,
        cellHeight
      );

      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, "image/jpeg", 1.0);
      });

      if (blob) {
        const uploadOrderNumber = totalCells - index;
        const paddedNumber = uploadOrderNumber.toString().padStart(2, "0");
        
        const downloadUrl = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = downloadUrl;
        a.download = `gridsnap_${selectedGrid.id}_piece_${paddedNumber}.jpg`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(downloadUrl);
      }
    } catch (error) {
      console.error("Error generating piece:", error);
      alert("Something went wrong while splitting the image piece.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8">
      {/* Header */}
      <div>
        <h1 className="mb-2 text-3xl font-semibold tracking-tight text-text-primary">
          Grid Editor
        </h1>
        <p className="text-sm text-text-secondary">
          Upload an image, pick a grid, and download your tiles in seconds.
        </p>
      </div>

      {!imageSrc ? (
        /* Upload State */
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="group flex aspect-video w-full cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-border-subtle bg-surface/50 transition-colors hover:border-accent hover:bg-surface"
        >
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-surface-elevated transition-colors group-hover:bg-accent-muted">
            <UploadSimple size={32} weight="duotone" className="text-text-muted group-hover:text-accent" />
          </div>
          <div className="text-center">
            <p className="text-base font-medium text-text-primary">
              Click to upload image
            </p>
            <p className="mt-1 text-sm text-text-muted">
              JPG, PNG, WebP up to high res.
            </p>
          </div>
        </div>
      ) : (
        /* Editor State */
        <div className="grid gap-8 lg:grid-cols-[1fr_300px]">
          {/* Preview Area */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-medium text-text-primary">Preview</h2>
              <button 
                onClick={() => setImageSrc(null)}
                className="text-sm text-text-muted transition-colors hover:text-text-primary"
              >
                Change image
              </button>
            </div>
            
            {/* The Image Preview with Grid Overlay */}
            <div className="relative w-full overflow-hidden rounded-xl border border-border bg-surface shadow-sm">
              <img
                ref={imgRef}
                src={imageSrc}
                alt="Upload preview"
                className="w-full object-contain"
                style={{ maxHeight: "60vh" }}
              />
              
              {/* CSS Grid Overlay */}
              <div 
                className="absolute inset-0 z-10 grid"
                style={{
                  gridTemplateColumns: `repeat(${selectedGrid.cols}, minmax(0, 1fr))`,
                  gridTemplateRows: `repeat(${selectedGrid.rows}, minmax(0, 1fr))`,
                }}
              >
                {Array.from({ length: selectedGrid.cols * selectedGrid.rows }).map((_, i) => (
                  <div 
                    key={i} 
                    className="group/cell relative border border-white/40 border-r border-b first-of-type:border-l-0"
                    style={{
                      borderTop: i < selectedGrid.cols ? 'none' : undefined,
                      borderLeft: i % selectedGrid.cols === 0 ? 'none' : undefined,
                      borderRight: (i + 1) % selectedGrid.cols === 0 ? 'none' : undefined,
                      borderBottom: Math.floor(i / selectedGrid.cols) === selectedGrid.rows - 1 ? 'none' : undefined,
                      boxShadow: 'inset 0 0 0 1px rgba(0,0,0,0.1)'
                    }}
                  >
                    {/* Number label in reading order (optional, or posting order) */}
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-black/0 opacity-0 backdrop-blur-sm transition-all duration-200 hover:bg-black/20 group-hover/cell:opacity-100">
                      <span className="rounded bg-black/60 px-2 py-1 text-xs font-medium text-white backdrop-blur-md">
                        {selectedGrid.cols * selectedGrid.rows - i}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDownloadSingle(i);
                        }}
                        title="Download this piece"
                        className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-background shadow-lg transition-transform hover:scale-110 active:scale-95"
                      >
                        <DownloadSimple size={16} weight="bold" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Controls */}
          <div className="flex flex-col gap-8 rounded-2xl border border-border-subtle bg-surface p-6">
            <div>
              <h3 className="mb-4 text-sm font-medium text-text-primary">Grid Layout</h3>
              <div className="flex flex-col gap-2">
                {GRID_OPTIONS.map(option => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedGrid(option)}
                    className={`flex items-center justify-between rounded-lg border p-3 text-left transition-colors ${
                      selectedGrid.id === option.id 
                        ? "border-accent bg-accent-muted text-accent" 
                        : "border-border bg-surface-elevated text-text-secondary hover:border-text-muted hover:text-text-primary"
                    }`}
                  >
                    <span className="text-sm font-medium">{option.label}</span>
                    {selectedGrid.id === option.id && (
                      <div className="h-2 w-2 rounded-full bg-accent" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-border-subtle">
              <button
                onClick={handleDownload}
                disabled={isProcessing}
                className="flex w-full items-center justify-center gap-2 rounded-lg bg-accent px-4 py-3 text-sm font-medium text-background transition-colors hover:bg-accent-hover active:scale-[0.98] disabled:opacity-70"
              >
                {isProcessing ? (
                  "Processing..."
                ) : (
                  <>
                    <DownloadSimple size={18} weight="bold" />
                    Download ZIP
                  </>
                )}
              </button>
              <p className="mt-3 text-center text-xs text-text-muted">
                Tiles are numbered in the order you should post them to Instagram.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileSelect}
        accept="image/jpeg, image/png, image/webp"
        className="hidden"
      />
    </div>
  );
}
