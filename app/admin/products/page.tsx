"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import {
  Plus,
  Pencil,
  Trash2,
  Eye,
  EyeOff,
  GripVertical,
  AlertCircle,
  X,
  Check,
  Loader2,
} from "lucide-react";
import Image from "next/image";
import toast from "react-hot-toast";

interface Product {
  id: string;
  slug: string;
  name: string;
  category: string;
  description: string;
  image: string;
  specs: string[];
  features: string[];
  isActive: boolean;
  sortOrder: number;
  variants: {
    id: string;
    name: string;
    image: string;
    tags: string[];
    description: string;
  }[];
}

const CATEGORIES = [
  "Sliding Windows",
  "Casement Windows",
  "Fixed Windows",
  "Sliding Doors",
  "French Doors",
  "Folding Doors",
  "Accessories",
];

const EMPTY: Omit<Product, "id" | "variants"> = {
  slug: "",
  name: "",
  category: CATEGORIES[0],
  description: "",
  image: "",
  specs: [],
  features: [],
  isActive: true,
  sortOrder: 0,
};

export default function ProductsAdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Product | null>(null);
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const res = await fetch("/api/cms/products", {
      cache: "no-store",
    });
    setProducts(await res.json());
    setLoading(false);
  }

  useEffect(() => {
    load();
  }, []);

  function startEdit(p: Product) {
    setForm({
      slug: p.slug,
      name: p.name,
      category: p.category,
      description: p.description,
      image: p.image,
      specs: p.specs,
      features: p.features,
      isActive: p.isActive,
      sortOrder: p.sortOrder,
    });
    setEditing(p);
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
      const url = editing
        ? `/api/cms/products/${editing.id}`
        : "/api/cms/products";
      const method = editing ? "PATCH" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const d = await res.json();
        toast.error(d.error || "Save failed");
        return;
      }
      toast.success(editing ? "Product updated" : "Product created");
      setEditing(null);
      setCreating(false);
      await load();
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this product? This cannot be undone.")) return;
    setDeleting(id);
    const res = await fetch(`/api/cms/products/${id}`, { method: "DELETE" });
    if (res.ok) {
      toast.success("Deleted");
      await load();
    } else toast.error("Delete failed");
    setDeleting(null);
  }

  async function toggleActive(p: Product) {
    await fetch(`/api/cms/products/${p.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ isActive: !p.isActive }),
    });
    await load();
  }

  const showForm = editing !== null || creating;

  return (
    <AdminShell title="Products" subtitle="Manage all UPVC product listings">
      <div className="flex items-center justify-between mb-6">
        <p className="text-sm text-gray-400">{products.length} products</p>
        <button
          onClick={startCreate}
          className="flex items-center gap-2 px-4 py-2.5 bg-white text-gray-950 text-sm font-black tracking-widest uppercase hover:bg-gray-100 transition-colors"
        >
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ── Product list ── */}
        <div className="space-y-2">
          {loading && (
            <div className="text-center py-12 text-gray-500">Loading…</div>
          )}
          {!loading && products.length === 0 && (
            <div className="text-center py-12 text-gray-600 border border-dashed border-gray-800">
              No products yet.
            </div>
          )}
          {products.map((p) => (
            <div
              key={p.id}
              className={`flex items-start gap-4 p-4 bg-gray-900 border ${editing?.id === p.id ? "border-white" : "border-gray-800"} hover:border-gray-600 transition-colors`}
            >
              <div className="relative w-16 h-16 shrink-0 bg-gray-800">
                {p.image && (
                  <Image
                    src={p.image}
                    alt={p.name}
                    fill
                    className="object-cover"
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start gap-2">
                  <p className="text-sm font-bold text-white truncate">
                    {p.name}
                  </p>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 shrink-0 ${p.isActive ? "bg-green-900 text-green-300" : "bg-gray-800 text-gray-500"}`}
                  >
                    {p.isActive ? "Active" : "Hidden"}
                  </span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{p.category}</p>
                <p className="text-xs text-gray-600 mt-1 truncate">
                  {p.description}
                </p>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  onClick={() => toggleActive(p)}
                  className="p-1.5 text-gray-500 hover:text-white transition-colors"
                  title={p.isActive ? "Hide" : "Show"}
                >
                  {p.isActive ? <Eye size={14} /> : <EyeOff size={14} />}
                </button>
                <button
                  onClick={() => startEdit(p)}
                  className="p-1.5 text-gray-500 hover:text-white transition-colors"
                >
                  <Pencil size={14} />
                </button>
                <button
                  onClick={() => handleDelete(p.id)}
                  disabled={deleting === p.id}
                  className="p-1.5 text-gray-500 hover:text-red-400 transition-colors"
                >
                  {deleting === p.id ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <Trash2 size={14} />
                  )}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* ── Edit / Create form ── */}
        {showForm && (
          <div className="bg-gray-900 border border-gray-700 p-6 space-y-5 sticky top-4 self-start max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-black text-white tracking-wide">
                {editing ? "Edit Product" : "New Product"}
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

            {/* Name */}
            <Field label="Product Name" required>
              <input
                value={form.name}
                onChange={(e) =>
                  setForm((f) => ({ ...f, name: e.target.value }))
                }
                placeholder="e.g. Sliding Window — Classic"
                className={inputCls}
              />
            </Field>

            {/* Slug */}
            <Field label="Slug (URL)" required>
              <input
                value={form.slug}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    slug: e.target.value.toLowerCase().replace(/\s+/g, "-"),
                  }))
                }
                placeholder="sliding-window-classic"
                className={inputCls}
              />
            </Field>

            {/* Category */}
            <Field label="Category">
              <select
                value={form.category}
                onChange={(e) =>
                  setForm((f) => ({ ...f, category: e.target.value }))
                }
                className={inputCls}
              >
                {CATEGORIES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
            </Field>

            {/* Image URL */}
            <Field label="Image URL">
              <input
                value={form.image}
                onChange={(e) =>
                  setForm((f) => ({ ...f, image: e.target.value }))
                }
                placeholder="https://..."
                className={inputCls}
              />
            </Field>

            {/* Description */}
            <Field label="Description">
              <textarea
                value={form.description}
                onChange={(e) =>
                  setForm((f) => ({ ...f, description: e.target.value }))
                }
                rows={3}
                className={`${inputCls} resize-none`}
              />
            </Field>

            {/* Specs */}
            <ArrayField
              label="Specifications"
              items={form.specs}
              onChange={(v) => setForm((f) => ({ ...f, specs: v }))}
              placeholder="e.g. 2-track / 3-track"
            />

            {/* Features */}
            <ArrayField
              label="Key Features"
              items={form.features}
              onChange={(v) => setForm((f) => ({ ...f, features: v }))}
              placeholder="e.g. Stainless steel rollers"
            />

            {/* Active */}
            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="active"
                checked={form.isActive}
                onChange={(e) =>
                  setForm((f) => ({ ...f, isActive: e.target.checked }))
                }
                className="w-4 h-4 accent-white"
              />
              <label htmlFor="active" className="text-sm text-gray-300">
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
                  ? "Update Product"
                  : "Create Product"}
            </button>
          </div>
        )}
      </div>
    </AdminShell>
  );
}

