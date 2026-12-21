"use client";

import { useMemo, useState, useTransition } from "react";
import { CheckCircle2, Clock, Inbox, Mail, RefreshCw, Sparkles, User } from "lucide-react";
import { updateCustomizationRequestStatus } from "@/app/actions";

const STATUSES = ["pending", "received", "reviewed", "solved"];

const STATUS_STYLES = {
  pending: "bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300",
  received: "bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300",
  reviewed: "bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300",
  solved: "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300",
};

export default function AdminRequestInbox({ requests = [] }) {
  const [items, setItems] = useState(requests);
  const [filter, setFilter] = useState("all");
  const [draftStatus, setDraftStatus] = useState({});
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  const counts = useMemo(() => {
    return STATUSES.reduce(
      (acc, status) => {
        acc[status] = items.filter((item) => item.status === status).length;
        return acc;
      },
      { all: items.length }
    );
  }, [items]);

  const visible = filter === "all" ? items : items.filter((item) => item.status === filter);

  const saveStatus = (requestId) => {
    const status = draftStatus[requestId];
    if (!status || status === items.find((item) => item.requestId === requestId)?.status) return;

    startTransition(async () => {
      const res = await updateCustomizationRequestStatus(requestId, status);
      if (res?.ok) {
        setItems((prev) => prev.map((item) => (item.requestId === requestId ? { ...item, ...res.request } : item)));
        setMessage(`${requestId} updated to ${status}.`);
      } else {
        setMessage("Could not update this request.");
      }
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <Inbox className="w-6 h-6 text-kitahub-navy dark:text-kitahub-gold" />
            Customization Request Inbox
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Review requests sent from algorithm pages and move them through the support flow.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
          <RefreshCw className="w-3.5 h-3.5" />
          {items.length} total
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {["all", ...STATUSES].map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setFilter(status)}
            className={`px-3 py-1.5 rounded-full text-xs font-bold capitalize border transition-colors ${
              filter === status
                ? "bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 border-transparent"
                : "bg-white dark:bg-gray-900 border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300"
            }`}
          >
            {status} ({counts[status] || 0})
          </button>
        ))}
      </div>

      {message && (
        <p className="text-xs text-gray-500 dark:text-gray-400">{message}</p>
      )}

      {visible.length === 0 ? (
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-10 text-center">
          <Inbox className="w-10 h-10 mx-auto mb-3 text-gray-300 dark:text-gray-600" />
          <p className="text-sm text-gray-500 dark:text-gray-400">No requests in this view.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {visible.map((item) => {
            const current = draftStatus[item.requestId] || item.status;
            return (
              <article
                key={item.requestId}
                className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-200 dark:border-gray-800 p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-gray-400 dark:text-gray-500">{item.requestId}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${STATUS_STYLES[item.status] || STATUS_STYLES.pending}`}>
                        {item.status}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-kitahub-gold/10 text-kitahub-gold">
                        {item.source}
                      </span>
                    </div>
                    <h2 className="text-lg font-bold text-gray-900 dark:text-white mt-2">
                      {item.algorithmName}
                    </h2>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1 text-xs text-gray-500 dark:text-gray-400">
                      <span className="flex items-center gap-1">
                        <User className="w-3.5 h-3.5" />
                        {item.user?.name || "Unknown user"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Mail className="w-3.5 h-3.5" />
                        {item.user?.email || "No email"}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(item.createdAt).toLocaleString()}
                      </span>
                      {item.budget != null && (
                        <span className="flex items-center gap-1 text-kitahub-gold">
                          <Sparkles className="w-3.5 h-3.5" />
                          ${item.budget} suggested
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <select
                      value={current}
                      onChange={(e) => setDraftStatus((prev) => ({ ...prev, [item.requestId]: e.target.value }))}
                      className="px-3 py-2 rounded-xl text-xs font-semibold bg-transparent border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300"
                    >
                      {STATUSES.map((status) => (
                        <option key={status} value={status} className="capitalize">
                          {status}
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      disabled={pending || current === item.status}
                      onClick={() => saveStatus(item.requestId)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-kitahub-navy dark:bg-kitahub-gold text-white dark:text-gray-900 disabled:opacity-40"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Update
                    </button>
                  </div>
                </div>

                <p className="mt-4 text-sm text-gray-700 dark:text-gray-300 whitespace-pre-line border-t border-gray-100 dark:border-gray-800 pt-4">
                  {item.message}
                </p>

                {item.adminNote && (
                  <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                    Admin note: {item.adminNote}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
