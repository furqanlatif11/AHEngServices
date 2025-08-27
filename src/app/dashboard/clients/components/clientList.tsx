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

export default function ClientList({ clients }: Props) {
  return (
    <motion.div
      layout   // ✅ enables parent container reflow animation
      className="space-y-3 p-6"
    >
      <AnimatePresence>
        {clients.map((client) => (
          <motion.div
            key={client.id}
            layout   // ✅ animate position change for each card
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
          >
            <ClientCard client={client} />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
}
