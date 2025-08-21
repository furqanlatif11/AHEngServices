"use client";

import { useState } from "react";
import ClientModal from "./clientModal";
import { Client } from "@/types/clients";
import toast from "react-hot-toast";

type ClientCardProps = {
  client: Client;
  onUpdate?: (updated: Client) => Promise<Client>;
  onDelete?: (id: string) => Promise<boolean>;
};

export default function ClientCard({ client, onUpdate, onDelete }: ClientCardProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const [mode, setMode] = useState<"view" | "edit" | "delete">("view");

  const openModal = (m: typeof mode) => {
    setMode(m);
    setModalOpen(true);
  };

  // Handlers for modal callbacks
  const handleUpdate = async (updatedClient: Client) => {
    try {
      if (onUpdate) {
        await onUpdate(updatedClient);
        toast.success("Client updated successfully");
      }
    } catch (err) {
      toast.error("Failed to update client");
      console.error(err);
    }
  };

  const handleDelete = async (id: string) => {
    try {
      if (onDelete) {
        const success = await onDelete(id);
        if (success) {
          toast.success("Client deleted successfully");
        } else {
          toast.error("Unable to delete client, it may have related records");
        }
      }
    } catch (err) {
      toast.error("Failed to delete client");
      console.error(err);
    }
  };

  return (
    <>
      <div className="bg-secondaryBlue shadow rounded-xl flex flex-col justify-between h-full">
        {/* Client Info */}
        <div className="space-y-1">
          <div className="bg-primaryBlue p-3 text-white rounded-t-lg">
            <h2 className="text-lg font-semibold">{client.clientName}</h2>
          </div>
          <div className="p-4 space-y-2">
            {client.contactPerson && <p className="text-sm text-gray-600">Contact Person: {client.contactPerson}</p>}
            {client.email && <p className="text-sm text-gray-600">Email: {client.email}</p>}
            {client.phone && <p className="text-sm text-gray-600">Phone: {client.phone}</p>}
            {client.city && <p className="text-sm text-gray-600">City: {client.city}</p>}
            {client.country && <p className="text-sm text-gray-600">Country: {client.country}</p>}
            {client.industry && <p className="text-sm text-gray-600">Industry: {client.industry}</p>}
          </div>

          {/* Actions */}
          <div className="mt-4 flex justify-end gap-2 p-4">
            <button
              onClick={() => openModal("view")}
              className="px-3 py-1 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              View Details
            </button>
            <button
              onClick={() => openModal("edit")}
              className="px-3 py-1 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
            >
              Edit Details
            </button>
            <button
              onClick={() => openModal("delete")}
              className="px-3 py-1 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition"
            >
              Delete
            </button>
          </div>
        </div>
      </div>

      <ClientModal
        open={modalOpen}
        mode={mode}
        client={client}
        setOpen={setModalOpen}
        onDeleteConfirm={handleDelete}
        onSubmit={handleUpdate}
      />
    </>
  );
}
