import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, RotateCcw, X } from 'lucide-react';
import { useAppLanguage } from '../utils/useAppLanguage';

export type FeedbackStatus = 'pending' | 'success' | 'undoing' | 'undone' | 'error';

export interface FeedbackItem {
  id: string;
  status: FeedbackStatus;
  message: string;
  canUndo: boolean;
  durationMs: number;
  expiresAt?: number;
  remainingMs: number;
}

export interface RunOperationOptions<T> {
  pendingMessage: string;
  successMessage: string;
  errorMessage?: string;
  undoPendingMessage?: string;
  undoMessage?: string;
  execute: () => Promise<T>;
  onUndo?: (result: T) => Promise<void>;
}

export type RunOperationResult<T> =
  | { ok: true; data: T }
  | { ok: false; error: unknown };

interface FeedbackContextValue {
  runOperation: <T>(options: RunOperationOptions<T>) => Promise<RunOperationResult<T>>;
  notifyError: (message: string) => void;
  notifySuccess: (message: string) => void;
  dismissToast: (id: string) => void;
  triggerUndo: (id: string) => Promise<void>;
}

const FeedbackContext = createContext<FeedbackContextValue | null>(null);

const UNDO_DURATION_MS = 4000;
const SIMPLE_SUCCESS_DURATION_MS = 2800;
const UNDONE_DURATION_MS = 2200;
const ERROR_DURATION_MS = 5000;

interface InternalToastMeta {
  timerId?: number;
  onUndo?: () => Promise<void>;
  undoPendingMessage?: string;
  undoMessage?: string;
}

