"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  X,
  Check,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";

interface Service {
  id: string;
  slug: string;
  number: string;
  title: string;
  description: string;
  image: string;
  icon: string;
  badge?: string;
  isActive: boolean;
  sortOrder: number;
}

type ServiceForm = Omit<Service, "id">;

const ICONS = [
  "ClipboardList",
  "Ruler",
  "Factory",
  "HardHat",
  "Wrench",
  "Headphones",
  "Star",
  "Zap",
  "Shield",
];

const EMPTY: ServiceForm = {
  slug: "",
  number: "01",
  title: "",
  description: "",
  image: "",
  icon: "Wrench",
  badge: "",
  isActive: true,
  sortOrder: 0,
};

export default function ServicesAdminPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Service | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState<ServiceForm>(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/cms/services");
    setServices(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(s: Service) {
    setForm({
      slug: s.slug,
      number: s.number,
      title: s.title,
      description: s.description,
      image: s.image,
      icon: s.icon,
      badge: s.badge ?? "",
      isActive: s.isActive,
      sortOrder: s.sortOrder,
    });
    setEditing(s);
    setCreating(false);
  }

  function startCreate() {
    setForm(EMPTY);
    setEditing(null);
    setCreating(true);
  }

  async function handleSave() {
    setSaving(true);
    try {
      const method = editing ? "PATCH" : "POST";
      const body = editing ? { id: editing.id, ...form } : form;

      const res = await fetch("/api/cms/services", {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      if (!res.ok) {
        toast.error((await res.json()).error || "Save failed");
        return;
      }

      toast.success(editing ? "Service updated" : "Service created");
      setEditing(null);
      setCreating(false);
      await load();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this service?")) return;

    setDeleting(id);
    const res = await fetch("/api/cms/services", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
    });

    if (res.ok) {
      toast.success("Deleted");
      await load();
    } else {
      toast.error("Delete failed");
    }

    setDeleting(null);
  }

  async function toggleActive(s: Service) {
    await fetch("/api/cms/services", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: s.id, isActive: !s.isActive }),
    });

    await load();
  }

  const showForm = editing !== null || creating;

  return (
    <AdminShell
      title="Services"
      subtitle="Manage all service listings shown on the Services page"
    >
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-gray-400">{services.length} services</p>

        <button
          onClick={startCreate}
          className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-950 text-sm font-black tracking-widest uppercase hover:bg-gray-100 transition-colors"
        >
          <Plus size={16} /> Add Service
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* LIST */}
        <div className="space-y-2">
          {loading && (
            <p className="text-gray-500 py-8 text-center">Loading…</p>
          )}

          {!loading && services.length === 0 && (
            <div className="text-center py-12 text-gray-600 border border-dashed border-gray-800">
              No services yet.
            </div>
          )}

          {services.map((s) => (
            <div
              key={s.id}
              className={`flex items-start gap-4 p-4 bg-gray-900 border ${
                editing?.id === s.id ? "border-white" : "border-gray-800"
              } hover:border-gray-600 transition-colors`}
            >
              <div className="w-10 h-10 bg-gray-800 flex items-center justify-center shrink-0 text-gray-400 font-black text-sm">
                {s.number}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="text-sm font-bold text-white">{s.title}</p>

                  {s.badge && (
                    <span className="text-[10px] px-1.5 py-0.5 bg-blue-900 text-blue-300">
                      {s.badge}
                    </span>
                  )}

                  <span
                    className={`text-[10px] px-1.5 py-0.5 ${
                      s.isActive
                        ? "bg-green-900 text-green-300"
                        : "bg-gray-800 text-gray-500"
                    }`}
                  >
                    {s.isActive ? "Active" : "Hidden"}
                  </span>
                </div>

                <p className="text-xs text-gray-600 mt-1 truncate">
                  {s.description}
                </p>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => toggleActive(s)}
                  className="p-1.5 text-gray-500 hover:text-white"
                >
                  {s.isActive ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>

                <button
                  onClick={() => startEdit(s)}
                  className="p-1.5 text-gray-500 hover:text-white"
                >
                  <Pencil size={14} />
                </button>

                <button
                  onClick={() => handleDelete(s.id)}
                  disabled={deleting === s.id}
                  className="p-1.5 text-gray-500 hover:text-red-400"
                >
                  {deleting === s.id ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={14} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FORM */}
        {showForm && (
          <div className="bg-gray-900 border border-gray-700 p-6 space-y-5 sticky top-4 self-start max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white">
                {editing ? "Edit Service" : "New Service"}
              </h3>
              <button
                onClick={() => {
                  setEditing(null);
                  setCreating(false);
                }}
                className="text-gray-500 hover:text-white"
              >
                <X size={16} />
              </button>
            </div>

            {[
              { key: "number", label: "Number", placeholder: "01" },
              {
                key: "title",
                label: "Title",
                placeholder: "Free Site Consultation",
              },
              {
                key: "slug",
                label: "Slug",
                placeholder: "free-site-consultation",
              },
              {
                key: "badge",
                label: "Badge (optional)",
                placeholder: "No Cost",
              },
              { key: "image", label: "Image URL", placeholder: "https://..." },
            ].map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="text-xs text-gray-400 tracking-widest uppercase block mb-1.5">
                  {label}
                </label>

                <input
                  value={String((form as any)[key] ?? "")}
                  onChange={(e) =>
                    setForm((f) => ({
                      ...f,
                      [key]: e.target.value,
                    }))
                  }
                  placeholder={placeholder}
                  className={ic}
                />
              </div>
            ))}

            <div>
              <label className="text-xs text-gray-400 tracking-widest uppercase block mb-1.5">
                Description
              </label>

              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                rows={3}
                className={`${ic} resize-none`}
              />
            </div>

            <div>
              <label className="text-xs text-gray-400 tracking-widest uppercase block mb-1.5">
                Icon
              </label>

              <select
                value={form.icon}
                onChange={(e) =>
                  setForm((f) => ({ ...f, icon: e.target.value }))
                }
                className={ic}
              >
                {ICONS.map((i) => (
                  <option key={i}>{i}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="text-xs text-gray-400 tracking-widest uppercase block mb-1.5">
                Sort Order
              </label>

              <input
                type="number"
                value={form.sortOrder}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    sortOrder: parseInt(e.target.value) || 0,
                  }))
                }
                className={ic}
              />
            </div>

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                checked={form.isActive}
                onChange={(e) =>
                  setForm((f) => ({ ...f, isActive: e.target.checked }))
                }
                className="w-4 h-4 accent-white"
              />
              <label className="text-sm text-gray-300">
                Active (visible on site)
              </label>
            </div>

            <button
              onClick={handleSave}
              disabled={saving}
              className="w-full flex items-center justify-center gap-2 py-3 bg-white text-gray-950 text-sm font-black tracking-widest uppercase hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              {saving ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <Check size={16} />
              )}
              {saving
                ? "Saving…"
                : editing
                  ? "Update Service"
                  : "Create Service"}
            </button>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

const ic =
  "w-full bg-gray-800 border border-gray-700 text-white text-sm px-3 py-2.5 focus:outline-none focus:border-gray-400 transition-colors placeholder:text-gray-600";