const inputCls =
  "w-full bg-gray-800 border border-gray-700 text-white text-sm px-3 py-2.5 focus:outline-none focus:border-gray-400 transition-colors placeholder:text-gray-600";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-xs text-gray-400 tracking-widest uppercase block mb-1.5">
        {label}
        {required && <span className="text-red-400 ml-1">*</span>}
      </label>
      {children}
    </div>
  );
}

function ArrayField({
  label,
  items,
  onChange,
  placeholder,
}: {
  label: string;
  items: string[];
  onChange: (v: string[]) => void;
  placeholder: string;
}) {
  function update(i: number, val: string) {
    const a = [...items];
    a[i] = val;
    onChange(a);
  }
  function add() {
    onChange([...items, ""]);
  }
  function remove(i: number) {
    onChange(items.filter((_, j) => j !== i));
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <label className="text-xs text-gray-400 tracking-widest uppercase">
          {label}
        </label>
        <button
          type="button"
          onClick={add}
          className="text-xs text-gray-400 hover:text-white transition-colors"
        >
          + Add
        </button>
      </div>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={item}
              onChange={(e) => update(i, e.target.value)}
              placeholder={placeholder}
              className={`${inputCls} flex-1`}
            />
            <button
              type="button"
              onClick={() => remove(i)}
              className="px-2 text-gray-600 hover:text-red-400 transition-colors"
            >
              <X size={14} />
            </button>
          </div>
        ))}
        {items.length === 0 && (
          <button
            type="button"
            onClick={add}
            className="w-full py-2.5 border border-dashed border-gray-700 text-xs text-gray-600 hover:text-gray-400 hover:border-gray-600 transition-colors"
          >
            + Add {label}
          </button>
        )}
      </div>
    </div>
  );
}
