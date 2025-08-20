"use client";
import { Client } from "@/types/clients";
import { motion, AnimatePresence } from "framer-motion";
import ClientCard from "./clientCard";

type Props = {
  clients: Client[];
  onView?: (c: Client) => void;
  onEdit?: (c: Client) => void;
  onDelete?: (c: Client) => void;
};

export default function ClientList({ clients, onView, onEdit, onDelete }: Props) {
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
      <AnimatePresence>
        {clients.map((c) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <ClientCard client={c} />
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
