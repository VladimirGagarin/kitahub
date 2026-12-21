"use client";

import { useEffect, useState, useTransition } from "react";
import { CheckCircle2, Clock, MessageSquareText, Send, Sparkles } from "lucide-react";
import { createCustomizationRequest, getMyCustomizationRequests } from "@/app/actions";

const STATUS_STYLES = {
  pending: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
  received: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
  reviewed: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
  solved: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
};

export default function CustomizationRequestForm({ algorithm, user, onRequireSignIn = () => {} }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");
  const [items, setItems] = useState([]);

  useEffect(() => {
    if (!user || !algorithm?.slug) return;

    let active = true;
    getMyCustomizationRequests().then((res) => {
      if (active && res?.ok) {
        setItems(res.requests.filter((r) => r.algorithmSlug === algorithm.slug));
      }
    });

    return () => {
      active = false;
    };
  }, [user, algorithm?.slug]);

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    startTransition(async () => {
      const res = await createCustomizationRequest(formData);
      if (res?.ok) {
        form.reset();
        setMessage("Request sent to the review inbox. Track its status below.");
        setItems((prev) => [res.request, ...prev.filter((r) => r.requestId !== res.request.requestId)]);
      } else {
        setMessage("Please add a description of what you need.");
      }
    });
  };

  return (
    <div className="rounded-2xl border border-kitahub-gold/30 bg-gradient-to-br from-kitahub-gold/10 via-white to-kitahub-navy/5 dark:from-kitahub-gold/10 dark:via-gray-900 dark:to-purple-950/20 p-6 sm:p-8">
      <div className="flex items-start gap-4">
        <div className="w-11 h-11 rounded-xl bg-kitahub-gold/20 flex items-center justify-center shrink-0">
          <MessageSquareText className="w-5 h-5 text-kitahub-navy dark:text-kitahub-gold" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Customize This Algorithm
          </h2>
          <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mt-2">
            Can’t test it with your own data yet? Describe how you want <strong>{algorithm.name}</strong> to work, suggest an affordable budget, and our team will review it.
          </p>
        </div>
      </div>

      {!user ? (
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={onRequireSignIn}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 hover:opacity-90"
          >
            <MessageSquareText className="w-4 h-4" />
            Sign in to request customization
          </button>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Signed-in users get a request ID and status updates.
          </span>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="mt-6 space-y-3">
          <input type="hidden" name="algorithmSlug" value={algorithm.slug} />
          <textarea
            name="message"
            rows={4}
            required
            minLength={10}
            placeholder="Describe your data, the result you expect, constraints, and preferred language..."
            className="w-full px-4 py-2.5 rounded-xl text-sm bg-white/70 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 resize-none"
          />
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">$</span>
              <input
                name="budget"
                type="number"
                min="1"
                step="1"
                placeholder="Budget (optional)"
                className="w-44 pl-7 pr-3 py-2.5 rounded-xl text-sm bg-white/70 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200"
              />
            </div>
            <button
              type="submit"
              disabled={pending}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              {pending ? "Sending..." : "Send Request"}
            </button>
            {message && <span className="text-xs text-gray-500 dark:text-gray-400">{message}</span>}
          </div>
          <p className="text-[11px] text-gray-400 dark:text-gray-500">
            Status flow: pending → received → reviewed → solved
          </p>
        </form>
      )}

      {user && items.length > 0 && (
        <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-5">
          <h3 className="text-sm font-bold text-gray-900 dark:text-white mb-3">Your Requests For This Algorithm</h3>
          <div className="space-y-3">
            {items.map((item) => (
              <div key={item.requestId} className="p-4 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-mono text-gray-400 dark:text-gray-500">{item.requestId}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${STATUS_STYLES[item.status] || STATUS_STYLES.pending}`}>
                    {item.status}
                  </span>
                  {item.budget != null && (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-kitahub-gold/10 text-kitahub-gold">
                      budget: ${item.budget}
                    </span>
                  )}
                  <span className="text-[11px] text-gray-400 dark:text-gray-500 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(item.createdAt).toLocaleString()}
                  </span>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 mt-2 whitespace-pre-line">{item.message}</p>
                {item.adminNote && (
                  <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">Admin note: {item.adminNote}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {user && items.length === 0 && (
        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-kitahub-gold" />
          No customization requests for this algorithm yet.
        </p>
      )}

      {user && items.some((item) => item.status === "solved") && (
        <p className="mt-3 text-xs text-green-600 dark:text-green-400 flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5" />
          A solved request means we’ve prepared the custom version.
        </p>
      )}
    </div>
  );
}
