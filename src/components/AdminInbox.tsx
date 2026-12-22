import { useCallback, useEffect, useState } from 'react';
import {
  Archive,
  CheckCircle2,
  Inbox,
  Loader2,
  LogIn,
  LogOut,
  Mail,
  MailOpen,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react';
import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  type Timestamp,
} from 'firebase/firestore';
import {
  ADMIN_EMAIL,
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import { useFirebase } from './AuthContext';

type MessageStatus = 'unread' | 'read' | 'archived';

interface ContactMessageRecord {
  id: string;
  fullName: string;
  email: string;
  subject: string;
  message: string;
  status: MessageStatus;
  createdAt: Timestamp | null;
}

interface AdminInboxProps {
  open: boolean;
  onClose: () => void;
}

function formatDate(ts: Timestamp | null): string {
  if (!ts) return 'Just now';
  try {
    return ts.toDate().toLocaleString(undefined, {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return 'Unknown date';
  }
}

export function AdminInbox({ open, onClose }: AdminInboxProps) {
  const { user, authReady, isAdmin, signingIn, authError, signInWithGoogle, signOutUser } =
    useFirebase();
  const [messages, setMessages] = useState<ContactMessageRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [filter, setFilter] = useState<'all' | MessageStatus>('all');
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const loadMessages = useCallback(async () => {
    if (!authReady || !isAdmin) return;
    setLoading(true);
    setErrorMsg(null);
    const path = 'contactMessages';
    try {
      const q = query(
        collection(db, path),
        orderBy('createdAt', 'desc'),
        limit(50)
      );
      const snapshot = await getDocs(q);
      const rows: ContactMessageRecord[] = snapshot.docs.map((snap) => {
        const data = snap.data();
        const status: MessageStatus =
          data.status === 'read' || data.status === 'archived' ? data.status : 'unread';
        return {
          id: snap.id,
          fullName: typeof data.fullName === 'string' ? data.fullName : '',
          email: typeof data.email === 'string' ? data.email : '',
          subject: typeof data.subject === 'string' ? data.subject : '',
          message: typeof data.message === 'string' ? data.message : '',
          status,
          createdAt: data.createdAt ?? null,
        };
      });
      setMessages(rows);
    } catch (error) {
      setErrorMsg('Unable to load messages right now. Please try refreshing.');
      try {
        handleFirestoreError(error, OperationType.LIST, path);
      } catch {
        // Structured error already logged by handleFirestoreError
      }
    } finally {
      setLoading(false);
    }
  }, [authReady, isAdmin]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && authReady && isAdmin) {
      void loadMessages();
    }
  }, [open, authReady, isAdmin, loadMessages]);

  if (!open) return null;

  const handleUpdateStatus = async (id: string, nextStatus: MessageStatus) => {
    setBusyId(id);
    setErrorMsg(null);
    const path = `contactMessages/${id}`;
    try {
      await updateDoc(doc(db, 'contactMessages', id), {
        status: nextStatus,
        updatedAt: serverTimestamp(),
      });
      setMessages((prev) =>
        prev.map((m) => (m.id === id ? { ...m, status: nextStatus } : m))
      );
    } catch (error) {
      setErrorMsg('Could not update message status. Please try again.');
      try {
        handleFirestoreError(error, OperationType.UPDATE, path);
      } catch {
        // Logged
      }
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    setBusyId(id);
    setErrorMsg(null);
    const path = `contactMessages/${id}`;
    try {
      await deleteDoc(doc(db, 'contactMessages', id));
      setMessages((prev) => prev.filter((m) => m.id !== id));
      setConfirmDeleteId(null);
    } catch (error) {
      setErrorMsg('Could not delete message. Please try again.');
      try {
        handleFirestoreError(error, OperationType.DELETE, path);
      } catch {
        // Logged
      }
    } finally {
      setBusyId(null);
    }
  };

  const counts = {
    all: messages.length,
    unread: messages.filter((m) => m.status === 'unread').length,
    read: messages.filter((m) => m.status === 'read').length,
    archived: messages.filter((m) => m.status === 'archived').length,
  };

  const visibleMessages =
    filter === 'all' ? messages : messages.filter((m) => m.status === filter);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050816]/80 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-inbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="flex max-h-[88dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#0B1020] shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] px-5 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#00D4FF]">
              <Inbox className="h-4 w-4" />
            </div>
            <div>
              <h2 id="admin-inbox-title" className="font-display text-base font-semibold text-white">
                Contact Inbox
              </h2>
              <p className="text-xs text-[#A1A1AA]">
                Private inquiries submitted from your portfolio
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                type="button"
                onClick={() => void loadMessages()}
                disabled={loading}
                aria-label="Refresh messages"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#A1A1AA] transition-colors hover:border-[#00D4FF]/40 hover:text-white disabled:opacity-50"
              >
                <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              </button>
            )}
            {user && (
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
              >
                <LogOut className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Sign Out</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close inbox"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-6">
          {!authReady ? (
            <div className="flex flex-col items-center justify-center py-16 text-[#A1A1AA]">
              <Loader2 className="h-6 w-6 animate-spin text-[#00D4FF]" />
              <p className="mt-3 text-sm">Checking session...</p>
            </div>
          ) : !user ? (
            <div className="mx-auto max-w-sm py-12 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl border border-[#00D4FF]/25 bg-[#00D4FF]/10 text-[#00D4FF]">
                <Mail className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-lg font-semibold text-white">
                Owner Sign-In Required
              </h3>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Sign in with your Google account ({ADMIN_EMAIL}) to read and manage messages sent
                through the contact form.
              </p>
              {authError && (
                <p className="mt-4 rounded-xl border border-rose-400/30 bg-rose-500/10 px-3.5 py-2.5 text-xs text-rose-200">
                  {authError}
                </p>
              )}
              <button
                type="button"
                onClick={() => void signInWithGoogle()}
                disabled={signingIn}
                className="mt-6 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#7657FF] to-[#5B3FE4] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(118,87,255,0.28)] transition-all hover:brightness-110 disabled:opacity-60"
              >
                {signingIn ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <LogIn className="h-4 w-4" />
                )}
                {signingIn ? 'Signing in...' : 'Continue with Google'}
              </button>
            </div>
          ) : !isAdmin ? (
            <div className="mx-auto max-w-sm py-12 text-center">
              <h3 className="font-display text-lg font-semibold text-white">
                Access Restricted
              </h3>
              <p className="mt-2 text-sm text-[#A1A1AA]">
                Signed in as <span className="text-white">{user.email}</span>. Only the verified
                portfolio owner can view submitted inquiries.
              </p>
              <button
                type="button"
                onClick={() => void signOutUser()}
                className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-5 py-2 text-sm font-medium text-white transition-colors hover:border-[#00D4FF]/40"
              >
                <LogOut className="h-4 w-4" />
                Sign Out &amp; Switch Account
              </button>
            </div>
          ) : (
            <div>
              {/* Filter Tabs */}
              <div className="mb-5 flex flex-wrap gap-2">
                {(['all', 'unread', 'read', 'archived'] as const).map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setFilter(tab)}
                    className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium capitalize transition-colors ${
                      filter === tab
                        ? 'border-[#00D4FF]/50 bg-[#00D4FF]/10 text-[#00D4FF]'
                        : 'border-white/10 bg-white/[0.03] text-[#A1A1AA] hover:text-white'
                    }`}
                  >
                    <span>{tab}</span>
                    <span className="font-mono tabular-nums opacity-80">{counts[tab]}</span>
                  </button>
                ))}
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="mb-4 rounded-xl border border-rose-400/35 bg-rose-500/10 px-4 py-3 text-xs text-rose-200"
                >
                  {errorMsg}
                </div>
              )}

              {loading && messages.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-14 text-[#A1A1AA]">
                  <Loader2 className="h-5 w-5 animate-spin text-[#00D4FF]" />
                  <p className="mt-3 text-sm">Loading inquiries...</p>
                </div>
              ) : visibleMessages.length === 0 ? (
                <div className="rounded-xl border border-white/[0.07] bg-[#050816]/50 px-6 py-12 text-center">
                  <Inbox className="mx-auto h-6 w-6 text-[#A1A1AA]/70" />
                  <p className="mt-3 text-sm font-medium text-white">No messages here yet</p>
                  <p className="mt-1 text-xs text-[#A1A1AA]">
                    New contact form submissions will appear in this inbox automatically.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {visibleMessages.map((msg) => (
                    <article
                      key={msg.id}
                      className={`rounded-xl border p-4 transition-colors sm:p-5 ${
                        msg.status === 'unread'
                          ? 'border-[#00D4FF]/30 bg-[#00D4FF]/[0.04]'
                          : 'border-white/[0.08] bg-[#050816]/55'
                      }`}
                    >
                      <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-sm font-semibold text-white">{msg.subject}</h3>
                            <span
                              className={`rounded-md px-2 py-0.5 text-[11px] font-medium capitalize ${
                                msg.status === 'unread'
                                  ? 'bg-[#00D4FF]/15 text-[#00D4FF]'
                                  : msg.status === 'archived'
                                    ? 'bg-white/10 text-[#A1A1AA]'
                                    : 'bg-[#7657FF]/15 text-[#C4B5FD]'
                              }`}
                            >
                              {msg.status}
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#A1A1AA]">
                            <span className="text-white/90">{msg.fullName}</span> ·{' '}
                            <a
                              href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                                msg.email
                              )}&su=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#00D4FF] hover:underline"
                            >
                              {msg.email}
                            </a>
                          </p>
                        </div>
                        <time className="shrink-0 font-mono text-[11px] tabular-nums text-[#A1A1AA]">
                          {formatDate(msg.createdAt)}
                        </time>
                      </div>

                      <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-white/85">
                        {msg.message}
                      </p>

                      <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-white/[0.07] pt-3">
                        <a
                          href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                            msg.email
                          )}&su=${encodeURIComponent(`Re: ${msg.subject}`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white transition-colors hover:border-[#00D4FF]/40 hover:text-[#00D4FF]"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          Reply
                        </a>

                        {msg.status === 'unread' ? (
                          <button
                            type="button"
                            disabled={busyId === msg.id}
                            onClick={() => void handleUpdateStatus(msg.id, 'read')}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white disabled:opacity-50"
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Mark Read
                          </button>
                        ) : (
                          <button
                            type="button"
                            disabled={busyId === msg.id}
                            onClick={() => void handleUpdateStatus(msg.id, 'unread')}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white disabled:opacity-50"
                          >
                            <MailOpen className="h-3.5 w-3.5" />
                            Mark Unread
                          </button>
                        )}

                        {msg.status !== 'archived' && (
                          <button
                            type="button"
                            disabled={busyId === msg.id}
                            onClick={() => void handleUpdateStatus(msg.id, 'archived')}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-[#A1A1AA] transition-colors hover:border-white/25 hover:text-white disabled:opacity-50"
                          >
                            <Archive className="h-3.5 w-3.5" />
                            Archive
                          </button>
                        )}

                        <div className="ml-auto flex items-center gap-2">
                          {confirmDeleteId === msg.id ? (
                            <>
                              <button
                                type="button"
                                disabled={busyId === msg.id}
                                onClick={() => void handleDelete(msg.id)}
                                className="inline-flex items-center gap-1 rounded-lg border border-rose-400/50 bg-rose-500/20 px-2.5 py-1.5 text-xs font-medium text-rose-100 transition-colors hover:bg-rose-500/30 disabled:opacity-50"
                              >
                                Confirm
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteId(null)}
                                className="inline-flex items-center rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-[#A1A1AA] hover:text-white"
                              >
                                Cancel
                              </button>
                            </>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(msg.id)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-[#A1A1AA] transition-colors hover:border-rose-400/40 hover:text-rose-200"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Delete
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
