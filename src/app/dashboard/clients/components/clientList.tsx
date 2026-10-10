"use client";
import { Client } from "@/types/clients";
import ClientCard from "./clientCard";

type Props = {
  clients: Client[];
  onView?: (c: Client) => void;
  onEdit?: (c: Client) => void;
  onDelete?: (c: Client) => void;
};

export default function ClientList({ clients }: Props) {
  return (
    <div className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6 xl:grid-cols-3">
      {clients.map((client) => (
        <ClientCard key={client.id} client={client} />
      ))}
    </div>
  );
}
