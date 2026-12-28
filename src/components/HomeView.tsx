import React, { useState } from 'react';
import { useClub } from '../context/ClubContext.tsx';
import {
  parseRegisteredPlayers,
  parseVenueGallery,
  TEMPLATE_A_POINTS,
  TEMPLATE_B_POINTS,
  VenuePhoto,
} from '../types/poker.ts';
import { CLUB_LOGO_PATH, MALINA_LOGO_PATH, NavTab } from '../App.tsx';
import {
  ArrowRight,
  Play,
  UserPlus,
  CheckCircle2,
  Users,
  Ban,
  Clock,
  X,
  Eye,
  Calendar,
  FileText,
  MapPin,
  Copy,
  Check,
  Image as ImageIcon,
} from 'lucide-react';

interface HomeViewProps {
  onNavigate: (tab: NavTab) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ onNavigate }) => {
  const {
    announcements,
    clubContent,
    blindLevels,
    liveState,
    currentUser,
    isDealerAuthorized,
    players,
    openAuthModal,
    applyToTable,
  } = useClub();

  const [selectedTemplate, setSelectedTemplate] = useState<'1_table' | '2_tables'>('1_table');
  const [applyingTableId, setApplyingTableId] = useState<number | null>(null);
  const [selectedGameId, setSelectedGameId] = useState<number | null>(null);
  const [tableNotice, setTableNotice] = useState<string | null>(null);
  const [addressCopied, setAddressCopied] = useState(false);
  const [lightboxPhoto, setLightboxPhoto] = useState<VenuePhoto | null>(null);

  const venuePhotos = parseVenueGallery(clubContent);

  const handleCopyAddress = () => {
    const address = 'проспект Ленина, 28А/1';
    navigator.clipboard?.writeText(address).catch(() => {});
    setAddressCopied(true);
    window.setTimeout(() => setAddressCopied(false), 2200);
  };

  const currentLevel =
    liveState && blindLevels.length > 0
      ? blindLevels[liveState.currentLevelIndex] || blindLevels[0]
      : null;

  const formatClock = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentUserFullName = currentUser
    ? `${currentUser.firstName} ${currentUser.lastName}`.trim()
    : '';

  const currentUserPlayerRecord = currentUser
    ? players.find(
        (p) =>
          (currentUser.playerId && p.id === currentUser.playerId) ||
          p.name.toLowerCase() === currentUserFullName.toLowerCase()
      )
    : null;

  const selectedGame =
    selectedGameId !== null
      ? announcements.find((a) => a.id === selectedGameId) ?? null
      : null;

  const getTableStatusMeta = (status: string) => {
    switch (status) {
      case 'closed':
        return { label: 'Запись закрыта', className: 'bg-slate-700/60 text-slate-300 border border-white/10' };
      case 'upcoming':
        return { label: 'Скоро', className: 'bg-amber-500/15 text-amber-300 border border-amber-400/30' };
      default:
        return { label: 'Идёт приём заявок', className: 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30' };
    }
  };

  const handleTableApplicationAction = async (announcementId: number, tableTitle: string) => {
    if (!currentUser) {
      openAuthModal('login');
      return;
    }
    setApplyingTableId(announcementId);
    setTableNotice(null);
    try {
      const status = await applyToTable(announcementId);
      setTableNotice(
        status === 'pending'
          ? `Заявка за стол «${tableTitle}» отправлена и ожидает одобрения дилера`
          : `Заявка / участие за столом «${tableTitle}» отменены`
      );
      window.setTimeout(() => setTableNotice(null), 4500);
    } catch (err: any) {
      setTableNotice(err.message || 'Не удалось обновить заявку за стол');
    } finally {
      setApplyingTableId(null);
    }
  };

  return (
    <div className="space-y-10 sm:space-y-14 pb-16">
      {/* HERO: OFFICIAL CLUB LOGO & LIVE TABLE WIDGET */}
      <section className="glass-panel relative overflow-hidden rounded-3xl p-5 sm:p-9 lg:p-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left 7 Cols: Official Logo Badge + Headline + Actions */}
          <div className="space-y-5 sm:space-y-6 lg:col-span-7">
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <div className="relative h-24 w-24 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-full border-2 border-[#F97316]/60 bg-black shadow-[0_0_40px_-5px_rgba(249,115,22,0.45)]">
                <img
                  src={CLUB_LOGO_PATH}
                  alt="Покерный клуб Чек это проигрыш"
                  className="h-full w-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                  <span className="font-bold text-[#F97316]">ТЕХАССКИЙ ХОЛДЕМ</span>
                  <span aria-hidden="true">·</span>
                  <span>Стек 25 000</span>
                  <span aria-hidden="true">·</span>
                  <span>♠ | ♥ | ♦ | ♣</span>
                </div>

                <h1
                  className="font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl"
                  style={{ textWrap: 'balance' }}
                >
                  Чек это{' '}
                  <span className="inline-block rounded-xl bg-[#F97316] px-2.5 py-0.5 text-[#060608]">
                    проигрыш
                  </span>
                </h1>
              </div>
            </div>

            <p className="max-w-xl text-sm sm:text-base leading-relaxed text-slate-300">
              Покерный клуб «Чек это проигрыш» — Техасский Холдем. Выбирайте стол, подавайте
              заявку и следите за таймером игры в реальном времени.
            </p>

            <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1">
              <button
                onClick={() => onNavigate('live')}
                className="btn-crimson inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-extrabold whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>Экран турнира</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              {!currentUser ? (
                <button
                  onClick={() => openAuthModal('register')}
                  className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <UserPlus className="h-4 w-4 text-[#F97316]" />
                  <span>Регистрация на стол</span>
                </button>
              ) : (
                <button
                  onClick={() => onNavigate('admin')}
                  className="btn-glass inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Play className="h-4 w-4 text-[#F97316]" />
                  <span>Пульт дилера</span>
                </button>
              )}

              <button
                onClick={() => onNavigate('leaderboard')}
                className="px-3 py-2.5 text-center text-sm font-semibold text-slate-300 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                Рейтинг сезона →
              </button>
            </div>
          </div>

          {/* Right 5 Cols: Live Table Status */}
          <div className="lg:col-span-5">
            <div className="glass-well rounded-2xl p-5 sm:p-6">
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4 sm:pb-5">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={CLUB_LOGO_PATH}
                    alt="Логотип клуба"
                    className="h-11 w-11 shrink-0 rounded-full border border-[#F97316]/40 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0">
                    <div className="text-xs text-slate-400">Сейчас за столом в зале</div>
                    <div className="font-display truncate text-sm sm:text-base font-bold text-white">
                      {liveState?.tournamentTitle || 'Вечерний Холдем'}
                    </div>
                  </div>
                </div>

                <span className="shrink-0 rounded-lg bg-[#F97316]/15 px-2.5 py-1 text-xs font-extrabold text-[#F97316]">
                  {liveState?.status === 'running'
                    ? 'ИДЁТ ИГРА'
                    : liveState?.status === 'completed'
                      ? 'ЗАВЕРШЁН'
                      : 'ПАУЗА'}
                </span>
              </div>

              {liveState && (
                <div className="mt-4 sm:mt-5 space-y-4 sm:space-y-5">
                  <div className="grid grid-cols-2 gap-3 sm:gap-4">
                    <div>
                      <div className="text-xs text-slate-400">Таймер уровня</div>
                      <div className="font-mono-tabular mt-1 text-2xl font-extrabold text-white sm:text-4xl">
                        {formatClock(liveState.remainingSeconds)}
                      </div>
                    </div>
                    <div>
                      <div className="text-xs text-slate-400">Текущие блайнды</div>
                      <div className="font-mono-tabular mt-1 text-xl font-extrabold text-[#F97316] sm:text-3xl">
                        {currentLevel?.isBreak
                          ? 'ПЕРЕРЫВ'
                          : `${currentLevel?.smallBlind.toLocaleString('ru-RU')}/${currentLevel?.bigBlind.toLocaleString('ru-RU')}`}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3.5 text-xs text-slate-400">
                    <span>
                      В игре:{' '}
                      <strong className="font-mono-tabular text-white">
                        {liveState.activePlayers.length} из {liveState.totalInitialPlayers}
                      </strong>
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>
                      Стек:{' '}
                      <strong className="font-mono-tabular text-white">
                        {liveState.startingStack.toLocaleString('ru-RU')}
                      </strong>
                    </span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* EVENING TOURNAMENTS & TABLE APPLICATIONS */}
      <section className="space-y-4 sm:space-y-5">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
              Турнирные столы и заявки
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-400">
              Откройте карточку игры, чтобы посмотреть условия, одобренных дилером игроков и подать заявку
            </p>
          </div>

          {!currentUser && (
            <button
              onClick={() => openAuthModal('login')}
              className="btn-glass self-start sm:self-auto inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold text-[#F97316] hover:text-white cursor-pointer"
            >
              <UserPlus className="h-3.5 w-3.5" />
              <span>Войдите для подачи заявки</span>
            </button>
          )}
        </div>

        {tableNotice && (
          <div className="glass-crimson flex items-center justify-between rounded-2xl px-4 py-3 text-xs font-bold text-white">
            <span>{tableNotice}</span>
            <button
              onClick={() => setTableNotice(null)}
              className="text-orange-200 hover:text-white cursor-pointer"
            >
              ✕
            </button>
          </div>
        )}

        {announcements.length === 0 ? (
          <div className="glass-panel rounded-3xl p-8 text-center text-sm text-slate-400">
            Активных столов пока нет. Дилер скоро опубликует расписание ближайших игр.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:gap-5 lg:grid-cols-3">
            {announcements.map((item, idx) => {
              const approvedList = parseRegisteredPlayers(item.registeredPlayersJson);
              const pendingList = parseRegisteredPlayers(item.pendingPlayersJson);
              const approvedCount = approvedList.length;
              const isMeMatch = (r: { playerId: number; name: string }) =>
                Boolean(
                  currentUser &&
                    ((currentUser.playerId && r.playerId === currentUser.playerId) ||
                      r.name.toLowerCase() === currentUserFullName.toLowerCase())
                );
              const isUserApproved = approvedList.some(isMeMatch);
              const isUserPending = pendingList.some(isMeMatch);
              const isFull = approvedCount >= item.spotsTotal;
              const isClosed = item.status === 'closed';
              const isBanned = Boolean(currentUserPlayerRecord?.isBanned);
              const fillPct = Math.min(100, Math.round((approvedCount / Math.max(1, item.spotsTotal)) * 100));
              const statusMeta = getTableStatusMeta(item.status);

              return (
                <div
                  key={item.id}
                  onClick={() => setSelectedGameId(item.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedGameId(item.id);
                    }
                  }}
                  className={`flex flex-col justify-between rounded-2xl p-5 sm:p-6 transition-all cursor-pointer group ${
                    isUserApproved
                      ? 'glass-crimson'
                      : isUserPending
                        ? 'glass-card border-amber-400/45'
                        : 'glass-card'
                  }`}
                >
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <span className={`rounded-lg px-2 py-0.5 text-[11px] font-bold ${statusMeta.className}`}>
                        {statusMeta.label}
                      </span>
                      <span className="font-mono-tabular font-bold text-[#F97316]">
                        {item.eventDate}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                        Стол #{idx + 1}
                      </div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-white group-hover:text-orange-200 transition-colors">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-slate-300 line-clamp-2">
                      {item.description}
                    </p>

                    {/* Approved Seat Progress Bar */}
                    <div className="pt-1 space-y-1.5">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-400">
                          {approvedCount > 11
                            ? `2 стола (${Math.ceil(approvedCount / 2)} + ${Math.floor(approvedCount / 2)})`
                            : '1 стол'}
                        </span>
                        <span className="font-mono-tabular font-bold text-white">
                          Одобрено: {approvedCount} / {item.spotsTotal}
                        </span>
                      </div>
                      <div className="glass-well h-2 w-full overflow-hidden rounded-full">
                        <div
                          className="h-full bg-gradient-to-r from-[#EA580C] to-[#FB923C] transition-all duration-300"
                          style={{ width: `${fillPct}%` }}
                        />
                      </div>
                    </div>

                    {/* Approved Players Preview */}
                    <div className="pt-1.5 flex items-center justify-between gap-2 text-[11px]">
                      <span className="inline-flex items-center gap-1.5 text-slate-300 font-semibold">
                        <Users className="h-3.5 w-3.5 text-[#F97316]" />
                        <span>Одобренные: {approvedCount}</span>
                      </span>
                      {pendingList.length > 0 && (
                        <span className="inline-flex items-center gap-1 rounded-md bg-amber-500/15 px-2 py-0.5 font-bold text-amber-300">
                          <Clock className="h-3 w-3" />
                          <span>Заявок: {pendingList.length}</span>
                        </span>
                      )}
                    </div>

                    {/* Compact status pill for current user */}
                    {isUserApproved && (
                      <div className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 px-2.5 py-1 text-[11px] font-bold text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        <span>Вы одобрены дилером</span>
                      </div>
                    )}
                    {isUserPending && (
                      <div className="inline-flex items-center gap-1.5 rounded-lg bg-amber-500/20 border border-amber-400/40 px-2.5 py-1 text-[11px] font-bold text-amber-200">
                        <Clock className="h-3.5 w-3.5" />
                        <span>Ваша заявка на рассмотрении</span>
                      </div>
                    )}
                  </div>

                  {/* Card Footer Buttons */}
                  <div className="mt-5 flex flex-col gap-2 border-t border-white/10 pt-4">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedGameId(item.id);
                      }}
                      className="btn-glass w-full inline-flex items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-extrabold text-white cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5 text-[#F97316]" />
                      <span>Открыть карточку игры</span>
                    </button>

                    {!currentUser ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openAuthModal('login');
                        }}
                        className="btn-crimson w-full inline-flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-extrabold cursor-pointer"
                      >
                        <UserPlus className="h-3.5 w-3.5" />
                        <span>Войти и подать заявку</span>
                      </button>
                    ) : isBanned ? (
                      <div className="flex items-center justify-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/15 py-2 text-xs font-bold text-rose-300">
                        <Ban className="h-3.5 w-3.5" />
                        <span>Заявка недоступна (Бан)</span>
                      </div>
                    ) : isUserApproved || isUserPending ? null : isClosed ? (
                      <div className="glass-well rounded-xl py-2 text-center text-xs font-bold text-slate-400">
                        Приём заявок закрыт
                      </div>
                    ) : isFull ? (
                      <div className="glass-well rounded-xl py-2 text-center text-xs font-bold text-slate-400">
                        Все места заняты ({approvedCount}/{item.spotsTotal})
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={applyingTableId === item.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleTableApplicationAction(item.id, item.title);
                        }}
                        className="btn-crimson w-full inline-flex items-center justify-center gap-2 rounded-xl py-2 text-xs font-extrabold disabled:opacity-50 cursor-pointer"
                      >
                        <UserPlus className="h-3.5 w-3.5" />
                        <span>Подать заявку</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* GAME CARD DETAILS MODAL */}
      {selectedGame && (() => {
        const approvedList = parseRegisteredPlayers(selectedGame.registeredPlayersJson);
        const pendingList = parseRegisteredPlayers(selectedGame.pendingPlayersJson);
        const approvedCount = approvedList.length;
        const isMeMatch = (r: { playerId: number; name: string }) =>
          Boolean(
            currentUser &&
              ((currentUser.playerId && r.playerId === currentUser.playerId) ||
                r.name.toLowerCase() === currentUserFullName.toLowerCase())
          );
        const isUserApproved = approvedList.some(isMeMatch);
        const isUserPending = pendingList.some(isMeMatch);
        const isFull = approvedCount >= selectedGame.spotsTotal;
        const isClosed = selectedGame.status === 'closed';
        const isBanned = Boolean(currentUserPlayerRecord?.isBanned);
        const fillPct = Math.min(
          100,
          Math.round((approvedCount / Math.max(1, selectedGame.spotsTotal)) * 100)
        );
        const statusMeta = getTableStatusMeta(selectedGame.status);

        return (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md"
            onClick={() => setSelectedGameId(null)}
          >
            <div
              className="glass-panel relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl p-5 sm:p-8 shadow-2xl space-y-5"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setSelectedGameId(null)}
                className="btn-glass absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-xl text-slate-300 hover:text-white cursor-pointer"
                aria-label="Закрыть карточку игры"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Modal Header */}
              <div className="pr-10 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className={`rounded-lg px-2.5 py-1 text-xs font-bold ${statusMeta.className}`}>
                    {statusMeta.label}
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-lg bg-[#F97316]/15 px-2.5 py-1 text-xs font-bold text-[#F97316]">
                    <Calendar className="h-3.5 w-3.5" />
                    <span>{selectedGame.eventDate}</span>
                  </span>
                </div>

                <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  {selectedGame.title}
                </h2>
                <p className="text-xs sm:text-sm font-semibold text-slate-300">
                  {selectedGame.format}
                </p>
              </div>

              {/* Description */}
              <div className="glass-well rounded-2xl p-4 space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-[#F97316]">
                  <FileText className="h-3.5 w-3.5" />
                  <span>Информация по столу</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-200">
                  {selectedGame.description}
                </p>
              </div>

              {/* Seats Progress */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                  <span className="font-semibold text-slate-300">
                    Заполнено одобренных мест
                  </span>
                  <span className="font-mono-tabular font-extrabold text-white">
                    {approvedCount} / {selectedGame.spotsTotal}
                    {pendingList.length > 0 && (
                      <span className="ml-2 text-xs font-bold text-amber-300">
                        (+{pendingList.length} на рассмотрении)
                      </span>
                    )}
                  </span>
                </div>
                <div className="glass-well h-2.5 w-full overflow-hidden rounded-full">
                  <div
                    className="h-full bg-gradient-to-r from-[#EA580C] to-[#FB923C] transition-all duration-300"
                    style={{ width: `${fillPct}%` }}
                  />
                </div>
              </div>

              {/* Approved Players List */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-white">
                    <Users className="h-4 w-4 text-emerald-400" />
                    <span>Одобренные дилером игроки ({approvedCount})</span>
                  </div>
                </div>

                {approvedList.length === 0 ? (
                  <div className="glass-well rounded-2xl p-4 text-center text-xs text-slate-400">
                    Дилер ещё не одобрил ни одного игрока за этот стол.
                  </div>
                ) : approvedList.length > 11 ? (
                  <div className="space-y-3">
                    <div className="text-xs font-semibold text-[#F97316]">
                      Игроков больше 11 — разделены на 2 стола
                    </div>
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {[0, 1].map((tableIdx) => {
                        const tablePlayers = approvedList.filter((_, i) => i % 2 === tableIdx);
                        return (
                          <div key={`modal-table-${tableIdx + 1}`} className="space-y-2">
                            <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                              <span>Стол {tableIdx + 1}</span>
                              <span className="font-mono-tabular text-[#F97316]">
                                {tablePlayers.length} чел.
                              </span>
                            </div>
                            <div className="space-y-2">
                              {tablePlayers.map((player, pIdx) => {
                                const isMe = isMeMatch(player);
                                return (
                                  <div
                                    key={`${selectedGame.id}-t${tableIdx + 1}-${player.playerId}-${player.name}`}
                                    className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs ${
                                      isMe
                                        ? 'border border-[#F97316]/60 bg-[#F97316]/15 text-white'
                                        : 'glass-well text-slate-200'
                                    }`}
                                  >
                                    <div className="flex items-center gap-2.5 min-w-0">
                                      <span className="font-mono-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-black/50 text-[11px] font-bold text-[#F97316]">
                                        {pIdx + 1}
                                      </span>
                                      <div className="min-w-0">
                                        <div className="truncate font-bold">
                                          {player.name} {isMe && <span className="text-[#F97316]">(Вы)</span>}
                                        </div>
                                        {player.nickname && (
                                          <div className="truncate text-[11px] text-slate-400">
                                            {player.nickname}
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {approvedList.map((player, pIdx) => {
                      const isMe = isMeMatch(player);
                      return (
                        <div
                          key={`${selectedGame.id}-approved-${player.playerId}-${player.name}`}
                          className={`flex items-center justify-between gap-2 rounded-xl px-3.5 py-2.5 text-xs ${
                            isMe
                              ? 'border border-[#F97316]/60 bg-[#F97316]/15 text-white'
                              : 'glass-well text-slate-200'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span className="font-mono-tabular flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-black/50 text-[11px] font-bold text-[#F97316]">
                              {pIdx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="truncate font-bold">
                                {player.name} {isMe && <span className="text-[#F97316]">(Вы)</span>}
                              </div>
                              {player.nickname && (
                                <div className="truncate text-[11px] text-slate-400">
                                  {player.nickname}
                                </div>
                              )}
                            </div>
                          </div>
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Current user pending notice */}
              {isUserPending && (
                <div className="flex items-center gap-2.5 rounded-2xl border border-amber-400/40 bg-amber-500/15 px-4 py-3 text-xs font-bold text-amber-200">
                  <Clock className="h-4 w-4 shrink-0 text-amber-300" />
                  <span>
                    Ваша заявка отправлена дилеру и ожидает одобрения. После подтверждения вы появитесь в списке выше.
                  </span>
                </div>
              )}

              {/* Modal Actions */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 border-t border-white/10 pt-5">
                {!currentUser ? (
                  <button
                    type="button"
                    onClick={() => openAuthModal('login')}
                    className="btn-crimson flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-extrabold cursor-pointer"
                  >
                    <UserPlus className="h-4 w-4" />
                    <span>Войти, чтобы подать заявку</span>
                  </button>
                ) : isBanned ? (
                  <div className="flex-1 flex items-center justify-center gap-2 rounded-xl border border-rose-500/40 bg-rose-500/15 py-3 text-xs font-bold text-rose-300">
                    <Ban className="h-4 w-4" />
                    <span>Заявка недоступна (Бан в клубе)</span>
                  </div>
                ) : isUserApproved ? (
                  <button
                    type="button"
                    disabled={applyingTableId === selectedGame.id}
                    onClick={() =>
                      handleTableApplicationAction(selectedGame.id, selectedGame.title)
                    }
                    className="btn-glass flex-1 inline-flex items-center justify-center gap-2 rounded-xl border-emerald-400/50 py-3 text-xs sm:text-sm font-extrabold text-emerald-300 hover:text-white cursor-pointer"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                    <span>Вы одобрены ✓ (Отменить участие)</span>
                  </button>
                ) : isUserPending ? (
                  <button
                    type="button"
                    disabled={applyingTableId === selectedGame.id}
                    onClick={() =>
                      handleTableApplicationAction(selectedGame.id, selectedGame.title)
                    }
                    className="btn-glass flex-1 inline-flex items-center justify-center gap-2 rounded-xl border-amber-400/50 py-3 text-xs sm:text-sm font-extrabold text-amber-200 hover:text-white cursor-pointer"
                  >
                    <Clock className="h-4 w-4 text-amber-300" />
                    <span>Заявка на рассмотрении (Отозвать заявку)</span>
                  </button>
                ) : isClosed ? (
                  <div className="glass-well flex-1 rounded-xl py-3 text-center text-xs sm:text-sm font-bold text-slate-400">
                    Приём заявок за этот стол закрыт
                  </div>
                ) : isFull ? (
                  <div className="glass-well flex-1 rounded-xl py-3 text-center text-xs sm:text-sm font-bold text-slate-400">
                    Все места одобрены ({approvedCount}/{selectedGame.spotsTotal})
                  </div>
                ) : (
                  <button
                    type="button"
                    disabled={applyingTableId === selectedGame.id}
                    onClick={() =>
                      handleTableApplicationAction(selectedGame.id, selectedGame.title)
                    }
                    className="btn-crimson flex-1 inline-flex items-center justify-center gap-2 rounded-xl py-3 text-sm font-extrabold disabled:opacity-50 cursor-pointer"
                  >
                    <UserPlus className="h-4 w-4" />
                    <span>Подать заявку на стол</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setSelectedGameId(null)}
                  className="btn-glass rounded-xl px-5 py-3 text-xs sm:text-sm font-bold text-slate-200 hover:text-white cursor-pointer"
                >
                  Закрыть
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* VENUE SECTION: MALINA */}
      <section className="glass-panel rounded-3xl p-5 sm:p-8 lg:p-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left: Logo + Address + Actions */}
          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-center gap-4 sm:gap-5">
              <div className="flex h-24 w-24 sm:h-28 sm:w-28 shrink-0 items-center justify-center rounded-2xl bg-white p-2.5 shadow-lg">
                <img
                  src={MALINA_LOGO_PATH}
                  alt="Логотип malina"
                  className="h-full w-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="space-y-1.5 min-w-0">
                <div className="text-xs text-slate-400">Место проведения игр</div>
                <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  malina
                </h2>
                <div className="flex items-start gap-1.5 text-sm text-slate-200">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F97316]" />
                  <span>проспект Ленина, 28А/1</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="btn-glass inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                {addressCopied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Адрес скопирован</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5 text-[#F97316]" />
                    <span>Скопировать адрес</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onNavigate('rules')}
                className="px-3 py-2 text-xs font-semibold text-slate-300 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                Регламент →
              </button>
            </div>
          </div>

          {/* Right: Gallery */}
          <div className="lg:col-span-7">
            {venuePhotos.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {venuePhotos.map((photo) => (
                  <button
                    key={photo.id}
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-black/50 border border-white/10 text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
                  >
                    <img
                      src={photo.url}
                      alt={photo.caption || 'malina — интерьер'}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                    {photo.caption && (
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent px-3 pb-2.5 pt-6">
                        <div className="truncate text-xs font-medium text-white">
                          {photo.caption}
                        </div>
                      </div>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="glass-well flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl p-6">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-[#F97316]">
                    <ImageIcon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold text-white">Галерея зала</div>
                    <p className="text-xs text-slate-400">
                      Фотографии площадки malina появятся здесь после загрузки дилером.
                    </p>
                  </div>
                </div>
                {isDealerAuthorized && (
                  <button
                    type="button"
                    onClick={() => onNavigate('admin')}
                    className="btn-glass self-start sm:self-auto rounded-xl px-4 py-2 text-xs font-bold text-white whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Добавить фото
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* GALLERY LIGHTBOX */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-4xl w-full space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Закрыть фото"
              className="btn-glass ml-auto flex h-10 w-10 items-center justify-center rounded-xl text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-black">
              <img
                src={lightboxPhoto.url}
                alt={lightboxPhoto.caption || 'malina'}
                className="max-h-[75vh] w-full object-contain"
                referrerPolicy="no-referrer"
              />
            </div>
            {lightboxPhoto.caption && (
              <div className="text-center text-sm text-slate-200">{lightboxPhoto.caption}</div>
            )}
          </div>
        </div>
      )}

      {/* POINTS TABLE */}
      <section className="glass-panel space-y-5 rounded-3xl p-5 sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-white">
              Сетка начисления очков
            </h2>
            <p className="mt-1 text-xs text-slate-400">
              До 11 игроков — 1 стол, больше 11 — автоматически 2 стола
            </p>
          </div>

          <div className="glass-well flex items-center gap-1 rounded-xl p-1 sm:w-80">
            <button
              onClick={() => setSelectedTemplate('1_table')}
              className={`flex-1 rounded-lg px-2.5 py-2 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                selectedTemplate === '1_table'
                  ? 'btn-crimson'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              1 стол (до 11 мест)
            </button>
            <button
              onClick={() => setSelectedTemplate('2_tables')}
              className={`flex-1 rounded-lg px-2.5 py-2 text-xs font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                selectedTemplate === '2_tables'
                  ? 'btn-crimson'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              2 стола (12–20 мест)
            </button>
          </div>
        </div>

        {selectedTemplate === '1_table' ? (
          <div className="grid grid-cols-2 xs:grid-cols-4 sm:grid-cols-6 lg:grid-cols-11 gap-2.5">
            {Object.entries(TEMPLATE_A_POINTS).map(([place, pts]) => (
              <div key={place} className="glass-well rounded-xl p-3 text-center">
                <div className="text-[11px] text-slate-400">#{place} место</div>
                <div className="font-mono-tabular mt-0.5 text-sm font-bold text-white">
                  +{pts}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 xs:grid-cols-4 sm:grid-cols-5 lg:grid-cols-10 gap-2.5">
            {Object.entries(TEMPLATE_B_POINTS).map(([place, pts]) => (
              <div key={place} className="glass-well rounded-xl p-2.5 text-center">
                <div className="text-[11px] text-slate-400">#{place}</div>
                <div className="font-mono-tabular mt-0.5 text-xs font-bold text-white">
                  +{pts}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};