export const FeedbackProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t, dir } = useAppLanguage();
  const [items, setItems] = useState<FeedbackItem[]>([]);
  const metaMapRef = useRef<Map<string, InternalToastMeta>>(new Map());
  const counterRef = useRef(0);

  const clearTimer = useCallback((id: string) => {
    const meta = metaMapRef.current.get(id);
    if (meta?.timerId) {
      window.clearTimeout(meta.timerId);
      meta.timerId = undefined;
    }
  }, []);

  const dismissToast = useCallback(
    (id: string) => {
      clearTimer(id);
      metaMapRef.current.delete(id);
      setItems((prev) => prev.filter((item) => item.id !== id));
    },
    [clearTimer]
  );

  const scheduleDismiss = useCallback(
    (id: string, delayMs: number) => {
      clearTimer(id);
      const existing = metaMapRef.current.get(id) || {};
      existing.timerId = window.setTimeout(() => {
        dismissToast(id);
      }, delayMs);
      metaMapRef.current.set(id, existing);
    },
    [clearTimer, dismissToast]
  );

  // Smooth countdown progress ticker while any success-with-undo toast is active
  useEffect(() => {
    const hasActiveCountdown = items.some((i) => i.status === 'success' && i.canUndo && i.expiresAt);
    if (!hasActiveCountdown) return;

    const interval = window.setInterval(() => {
      const now = Date.now();
      setItems((prev) =>
        prev.map((item) => {
          if (item.status !== 'success' || !item.canUndo || !item.expiresAt) return item;
          const remaining = Math.max(0, item.expiresAt - now);
          return { ...item, remainingMs: remaining };
        })
      );
    }, 50);

    return () => window.clearInterval(interval);
  }, [items]);

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      metaMapRef.current.forEach((meta) => {
        if (meta.timerId) window.clearTimeout(meta.timerId);
      });
      metaMapRef.current.clear();
    };
  }, []);

  const triggerUndo = useCallback(
    async (id: string) => {
      const meta = metaMapRef.current.get(id);
      if (!meta?.onUndo) return;

      clearTimer(id);
      const undoFn = meta.onUndo;
      meta.onUndo = undefined; // prevent duplicate undo clicks

      setItems((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: 'undoing',
                message: meta.undoPendingMessage || t.common.restoringState,
                canUndo: false,
                remainingMs: 0
              }
            : item
        )
      );

      try {
        await undoFn();
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  status: 'undone',
                  message: meta.undoMessage || t.common.changeUndone,
                  canUndo: false
                }
              : item
          )
        );
        scheduleDismiss(id, UNDONE_DURATION_MS);
      } catch (err: any) {
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  status: 'error',
                  message: err?.message || t.common.couldNotUndo,
                  canUndo: false
                }
              : item
          )
        );
        scheduleDismiss(id, ERROR_DURATION_MS);
      }
    },
    [clearTimer, scheduleDismiss, t]
  );

  const runOperation = useCallback(
    async <T,>(options: RunOperationOptions<T>): Promise<RunOperationResult<T>> => {
      counterRef.current += 1;
      const id = `fb-${Date.now()}-${counterRef.current}`;

      metaMapRef.current.set(id, {
        undoPendingMessage: options.undoPendingMessage,
        undoMessage: options.undoMessage
      });

      // Keep at most 3 concurrent notifications to avoid clutter on mobile
      setItems((prev) => {
        const next: FeedbackItem[] = [
          ...prev.slice(-2),
          {
            id,
            status: 'pending',
            message: options.pendingMessage,
            canUndo: false,
            durationMs: UNDO_DURATION_MS,
            remainingMs: UNDO_DURATION_MS
          }
        ];
        return next;
      });

      try {
        const result = await options.execute();
        const canUndo = typeof options.onUndo === 'function';
        const duration = canUndo ? UNDO_DURATION_MS : SIMPLE_SUCCESS_DURATION_MS;
        const expiresAt = Date.now() + duration;

        const meta = metaMapRef.current.get(id) || {};
        if (canUndo && options.onUndo) {
          const undoHandler = options.onUndo;
          meta.onUndo = () => undoHandler(result);
        }
        metaMapRef.current.set(id, meta);

        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  status: 'success',
                  message: options.successMessage,
                  canUndo,
                  durationMs: duration,
                  expiresAt,
                  remainingMs: duration
                }
              : item
          )
        );

        scheduleDismiss(id, duration);
        return { ok: true, data: result };
      } catch (err: any) {
        const msg = err?.message || options.errorMessage || t.common.operationFailed;
        setItems((prev) =>
          prev.map((item) =>
            item.id === id
              ? {
                  ...item,
                  status: 'error',
                  message: msg,
                  canUndo: false,
                  remainingMs: 0
                }
              : item
          )
        );
        scheduleDismiss(id, ERROR_DURATION_MS);
        return { ok: false, error: err };
      }
    },
    [scheduleDismiss, t]
  );

  const notifyError = useCallback(
    (message: string) => {
      counterRef.current += 1;
      const id = `fb-err-${Date.now()}-${counterRef.current}`;
      metaMapRef.current.set(id, {});
      setItems((prev) => [
        ...prev.slice(-2),
        {
          id,
          status: 'error',
          message,
          canUndo: false,
          durationMs: ERROR_DURATION_MS,
          remainingMs: 0
        }
      ]);
      scheduleDismiss(id, ERROR_DURATION_MS);
    },
    [scheduleDismiss]
  );

  const notifySuccess = useCallback(
    (message: string) => {
      counterRef.current += 1;
      const id = `fb-ok-${Date.now()}-${counterRef.current}`;
      metaMapRef.current.set(id, {});
      setItems((prev) => [
        ...prev.slice(-2),
        {
          id,
          status: 'success',
          message,
          canUndo: false,
          durationMs: SIMPLE_SUCCESS_DURATION_MS,
          remainingMs: 0
        }
      ]);
      scheduleDismiss(id, SIMPLE_SUCCESS_DURATION_MS);
    },
    [scheduleDismiss]
  );

  return (
    <FeedbackContext.Provider
      value={{ runOperation, notifyError, notifySuccess, dismissToast, triggerUndo }}
    >
      {children}

      {/* Floating Compact Bottom Notifications (positioned cleanly above Bottom Navbar) */}
      {items.length > 0 && (
        <div
          dir={dir}
          aria-live="polite"
          aria-label={t.common.actionNotifications}
          className="fixed bottom-[72px] inset-x-0 z-50 px-3 max-w-md mx-auto pointer-events-none flex flex-col gap-2"
        >
          {items.map((item) => {
            const secondsLeft = Math.max(1, Math.ceil(item.remainingMs / 1000));
            const progressPct =
              item.durationMs > 0
                ? Math.max(0, Math.min(100, (item.remainingMs / item.durationMs) * 100))
                : 0;

            const isError = item.status === 'error';
            const isPending = item.status === 'pending' || item.status === 'undoing';

            return (
              <div
                key={item.id}
                role="status"
                className={`pointer-events-auto relative overflow-hidden rounded-2xl shadow-xl ring-1 backdrop-blur-md transition-all ${
                  isError
                    ? 'bg-red-950/95 text-white ring-red-700/60'
                    : 'bg-slate-900/95 text-white ring-slate-700/70'
                }`}
              >
                <div className="px-3.5 py-2.5 flex items-center justify-between gap-2.5">
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    {isPending && (
                      <Loader2 className="w-4 h-4 text-emerald-400 animate-spin shrink-0" />
                    )}
                    {(item.status === 'success' || item.status === 'undone') && (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    )}
                    {isError && <AlertCircle className="w-4 h-4 text-red-300 shrink-0" />}
                    <span className="font-body text-xs font-medium leading-snug break-words">
                      {item.message}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {item.status === 'success' && item.canUndo && (
                      <button
                        type="button"
                        onClick={() => triggerUndo(item.id)}
                        className="h-7 px-2.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-label text-xs font-bold inline-flex items-center gap-1 transition-colors"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{t.common.undo}</span>
                        <span className="font-mono text-[11px] opacity-80 tabular-nums">
                          {secondsLeft}{t.common.secs}
                        </span>
                      </button>
                    )}

                    {!isPending && (
                      <button
                        type="button"
                        onClick={() => dismissToast(item.id)}
                        aria-label={t.common.dismissNotification}
                        className="w-6 h-6 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Shrinking 4-second countdown bar */}
                {item.status === 'success' && item.canUndo && (
                  <div className="h-1 w-full bg-white/10">
                    <div
                      className="h-full bg-emerald-400 transition-[width] duration-75 ease-linear"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                )}

                {/* Indeterminate saving progress bar while DB writes */}
                {isPending && (
                  <div className="h-1 w-full bg-white/10 overflow-hidden">
                    <div className="h-full w-1/2 bg-emerald-400 animate-pulse rounded-full" />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </FeedbackContext.Provider>
  );
};

export function useFeedback(): FeedbackContextValue {
  const ctx = useContext(FeedbackContext);
  if (!ctx) {
    throw new Error('useFeedback must be used within a FeedbackProvider');
  }
  return ctx;
}
