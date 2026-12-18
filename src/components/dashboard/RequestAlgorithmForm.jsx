"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { Send, Clock, Globe, Lock, ExternalLink } from "lucide-react";
import { createAlgorithmRequest, updateRequestVisibility } from "@/app/actions";

export default function RequestAlgorithmForm({ requests = [], onChanged = () => {} }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);
    startTransition(async () => {
      const res = await createAlgorithmRequest(fd);
      if (res?.ok) {
        form.reset();
        setMessage("Request submitted. We’ll track it in your dashboard.");
        await onChanged?.();
      } else {
        setMessage("Please add a title and details.");
      }
    });
  };

  const toggleVisibility = (id, current) => {
    const next = current === "public" ? "private" : "public";
    startTransition(async () => {
      await updateRequestVisibility(id, next);
      await onChanged?.();
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
        <h2 className="text-lg font-bold text-gray-900 dark:text-white mb-1">Request a Custom Algorithm</h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">After delivery, you can choose whether it stays private or goes public (FYP).</p>
        <form onSubmit={onSubmit} className="space-y-3">
          <input name="title" placeholder="Algorithm name / goal" className="w-full px-4 py-2.5 rounded-xl text-sm bg-transparent border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200" />
          <textarea name="details" rows={4} placeholder="Describe the problem, input/output, constraints, and preferred language..." className="w-full px-4 py-2.5 rounded-xl text-sm bg-transparent border border-gray-200 dark:border-gray-700 text-gray-800 dark:text-gray-200 resize-none" />
          <div className="flex flex-wrap items-center gap-3">
            <select name="visibility" className="px-3 py-2 rounded-xl text-sm bg-transparent border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300">
              <option value="private">Private (only me)</option>
              <option value="public">Public (can appear in FYP)</option>
            </select>
            <button disabled={pending} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 disabled:opacity-50">
              <Send className="w-4 h-4" /> {pending ? "Submitting..." : "Submit Request"}
            </button>
            {message && <span className="text-xs text-gray-500 dark:text-gray-400">{message}</span>}
          </div>
        </form>
      </div>

      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-6">
        <h3 className="text-base font-bold text-gray-900 dark:text-white mb-4">Your Requests</h3>
        {requests.length === 0 ? <p className="text-sm text-gray-500 dark:text-gray-400">No requests yet.</p> : (
          <div className="space-y-3">
            {requests.map((r) => (
              <div key={r.id} className="p-4 rounded-xl border border-gray-200 dark:border-gray-800">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-gray-900 dark:text-white">{r.title}</p>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${r.status === "delivered" ? "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400" : "bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400"}`}>{r.status}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${r.visibility === "public" ? "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400" : "bg-gray-100 dark:bg-gray-800 text-gray-500"}`}>{r.visibility}</span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-kitahub-gold/10 text-kitahub-gold">madeFor: {r.madeFor}</span>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">{r.details}</p>
                    <p className="text-[11px] text-gray-400 mt-2 flex items-center gap-1"><Clock className="w-3 h-3" />{new Date(r.createdAt).toLocaleString()}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {r.deliveredSlug && <Link href={`/algorithms/generated/${r.deliveredSlug}`} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" title="View delivered"><ExternalLink className="w-4 h-4 text-gray-400" /></Link>}
                    <button onClick={() => toggleVisibility(r.id, r.visibility)} disabled={pending} className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800" title={r.visibility === "public" ? "Make private" : "Make public"}>
                      {r.visibility === "public" ? <Globe className="w-4 h-4 text-blue-500" /> : <Lock className="w-4 h-4 text-gray-400" />}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
