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
  User,
  Building2,
} from "lucide-react";
import { motion } from "framer-motion";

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
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.01, y: -2 }}
        transition={{ duration: 0.25 }}
        className="w-full bg-white border border-gray-200 rounded-2xl shadow-sm hover:shadow-md transition-all"
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-semibold text-lg shadow-sm">
              {getInitials(client.clientName)}
            </div>
            <div>
              <h2 className="text-base font-semibold text-gray-900 leading-tight">
                {client.clientName}
              </h2>
              {client.industry ? (
                <p className="text-sm text-gray-500 flex items-center gap-1">
                  <Building2 size={14} />
                  {client.industry}
                </p>
              ) : (
                <p className="text-sm text-gray-400">No industry specified</p>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            {[
              { icon: Eye, mode: "view", color: "text-gray-600" },
              { icon: Pencil, mode: "edit", color: "text-blue-600" },
              { icon: Trash2, mode: "delete", color: "text-red-600" },
            ].map(({ icon: Icon, mode: m, color }) => (
              <motion.button
                key={m}
                whileHover={{ scale: 1.15 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => openModal(m as typeof mode)}
                className={`p-2 rounded-full hover:bg-gray-100 ${color} transition`}
                title={m.charAt(0).toUpperCase() + m.slice(1)}
              >
                <Icon size={18} />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Body: Info Grid */}
        <div className="px-6 py-4 grid sm:grid-cols-3 gap-4 text-sm text-gray-700">
          {client.email ? (
            <p className="flex items-center gap-2 truncate">
              <Mail size={16} className="text-gray-400" />
              <span className="truncate">{client.email}</span>
            </p>
          ) : (
            <p className="text-gray-400 italic">No email provided</p>
          )}

          {client.phone ? (
            <p className="flex items-center gap-2 truncate">
              <Phone size={16} className="text-gray-400" />
              {client.phone}
            </p>
          ) : (
            <p className="text-gray-400 italic">No phone number</p>
          )}

          {(client.city || client.country) ? (
            <p className="flex items-center gap-2 truncate">
              <MapPin size={16} className="text-gray-400" />
              {client.city}
              {client.city && client.country ? ", " : ""}
              {client.country}
            </p>
          ) : (
            <p className="text-gray-400 italic">No location added</p>
          )}
        </div>

        {/* Footer: Optional Meta Info */}
        <div className="px-6 py-3 border-t border-gray-100 text-xs text-gray-500 flex justify-between items-center">
          <span>
            Added on:{" "}
            {client.createdAt
              ? new Date(client.createdAt).toLocaleDateString()
              : "—"}
          </span>
          <span className="bg-blue-50 text-blue-600 px-2 py-1 rounded-full font-medium">
            Active Client
          </span>
        </div>
      </motion.div>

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
