import React, { useState, useRef } from 'react';
import { useClub } from '../context/ClubContext.tsx';
import { parseVenueGallery, VenuePhoto } from '../types/poker.ts';
import { Upload, Trash2, Plus, Image as ImageIcon } from 'lucide-react';

interface VenueGalleryManagerProps {
  onNotice: (message: string) => void;
}

function resizeImageFile(file: File, maxDim = 1200, quality = 0.8): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        let { width, height } = img;
        if (width > maxDim || height > maxDim) {
          const ratio = Math.min(maxDim / width, maxDim / height);
          width = Math.round(width * ratio);
          height = Math.round(height * ratio);
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = () => reject(new Error('Не удалось прочитать изображение'));
      img.src = String(reader.result);
    };
    reader.onerror = () => reject(new Error('Ошибка чтения файла'));
    reader.readAsDataURL(file);
  });
}

export const VenueGalleryManager: React.FC<VenueGalleryManagerProps> = ({ onNotice }) => {
  const { clubContent, saveVenueGallery } = useClub();
  const photos = parseVenueGallery(clubContent);

  const [caption, setCaption] = useState('');
  const [urlInput, setUrlInput] = useState('');
  const [busy, setBusy] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onNotice('Выберите файл изображения (JPG, PNG, WebP)');
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      onNotice('Файл слишком большой (максимум 10 МБ)');
      return;
    }

    setBusy(true);
    try {
      const dataUrl = await resizeImageFile(file, 1200, 0.8);
      const next: VenuePhoto[] = [
        ...photos,
        {
          id: `ph-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          url: dataUrl,
          caption: caption.trim(),
          addedAt: new Date().toLocaleDateString('ru-RU'),
        },
      ];
      await saveVenueGallery(next);
      setCaption('');
      onNotice('Фото добавлено в галерею malina');
    } catch (err: any) {
      onNotice(err.message || 'Не удалось загрузить фото');
    } finally {
      setBusy(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleAddByUrl = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    if (!/^https?:\/\//i.test(trimmed) && !trimmed.startsWith('/')) {
      onNotice('Укажите корректную ссылку на изображение (https://... или /...)');
      return;
    }
    setBusy(true);
    try {
      const next: VenuePhoto[] = [
        ...photos,
        {
          id: `ph-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          url: trimmed,
          caption: caption.trim(),
          addedAt: new Date().toLocaleDateString('ru-RU'),
        },
      ];
      await saveVenueGallery(next);
      setUrlInput('');
      setCaption('');
      onNotice('Фото добавлено в галерею malina');
    } catch (err: any) {
      onNotice(err.message || 'Не удалось добавить фото');
    } finally {
      setBusy(false);
    }
  };

  const handleDelete = async (id: string) => {
    setBusy(true);
    try {
      const next = photos.filter((p) => p.id !== id);
      await saveVenueGallery(next);
      onNotice('Фото удалено из галереи');
    } catch (err: any) {
      onNotice(err.message || 'Ошибка удаления фото');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-8 space-y-5">
      <div className="border-b border-white/10 pb-5">
        <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
          Галерея площадки malina ({photos.length})
        </h2>
        <p className="mt-1 text-xs text-slate-400">
          Загружайте реальные фото зала — они сразу появятся на главной странице · проспект Ленина, 28А/1
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-12 sm:items-end">
        <div className="sm:col-span-4">
          <label className="block text-xs text-slate-300 mb-1">Подпись (необязательно)</label>
          <input
            type="text"
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Например: Главный зал"
            className="glass-well w-full rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[#F97316] focus:outline-none"
          />
        </div>

        <form onSubmit={handleAddByUrl} className="sm:col-span-5 flex items-end gap-2">
          <div className="flex-1 min-w-0">
            <label className="block text-xs text-slate-300 mb-1">Ссылка на фото</label>
            <input
              type="text"
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              placeholder="https://..."
              className="glass-well w-full rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-[#F97316] focus:outline-none"
            />
          </div>
          <button
            type="submit"
            disabled={busy || !urlInput.trim()}
            className="btn-glass inline-flex items-center gap-1 rounded-xl px-3.5 py-2.5 text-xs font-bold text-white whitespace-nowrap shrink-0 disabled:opacity-40 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-[#F97316]" />
            <span>По ссылке</span>
          </button>
        </form>

        <div className="sm:col-span-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
          <button
            type="button"
            disabled={busy}
            onClick={() => fileInputRef.current?.click()}
            className="btn-crimson w-full inline-flex items-center justify-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-extrabold whitespace-nowrap disabled:opacity-40 cursor-pointer"
          >
            <Upload className="h-3.5 w-3.5" />
            <span>{busy ? 'Загрузка...' : 'Загрузить фото'}</span>
          </button>
        </div>
      </div>

      {photos.length === 0 ? (
        <div className="glass-well flex items-center gap-3 rounded-2xl p-5 text-xs text-slate-400">
          <ImageIcon className="h-5 w-5 shrink-0 text-[#F97316]" />
          <span>Галерея пока пуста. Загрузите фотографии с устройства или добавьте по ссылке.</span>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className="group relative overflow-hidden rounded-2xl border border-white/10 bg-black/50"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={photo.url}
                  alt={photo.caption || 'malina'}
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex items-center justify-between gap-2 px-3 py-2 text-xs">
                <span className="truncate text-slate-300">
                  {photo.caption || 'Без подписи'}
                </span>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => handleDelete(photo.id)}
                  title="Удалить фото"
                  className="text-rose-400 hover:text-rose-300 shrink-0 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
