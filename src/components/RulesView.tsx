import React, { useState } from 'react';
import { useClub } from '../context/ClubContext.tsx';
import { TEMPLATE_A_POINTS, TEMPLATE_B_POINTS } from '../types/poker.ts';
import { MapPin, ArrowRight } from 'lucide-react';
import type { NavTab } from '../App.tsx';

interface RulesViewProps {
  onNavigate?: (tab: NavTab) => void;
}

export const RulesView: React.FC<RulesViewProps> = ({ onNavigate }) => {
  const { blindLevels, liveState } = useClub();
  const [pointsTab, setPointsTab] = useState<'1_table' | '2_tables'>('1_table');

  const activePoints = pointsTab === '1_table' ? TEMPLATE_A_POINTS : TEMPLATE_B_POINTS;

  return (
    <div className="space-y-10 sm:space-y-12 pb-16 max-w-5xl mx-auto">
      {/* Header */}
      <section className="border-b border-white/10 pb-6 sm:pb-8 space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
          <span>«Техасский холдем»</span>
          <span aria-hidden="true">·</span>
          <span>Стек {(liveState?.startingStack || 25000).toLocaleString('ru-RU')}</span>
          <span aria-hidden="true">·</span>
          <span className="inline-flex items-center gap-1 text-slate-300">
            <MapPin className="h-3.5 w-3.5 text-[#F97316]" />
            <span>malina, проспект Ленина, 28А/1</span>
          </span>
        </div>

        <h1
          className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white"
          style={{ textWrap: 'balance' }}
        >
          Регламент клуба «Чек это проигрыш»
        </h1>
      </section>

      {/* 1. Общие положения */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-12 border-b border-white/10 pb-8 sm:pb-10">
        <div className="md:col-span-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            01. Общие положения
          </h2>
        </div>

        <div className="md:col-span-8">
          <p className="text-sm sm:text-base leading-relaxed text-slate-300">
            Покер — пространство для интеллектуального досуга, живого общения и комфортной игры.
            Основной принцип — взаимное уважение при условии, что личная свобода одного не ущемляет
            комфорт другого.
          </p>
        </div>
      </section>

      {/* 2. Этикет и поведение */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-12 border-b border-white/10 pb-8 sm:pb-10">
        <div className="md:col-span-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            02. Этикет и поведение
          </h2>
        </div>

        <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7 text-sm">
          <div className="space-y-2.5 border-t border-white/10 pt-3.5">
            <h3 className="font-semibold text-white">Общение за столом</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-4">
              <li>Старайтесь не подсказывать решения другим игрокам.</li>
              <li>Старайтесь не смотреть карты других игроков, если вы вышли из раздачи.</li>
              <li>Оскорбления и токсичные комментарии не приветствуются.</li>
            </ul>
          </div>

          <div className="space-y-2.5 border-t border-white/10 pt-3.5">
            <h3 className="font-semibold text-white">Поведение в игре</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-4">
              <li>Действуйте в свою очередь.</li>
              <li>Не затягивайте решения без причины.</li>
              <li>Держите фишки и карты в зоне видимости.</li>
            </ul>
          </div>

          <div className="space-y-2.5 border-t border-white/10 pt-3.5">
            <h3 className="font-semibold text-white">Ставки</h3>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300">
              Объявляйте ставки чётко. Если вы повышаете ставку — её нужно озвучить; ставка молча
              приравнивается к Call (уравниванию ставки предыдущего игрока).
            </p>
          </div>

          <div className="space-y-2.5 border-t border-white/10 pt-3.5">
            <h3 className="font-semibold text-white">Карты</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-4">
              <li>Не показывайте карты до завершения раздачи.</li>
              <li>Сбрасывайте карты так, чтобы дилер видел действие.</li>
            </ul>
          </div>

          <div className="space-y-2.5 border-t border-white/10 pt-3.5">
            <h3 className="font-semibold text-white">Технические моменты</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-4">
              <li>Минимизируйте использование телефона за столом.</li>
              <li>Предупреждайте перед длительным отсутствием.</li>
            </ul>
          </div>

          <div className="space-y-2.5 border-t border-white/10 pt-3.5">
            <h3 className="font-semibold text-white">Приветствуется</h3>
            <ul className="space-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-4">
              <li>Полная отдача игре в меру.</li>
              <li>Отдых, расслабление, общение и обмен опытом.</li>
            </ul>
          </div>

          <div className="sm:col-span-2 space-y-2.5 border-t border-white/10 pt-3.5">
            <h3 className="font-semibold text-rose-300">Запреты</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-1.5 text-xs sm:text-sm text-slate-300 list-disc pl-4">
              <li>Игра на реальные деньги — строго запрещена по статьям УК РФ.</li>
              <li>Оскорбления и агрессия по отношению к другим участникам.</li>
              <li>Порча имущества — участник несёт материальную ответственность.</li>
              <li>Нахождение в состоянии сильного алкогольного опьянения.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3. Штрафные действия */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-12 border-b border-white/10 pb-8 sm:pb-10">
        <div className="md:col-span-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            03. Штрафные действия
          </h2>
        </div>

        <div className="md:col-span-8 divide-y divide-white/10 border-t border-b border-white/10 text-sm">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 py-4">
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300 max-w-xl">
              Не показывайте карты соседним игрокам до конца раздачи (даже если игроки вышли из
              раздачи).
            </p>
            <span className="font-mono-tabular text-xs sm:text-sm font-bold text-amber-400 shrink-0">
              −500 фишек в банк
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 py-4">
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300 max-w-xl">
              С натсовой комбинацией (сильнейшая возможная комбинация на столе с учётом ваших
              карманных карт) нельзя «чекать» или отвечать «кол» на ставку соперника. На чек нужно
              делать ставку, на ставку — «рейз» либо «All In».
            </p>
            <span className="font-mono-tabular text-xs sm:text-sm font-bold text-[#F97316] shrink-0">
              Удаление на 5 мин
            </span>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 py-4">
            <p className="text-xs sm:text-sm leading-relaxed text-slate-300 max-w-xl">
              Не договаривайтесь и не уточняйте действия у соперников (попросить чекнуть, узнать,
              будет ли рейз).
            </p>
            <span className="font-mono-tabular text-xs sm:text-sm font-bold text-rose-400 shrink-0">
              −1 000 фишек в банк
            </span>
          </div>
        </div>
      </section>

      {/* 4. Регламент проведения */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-12 border-b border-white/10 pb-8 sm:pb-10">
        <div className="md:col-span-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            04. Проведение турнира
          </h2>
        </div>

        <div className="md:col-span-8 space-y-3 text-xs sm:text-sm leading-relaxed text-slate-300">
          <ol className="space-y-2.5 list-decimal pl-4">
            <li>За вечер проводится от двух до трёх турниров.</li>
            <li>Каждому игроку выдаётся стартовый стек 25 000 фишек.</li>
            <li>
              До 11 участников игра проходит за 1 столом; при большем количестве игроков столы
              автоматически разделяются на 2.
            </li>
            <li>
              Розыгрыш боксов (мест за столом): дилер выкладывает карты от туза до 10, каждый игрок
              вытягивает карту и занимает соответствующее место (туз — место №1).
            </li>
            <li>
              Розыгрыш Button (кнопки): каждому игроку в открытую выкладывается по одной карте,
              обладатель самой старшей карты становится Button.
            </li>
          </ol>
        </div>
      </section>

      {/* 5. Блайнды (live from dealer settings) */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-12 border-b border-white/10 pb-8 sm:pb-10">
        <div className="md:col-span-4 space-y-2">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            05. Блайнды
          </h2>
          <p className="text-xs text-slate-400">
            Актуальная таблица уровней из пульта дилера.
          </p>
        </div>

        <div className="md:col-span-8 overflow-x-auto">
          <table className="w-full min-w-[420px] text-left text-sm">
            <thead>
              <tr className="border-b border-white/15 text-xs text-slate-400">
                <th className="py-2.5 pr-4 font-medium">Уровень</th>
                <th className="py-2.5 pr-4 font-medium">Блайнды</th>
                <th className="py-2.5 pr-4 font-medium">Анте</th>
                <th className="py-2.5 text-right font-medium">Время</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {blindLevels.map((lvl) => (
                <tr
                  key={lvl.id}
                  className={lvl.isBreak ? 'text-[#F97316]' : 'text-slate-200'}
                >
                  <td className="py-2.5 pr-4 font-medium whitespace-nowrap">
                    {lvl.isBreak ? 'Перерыв' : `Уровень ${lvl.levelNumber ?? lvl.levelOrder}`}
                  </td>
                  <td className="py-2.5 pr-4 font-mono-tabular whitespace-nowrap">
                    {lvl.isBreak
                      ? lvl.breakTitle || 'Перерыв на укрупнение'
                      : `${lvl.smallBlind.toLocaleString('ru-RU')} / ${lvl.bigBlind.toLocaleString('ru-RU')}`}
                  </td>
                  <td className="py-2.5 pr-4 font-mono-tabular text-slate-400 whitespace-nowrap">
                    {lvl.isBreak
                      ? '—'
                      : lvl.ante > 0
                        ? lvl.ante.toLocaleString('ru-RU')
                        : '—'}
                  </td>
                  <td className="py-2.5 text-right font-mono-tabular whitespace-nowrap">
                    {Math.max(1, Math.round(lvl.durationSeconds / 60))} мин
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 6. Система рейтинга */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-12">
        <div className="md:col-span-4 space-y-4">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
            06. Система рейтинга
          </h2>

          <p className="text-xs leading-relaxed text-slate-400">
            Очки начисляются по итогу выбывания и автоматически учитываются в таблице рейтинга.
          </p>

          <div className="glass-well inline-flex w-full sm:w-auto items-center gap-1 rounded-xl p-1">
            <button
              type="button"
              onClick={() => setPointsTab('1_table')}
              className={`flex-1 sm:flex-initial rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                pointsTab === '1_table'
                  ? 'btn-crimson'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              1 стол (до 11)
            </button>
            <button
              type="button"
              onClick={() => setPointsTab('2_tables')}
              className={`flex-1 sm:flex-initial rounded-lg px-3 py-1.5 text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                pointsTab === '2_tables'
                  ? 'btn-crimson'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              2 стола (от 12)
            </button>
          </div>
        </div>

        <div className="md:col-span-8 space-y-5">
          <div className="grid grid-cols-3 xs:grid-cols-4 sm:grid-cols-5 gap-x-5 gap-y-3">
            {Object.entries(activePoints).map(([place, pts]) => (
              <div
                key={`${pointsTab}-${place}`}
                className="flex items-baseline justify-between border-b border-white/10 pb-2 text-sm"
              >
                <span className="font-mono-tabular text-xs text-slate-400">{place} место</span>
                <span className="font-mono-tabular font-bold text-white">{pts}</span>
              </div>
            ))}
          </div>

          <p className="text-xs sm:text-sm text-slate-300">
            По итогам рейтинга проводится «Финальный стол» с топ-10 игроками.
          </p>
        </div>
      </section>

      {onNavigate && (
        <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-6">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="btn-glass inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-xs font-bold text-white cursor-pointer"
          >
            <span>К столам</span>
            <ArrowRight className="h-3.5 w-3.5 text-[#F97316]" />
          </button>
        </div>
      )}
    </div>
  );
};
