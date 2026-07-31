import React, { useState } from 'react';
import { Image as ImageIcon, Plus, Trash2, Video, CheckCircle } from 'lucide-react';

interface ImageUploaderProps {
  images: string[];
  coverImage?: string;
  videoUrl?: string;
  onChangeImages: (images: string[]) => void;
  onChangeCoverImage?: (cover: string) => void;
  onChangeVideoUrl?: (video: string) => void;
  label?: string;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({
  images,
  coverImage,
  videoUrl,
  onChangeImages,
  onChangeCoverImage,
  onChangeVideoUrl,
  label = 'Media Gallery & Videos'
}) => {
  const [newUrl, setNewUrl] = useState('');
  const [videoInput, setVideoInput] = useState(videoUrl || '');

  const handleAddImage = () => {
    if (!newUrl.trim()) return;
    const updated = [...images, newUrl.trim()];
    onChangeImages(updated);
    if (!coverImage && onChangeCoverImage && updated.length > 0) {
      onChangeCoverImage(updated[0]);
    }
    setNewUrl('');
  };

  const handleRemoveImage = (index: number) => {
    const updated = images.filter((_, i) => i !== index);
    onChangeImages(updated);
    if (coverImage === images[index] && onChangeCoverImage) {
      onChangeCoverImage(updated[0] || '');
    }
  };

  const handleSetCover = (url: string) => {
    if (onChangeCoverImage) onChangeCoverImage(url);
  };

  const handleVideoSave = () => {
    if (onChangeVideoUrl) onChangeVideoUrl(videoInput.trim());
  };

  // Quick preset photos for demo upload convenience
  const samplePresets = [
    'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=800',
    'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&q=80&w=800'
  ];

  return (
    <div className="space-y-4 bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
          <ImageIcon className="w-4 h-4 text-emerald-600" />
          {label}
        </label>
        <span className="text-xs text-slate-500">{images.length} item(s)</span>
      </div>

      {/* URL Input & Presets */}
      <div className="flex gap-2">
        <input
          type="url"
          placeholder="Paste image URL (https://...)"
          value={newUrl}
          onChange={e => setNewUrl(e.target.value)}
          className="flex-1 px-3 py-2 text-sm border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-emerald-500"
        />
        <button
          type="button"
          onClick={handleAddImage}
          className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium rounded-lg flex items-center gap-1.5 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add
        </button>
      </div>

      {/* Quick Presets Picker */}
      <div className="text-xs text-slate-500">
        <span className="mr-2">Quick Sample Photos:</span>
        <div className="inline-flex gap-1.5 flex-wrap mt-1">
          {samplePresets.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                if (!images.includes(preset)) {
                  onChangeImages([...images, preset]);
                  if (!coverImage && onChangeCoverImage) onChangeCoverImage(preset);
                }
              }}
              className="px-2 py-1 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-slate-700 dark:text-slate-300 hover:border-emerald-500 transition-colors"
            >
              Preset {idx + 1}
            </button>
          ))}
        </div>
      </div>

      {/* Thumbnails Grid */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          {images.map((imgUrl, index) => {
            const isCover = coverImage === imgUrl;
            return (
              <div
                key={index}
                className={`relative group rounded-lg overflow-hidden border-2 bg-slate-100 dark:bg-slate-800 transition-all ${
                  isCover ? 'border-emerald-500 ring-2 ring-emerald-500/20' : 'border-slate-200 dark:border-slate-700'
                }`}
              >
                <img src={imgUrl} alt={`Uploaded ${index}`} className="w-full h-24 object-cover" />
                {isCover && (
                  <span className="absolute top-1 left-1 bg-emerald-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded flex items-center gap-1">
                    <CheckCircle className="w-3 h-3" /> COVER
                  </span>
                )}
                <div className="absolute inset-0 bg-slate-900/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-opacity">
                  {!isCover && onChangeCoverImage && (
                    <button
                      type="button"
                      onClick={() => handleSetCover(imgUrl)}
                      className="px-2 py-1 bg-emerald-600 text-white text-xs rounded hover:bg-emerald-700"
                    >
                      Set Cover
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => handleRemoveImage(index)}
                    className="p-1.5 bg-rose-600 text-white rounded hover:bg-rose-700"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Video URL Input */}
      {onChangeVideoUrl && (
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-1.5">
          <label className="text-xs font-medium text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
            <Video className="w-3.5 h-3.5 text-blue-500" /> Video Tour URL (YouTube / Vimeo / MP4)
          </label>
          <div className="flex gap-2">
            <input
              type="url"
              placeholder="https://www.youtube.com/watch?v=..."
              value={videoInput}
              onChange={e => setVideoInput(e.target.value)}
              className="flex-1 px-3 py-1.5 text-xs border border-slate-300 dark:border-slate-700 rounded-lg bg-white dark:bg-slate-800"
            />
            <button
              type="button"
              onClick={handleVideoSave}
              className="px-3 py-1.5 bg-slate-800 dark:bg-slate-700 hover:bg-slate-900 text-white text-xs rounded-lg"
            >
              Save Video
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
