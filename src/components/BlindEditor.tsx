import React, { useState, useEffect } from 'react';
import { useClub } from '../context/ClubContext.tsx';
import { BlindLevelRecord } from '../types/poker.ts';
import { Plus, Trash2, ArrowUp, ArrowDown, Save, Coffee } from 'lucide-react';

interface EditableLevel {
  tempId: string;
  isBreak: boolean;
  breakTitle: string;
  smallBlind: number;
  bigBlind: number;
  ante: number;
  minutes: number;
}

interface BlindEditorProps {
  onNotice: (message: string) => void;
}

export const BlindEditor: React.FC<BlindEditorProps> = ({ onNotice }) => {
  const { blindLevels, saveBlindLevels } = useClub();
  const [rows, setRows] = useState<EditableLevel[]>([]);
  const [dirty, setDirty] = useState(false);
  const [saving, setSaving] = useState(false);

  const mapFromContext = (list: BlindLevelRecord[]): EditableLevel[] =>
    list.map((lvl, idx) => ({
      tempId: `lvl-${lvl.id}-${idx}`,
      isBreak: lvl.isBreak,
      breakTitle: lvl.breakTitle || '',
      smallBlind: lvl.smallBlind,
      bigBlind: lvl.bigBlind,
      ante: lvl.ante,
      minutes: Math.max(1, Math.round((lvl.durationSeconds || 600) / 60)),
    }));

  useEffect(() => {
    if (!dirty) {
      setRows(mapFromContext(blindLevels));
    }
  }, [blindLevels, dirty]);

  const updateRow = (tempId: string, patch: Partial<EditableLevel>) => {
    setDirty(true);
    setRows((prev) => prev.map((r) => (r.tempId === tempId ? { ...r, ...patch } : r)));
  };

  const moveRow = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= rows.length) return;
    setDirty(true);
    setRows((prev) => {
      const next = [...prev];
      const [item] = next.splice(index, 1);
      next.splice(target, 0, item);
      return next;
    });
  };

  const deleteRow = (tempId: string) => {
    if (rows.length <= 1) {
      onNotice('Нужен хотя бы один уровень');
      return;
    }
    setDirty(true);
    setRows((prev) => prev.filter((r) => r.tempId !== tempId));
  };

  const addGameLevel = () => {
    const lastGame = [...rows].reverse().find((r) => !r.isBreak);
    const nextSB = lastGame ? Math.max(100, Math.round(lastGame.smallBlind * 1.5)) : 100;
    const nextBB = lastGame ? Math.max(200, nextSB * 2) : 200;
    setDirty(true);
    setRows((prev) => [
      ...prev,
      {
        tempId: `new-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        isBreak: false,
        breakTitle: '',
        smallBlind: nextSB,
        bigBlind: nextBB,
        ante: lastGame?.ante ? nextBB : 0,
        minutes: lastGame?.minutes || 10,
      },
    ]);
  };

  const addBreak = () => {
    setDirty(true);
    setRows((prev) => [
      ...prev,
      {
        tempId: `brk-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        isBreak: true,
        breakTitle: 'Перерыв',
        smallBlind: 0,
        bigBlind: 0,
        ante: 0,
        minutes: 5,
      },
    ]);
  };

  const handleSave = async () => {
    if (rows.length === 0) {
      onNotice('Добавьте хотя бы один уровень');
      return;
    }
    setSaving(true);
    try {
      let gameCounter = 1;
      const payload: Omit<BlindLevelRecord, 'id'>[] = rows.map((r, idx) => ({
        levelOrder: idx + 1,
        levelNumber: r.isBreak ? null : gameCounter++,
        isBreak: r.isBreak,
        breakTitle: r.isBreak ? (r.breakTitle.trim() || 'Перерыв') : '',
        smallBlind: r.isBreak ? 0 : Math.max(0, Math.round(Number(r.smallBlind) || 0)),
        bigBlind: r.isBreak ? 0 : Math.max(0, Math.round(Number(r.bigBlind) || 0)),
        ante: r.isBreak ? 0 : Math.max(0, Math.round(Number(r.ante) || 0)),
        durationSeconds: Math.max(1, Math.min(180, Math.round(Number(r.minutes) || 10))) * 60,
      }));
      await saveBlindLevels(payload);
      setDirty(false);
      onNotice('Структура блайндов сохранена и обновлена на всех экранах');
    } catch (err: any) {
      onNotice(err.message || 'Ошибка сохранения блайндов');
    } finally {
      setSaving(false);
    }
  };

  let displayLevelNum = 1;

  return (
    <div className="glass-panel rounded-3xl p-5 sm:p-8 space-y-5">
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            Структура блайндов ({rows.length})
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Меняйте уровни, анте, длительность и перерывы — изменения сразу попадут в таймер и регламент
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={saving}
            onClick={addGameLevel}
            className="btn-glass inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5 text-[#F97316]" />
            <span>Уровень</span>
          </button>

          <button
            type="button"
            disabled={saving}
            onClick={addBreak}
            className="btn-glass inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold text-slate-200 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Coffee className="h-3.5 w-3.5 text-[#F97316]" />
            <span>Перерыв</span>
          </button>

          {dirty && (
            <button
              type="button"
              disabled={saving}
              onClick={() => {
                setRows(mapFromContext(blindLevels));
                setDirty(false);
              }}
              className="btn-glass rounded-xl px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
            >
              Сбросить
            </button>
          )}

          <button
            type="button"
            disabled={saving || !dirty}
            onClick={handleSave}
            className="btn-crimson inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold whitespace-nowrap shrink-0 disabled:opacity-40 cursor-pointer"
          >
            <Save className="h-3.5 w-3.5" />
            <span>{saving ? 'Сохранение...' : 'Сохранить блайнды'}</span>
          </button>
        </div>
      </div>

      <div className="max-h-[460px] overflow-y-auto overflow-x-auto pr-1">
        <div className="min-w-[640px] space-y-2">
          <div className="grid grid-cols-12 gap-2 px-3 pb-1 text-[11px] font-medium text-slate-400">
            <div className="col-span-2">Уровень</div>
            <div className="col-span-2">Малый (SB)</div>
            <div className="col-span-2">Большой (BB)</div>
            <div className="col-span-2">Анте</div>
            <div className="col-span-1 text-center">Мин</div>
            <div className="col-span-3 text-right">Действия</div>
          </div>

          {rows.map((row, idx) => {
            const label = row.isBreak ? 'Перерыв' : `Уровень ${displayLevelNum++}`;
            return (
              <div
                key={row.tempId}
                className={`grid grid-cols-12 items-center gap-2 rounded-xl px-3 py-2 ${
                  row.isBreak
                    ? 'border border-[#F97316]/35 bg-[#F97316]/[0.06]'
                    : 'glass-well'
                }`}
              >
                <div className="col-span-2 flex items-center gap-2 text-xs font-bold text-white min-w-0">
                  <span className={row.isBreak ? 'text-[#F97316]' : 'text-white'}>{label}</span>
                </div>

                {row.isBreak ? (
                  <div className="col-span-6">
                    <input
                      type="text"
                      value={row.breakTitle}
                      onChange={(e) => updateRow(row.tempId, { breakTitle: e.target.value })}
                      placeholder="Название перерыва"
                      className="w-full rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 text-xs text-white placeholder-slate-500 focus:border-[#F97316] focus:outline-none"
                    />
                  </div>
                ) : (
                  <>
                    <div className="col-span-2">
                      <input
                        type="number"
                        min={0}
                        value={row.smallBlind}
                        onChange={(e) =>
                          updateRow(row.tempId, { smallBlind: Number(e.target.value) || 0 })
                        }
                        className="font-mono-tabular w-full rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 text-xs text-white focus:border-[#F97316] focus:outline-none"
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        type="number"
                        min={0}
                        value={row.bigBlind}
                        onChange={(e) =>
                          updateRow(row.tempId, { bigBlind: Number(e.target.value) || 0 })
                        }
                        className="font-mono-tabular w-full rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 text-xs text-white focus:border-[#F97316] focus:outline-none"
                      />
                    </div>
                    <div className="col-span-2">
                      <input
                        type="number"
                        min={0}
                        value={row.ante}
                        onChange={(e) =>
                          updateRow(row.tempId, { ante: Number(e.target.value) || 0 })
                        }
                        className="font-mono-tabular w-full rounded-lg border border-white/10 bg-black/40 px-2.5 py-1.5 text-xs text-white focus:border-[#F97316] focus:outline-none"
                      />
                    </div>
                  </>
                )}

                <div className="col-span-1">
                  <input
                    type="number"
                    min={1}
                    max={180}
                    value={row.minutes}
                    onChange={(e) =>
                      updateRow(row.tempId, {
                        minutes: Math.max(1, Math.min(180, Number(e.target.value) || 1)),
                      })
                    }
                    className="font-mono-tabular w-full rounded-lg border border-white/10 bg-black/40 px-1.5 py-1.5 text-center text-xs text-white focus:border-[#F97316] focus:outline-none"
                  />
                </div>

                <div className="col-span-3 flex items-center justify-end gap-1">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveRow(idx, -1)}
                    title="Выше"
                    className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:text-white disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowUp className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === rows.length - 1}
                    onClick={() => moveRow(idx, 1)}
                    title="Ниже"
                    className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:text-white disabled:opacity-30 cursor-pointer"
                  >
                    <ArrowDown className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteRow(row.tempId)}
                    title="Удалить"
                    className="rounded-lg border border-white/10 bg-white/5 p-1.5 text-rose-300 hover:text-rose-200 cursor-pointer"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
