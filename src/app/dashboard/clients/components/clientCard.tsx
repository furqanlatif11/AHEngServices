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
} from "lucide-react";
import { motion } from "framer-motion";

type ClientCardProps = {
  client: Client;
  onUpdate?: (updated: Client) => Promise<Client>;
  onDelete?: (id: string) => Promise<boolean>;
};

export default function ClientCard({
  client,
  onUpdate,
  onDelete,
}: ClientCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState<"view" | "edit" | "delete">("view");

  const openModal = (m: typeof mode) => {
    setMode(m);
    setModalOpen(true);
  };

  // Helper: Get initials from client name
  const getInitials = (name?: string) => {
    if (!name) return null;
    const parts = name.split(" ");
    return parts.length > 1
      ? parts[0][0] + parts[1][0]
      : parts[0][0];
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileHover={{ scale: 1.02, boxShadow: "0 6px 20px rgba(0,0,0,0.08)" }}
        transition={{ duration: 0.25 }}
        className="flex items-center justify-between w-full bg-white border border-gray-200 shadow-sm rounded-2xl px-6 py-5 hover:shadow-md transition"
      >
        {/* Left: Avatar + Name */}
        <div className="flex items-center gap-4 min-w-[200px]">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center text-white font-semibold text-lg shadow-inner">
            {getInitials(client.clientName) || <User size={20} />}
          </div>
          <div>
            <h2 className="text-base font-semibold text-gray-900">
              {client.clientName}
            </h2>
            {client.industry && (
              <p className="text-sm text-gray-500">{client.industry}</p>
            )}
          </div>
        </div>

        {/* Middle: Key Info */}
        <motion.div
          layout
          className="hidden md:grid flex-1 grid-cols-3 gap-4 text-sm text-gray-600 px-6"
        >
          {client.email && (
            <p className="flex items-center gap-2 truncate">
              <Mail size={16} className="text-gray-400" />
              <span className="truncate">{client.email}</span>
            </p>
          )}
          {client.phone && (
            <p className="flex items-center gap-2 truncate">
              <Phone size={16} className="text-gray-400" />
              {client.phone}
            </p>
          )}
          {(client.city || client.country) && (
            <p className="flex items-center gap-2 truncate">
              <MapPin size={16} className="text-gray-400" />
              {client.city}
              {client.city && client.country ? ", " : ""}
              {client.country}
            </p>
          )}
        </motion.div>

        {/* Right: Actions */}
        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 rounded-full px-2 py-1">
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
