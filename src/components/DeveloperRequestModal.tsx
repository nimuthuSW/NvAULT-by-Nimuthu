import React, { useState } from 'react';
import {
  X, Send, MessageSquarePlus, Sparkles, CheckCircle2,
  ExternalLink, Mail, Clock, Layers
} from 'lucide-react';
import { CATEGORIES } from '../data/registry';
import {
  DeveloperRequestItem,
  getSavedRequests,
  saveDeveloperRequest
} from '../utils/telemetry';

interface DeveloperRequestModalProps {
  open: boolean;
  onClose: () => void;
}

export const DeveloperRequestModal: React.FC<DeveloperRequestModalProps> = ({
  open,
  onClose
}) => {
  if (!open) return null;

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [priority, setPriority] = useState<'normal' | 'high' | 'urgent'>('normal');
  const [description, setDescription] = useState('');
  const [contact, setContact] = useState('');
  const [submitted, setSubmitted] = useState<DeveloperRequestItem | null>(null);
  const [requests, setRequests] = useState<DeveloperRequestItem[]>(() => getSavedRequests());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    const saved = saveDeveloperRequest({
      title: title.trim(),
      category,
      priority,
      description: description.trim() || 'Custom component request submitted via NvAULT.',
      contact: contact.trim() || 'Anonymous Developer'
    });

    setSubmitted(saved);
    setRequests(getSavedRequests());
  };

  const handleOpenGitHubIssue = () => {
    const cleanTitle = (title || submitted?.title || 'New Component').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 120);
    const cleanDesc = (description || submitted?.description || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, 1500);
    const cleanContact = (contact || 'Community Member').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 120);

    const issueTitle = encodeURIComponent(`[Component Request] ${cleanTitle}`);
    const issueBody = encodeURIComponent(
      `### Component / Feature Request\n\n` +
      `- **Category:** ${category}\n` +
      `- **Priority:** ${priority.toUpperCase()}\n` +
      `- **Requested By:** ${cleanContact}\n\n` +
      `### Description & Requirements\n${cleanDesc}\n\n` +
      `---\n*Submitted from the NvAULT Live Playground*`
    );
    window.open(
      `https://github.com/nimuthuSW/NvAULT-by-Nimuthu/issues/new?title=${issueTitle}&body=${issueBody}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const handleSendEmail = () => {
    const cleanTitle = (title || submitted?.title || 'Custom Component').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 120);
    const cleanDesc = (description || submitted?.description || '').replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, 1500);
    const cleanContact = (contact || 'Anonymous').replace(/[\u0000-\u001F\u007F]/g, '').trim().slice(0, 120);

    const subject = encodeURIComponent(`[NvAULT Request] ${cleanTitle}`);
    const body = encodeURIComponent(
      `Hi Nimuthu,\n\nI'd like to request a new component/feature on NvAULT:\n\n` +
      `Title: ${cleanTitle}\n` +
      `Category: ${category}\n` +
      `Priority: ${priority}\n` +
      `Details:\n${cleanDesc}\n\n` +
      `Contact: ${cleanContact}`
    );
    window.location.href = `mailto:nimuthusw4@gmail.com?subject=${subject}&body=${body}`;
  };

  const resetForm = () => {
    setTitle('');
    setDescription('');
    setSubmitted(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4 overflow-y-auto">
      <div className="relative w-full max-w-2xl rounded-2xl border border-zinc-800 bg-zinc-950 shadow-2xl overflow-hidden my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-800 bg-zinc-900/60">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/15 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
              <MessageSquarePlus className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-white">Request from the Developer</h2>
              <p className="text-[11px] text-zinc-400">
                Ask Nimuthu for a custom React component, new preset, or feature integration
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-zinc-400 hover:text-white hover:bg-zinc-800 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5">
          {!submitted ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2 space-y-1">
                  <label className="block text-xs font-medium text-zinc-300">
                    What component or feature do you need? *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={120}
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Drag-and-drop Gantt Chart, Stripe Checkout Modal, Multi-step Stepper..."
                    className="w-full px-3.5 py-2 text-xs rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-zinc-300">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-200 focus:outline-none focus:border-indigo-500"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                    <option value="Custom / Other">Custom / Other</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-zinc-300">Priority Level</label>
                  <div className="grid grid-cols-3 gap-1.5 bg-zinc-900 border border-zinc-800 rounded-xl p-1">
                    {(['normal', 'high', 'urgent'] as const).map((p) => (
                      <button
                        key={p}
                        type="button"
                        onClick={() => setPriority(p)}
                        className={`py-1 rounded-lg text-[11px] font-medium capitalize transition cursor-pointer ${
                          priority === p
                            ? 'bg-indigo-600 text-white'
                            : 'text-zinc-400 hover:text-zinc-200'
                        }`}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-zinc-300">
                  Details, States, or Design Specs
                </label>
                <textarea
                  rows={3}
                  maxLength={1500}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe the behavior, responsive breakpoints, props, or paste a reference link..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="space-y-1">
                <label className="block text-xs font-medium text-zinc-300">
                  Your Name / GitHub / Email (optional, so we can notify you)
                </label>
                <input
                  type="text"
                  maxLength={120}
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="@github-handle or you@domain.com"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-zinc-900 border border-zinc-800 text-zinc-100 placeholder:text-zinc-500 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-zinc-800/80">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleOpenGitHubIssue}
                    className="px-3 py-2 rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-200 flex items-center gap-1.5 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-indigo-400" />
                    <span>Open on GitHub Issues</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSendEmail}
                    className="px-3 py-2 rounded-xl border border-zinc-800 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-200 flex items-center gap-1.5 cursor-pointer"
                  >
                    <Mail className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Email Developer</span>
                  </button>
                </div>

                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white flex items-center gap-1.5 shadow-lg shadow-indigo-600/20 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Submit Request</span>
                </button>
              </div>
            </form>
          ) : (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-5 space-y-4">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="text-sm font-bold text-white">
                    Request Logged ({submitted.id}) — "{submitted.title}"
                  </div>
                  <p className="text-xs text-zinc-300">
                    Your request has been saved to the NvAULT queue. To notify Nimuthu immediately on GitHub or via email, click one of the direct dispatch options below:
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleOpenGitHubIssue}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-xs font-semibold text-white flex items-center gap-1.5 cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Publish to GitHub Issue Tracker</span>
                </button>
                <button
                  type="button"
                  onClick={handleSendEmail}
                  className="px-3.5 py-2 rounded-xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 text-xs font-medium text-zinc-200 flex items-center gap-1.5 cursor-pointer"
                >
                  <Mail className="w-3.5 h-3.5" />
                  <span>Send via Email</span>
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-3 py-2 rounded-xl text-xs text-zinc-400 hover:text-white cursor-pointer"
                >
                  Submit Another
                </button>
              </div>
            </div>
          )}

          {/* Recent Community / Session Requests */}
          {requests.length > 0 && (
            <div className="space-y-2 pt-3 border-t border-zinc-800/80">
              <div className="text-[11px] font-semibold uppercase tracking-wider text-zinc-400 flex items-center justify-between">
                <span>Your Recent Requests ({requests.length})</span>
                <span className="font-mono text-[10px] text-indigo-400">Queued</span>
              </div>
              <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
                {requests.map((req) => (
                  <div
                    key={req.id}
                    className="flex items-center justify-between gap-2 px-3 py-2 rounded-lg border border-zinc-800/80 bg-zinc-900/50 text-xs"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="font-mono text-[10px] text-indigo-400 shrink-0">
                        {req.id}
                      </span>
                      <span className="font-medium text-zinc-200 truncate">{req.title}</span>
                      <span className="text-[10px] text-zinc-500 hidden sm:inline">
                        • {req.category}
                      </span>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-mono uppercase shrink-0 ${
                        req.priority === 'urgent'
                          ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                          : req.priority === 'high'
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          : 'bg-zinc-800 text-zinc-400'
                      }`}
                    >
                      {req.priority}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
