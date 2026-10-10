"use client";

import { useState } from "react";
import { Client } from "@/types/clients";
import ClientModal from "./clientModal";
import {
  Eye,
  Pencil,
  Trash2,
  Mail,
  Phone,
  MapPin,
  Building2,
} from "lucide-react";

export default function ClientCard({
  client,
  onUpdate,
  onDelete,
}: {
  client: Client;
  onUpdate?: (updated: Client) => Promise<Client>;
  onDelete?: (id: string) => Promise<boolean>;
}) {
  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState<"view" | "edit" | "delete">("view");

  const openModal = (m: typeof mode) => {
    setMode(m);
    setModalOpen(true);
  };

  const getInitials = (name?: string) => {
    if (!name) return "?";
    const parts = name.split(" ");
    return parts.length > 1 ? parts[0][0] + parts[1][0] : parts[0][0];
  };

  return (
    <>
      <article className="flex h-full flex-col rounded-xl border border-line bg-surface transition-shadow hover:shadow-md">
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-brand-soft text-sm font-semibold text-brand">
              {getInitials(client.clientName)}
            </div>
            <div className="min-w-0">
              <h2 className="truncate text-sm font-semibold leading-tight text-text">
                {client.clientName}
              </h2>
              {client.industry ? (
                <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-muted">
                  <Building2 size={13} aria-hidden="true" />
                  {client.industry}
                </p>
              ) : (
                <p className="mt-1 text-xs text-muted">No industry specified</p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex shrink-0 items-center gap-1">
            {[
              { icon: Eye, mode: "view", color: "text-muted hover:bg-canvas hover:text-text" },
              { icon: Pencil, mode: "edit", color: "text-brand hover:bg-brand-soft" },
              { icon: Trash2, mode: "delete", color: "text-rose-600 hover:bg-rose-50" },
            ].map(({ icon: Icon, mode: m, color }) => (
              <button
                key={m}
                onClick={() => openModal(m as typeof mode)}
                className={`rounded-lg p-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${color}`}
                title={m.charAt(0).toUpperCase() + m.slice(1)}
                aria-label={`${m} ${client.clientName}`}
              >
                <Icon size={16} aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>

        {/* Body: Info Grid */}
        <div className="grid flex-1 gap-3 px-5 py-4 text-sm text-text">
          {client.email ? (
            <p className="flex items-center gap-2 truncate">
              <Mail size={15} className="shrink-0 text-muted" aria-hidden="true" />
              <span className="truncate text-muted">{client.email}</span>
            </p>
          ) : (
            <p className="text-muted">No email provided</p>
          )}

          {client.phone ? (
            <p className="flex items-center gap-2 truncate">
              <Phone size={15} className="shrink-0 text-muted" aria-hidden="true" />
              <span className="truncate text-muted">{client.phone}</span>
            </p>
          ) : (
            <p className="text-muted">No phone number</p>
          )}

          {(client.city || client.country) ? (
            <p className="flex items-center gap-2 truncate">
              <MapPin size={15} className="shrink-0 text-muted" aria-hidden="true" />
              <span className="truncate text-muted">
                {client.city}
                {client.city && client.country ? ", " : ""}
                {client.country}
              </span>
            </p>
          ) : (
            <p className="text-muted">No location added</p>
          )}
        </div>

        {/* Footer: Optional Meta Info */}
        <div className="flex items-center justify-between gap-2 border-t border-line px-5 py-3 text-xs text-muted">
          <span className="truncate">
            Added on:{" "}
            {client.createdAt
              ? new Date(client.createdAt).toLocaleDateString()
              : "—"}
          </span>
          <span className="shrink-0 rounded-full bg-success-soft px-2.5 py-1 font-medium text-success">
            Active Client
          </span>
        </div>
      </article>

      {/* Modal */}
      <ClientModal
        open={modalOpen}
        mode={mode}
        client={client}
        setOpen={setModalOpen}
        onDeleteConfirm={onDelete}
        onSubmit={onUpdate}
      />
    </>
  );
}
