"use client";

import { useEffect, useState } from "react";
import AdminShell from "@/components/admin/AdminShell";
import { Save, Loader2, Globe, Phone, Share2, Search } from "lucide-react";
import toast from "react-hot-toast";

type Setting = { key: string; value: string; label: string; type: string; group: string };

const TABS = [
  { id: "general", label: "General",  icon: Globe },
  { id: "contact", label: "Contact",  icon: Phone },
  { id: "social",  label: "Social Links", icon: Share2 },
  { id: "seo",     label: "SEO",      icon: Search },
];

export default function SettingsPage() {
  const [settings, setSettings]   = useState<Setting[]>([]);
  const [values,   setValues]     = useState<Record<string, string>>({});
  const [tab,      setTab]        = useState("general");
  const [loading,  setLoading]    = useState(true);
  const [saving,   setSaving]     = useState(false);

  async function load() {
    setLoading(true);
    const res  = await fetch("/api/cms/settings");
    const data: Setting[] = await res.json();
    setSettings(data);
    const map: Record<string, string> = {};
    data.forEach(s => { map[s.key] = s.value; });
    setValues(map);
    setLoading(false);
  }

  useEffect(() => { load(); }, []);

  async function handleSave() {
    setSaving(true);
    const tabSettings = settings.filter(s => s.group === tab);
    const patch: Record<string, string> = {};
    tabSettings.forEach(s => { patch[s.key] = values[s.key] ?? ""; });

    const res = await fetch("/api/cms/settings", {
      method:  "PATCH",
      headers: { "Content-Type": "application/json" },
      body:    JSON.stringify(patch),
    });

    if (res.ok) toast.success("Settings saved");
    else toast.error("Save failed");
    setSaving(false);
  }

  const tabSettings = settings.filter(s => s.group === tab);

  return (
    <AdminShell title="Site Settings" subtitle="Manage global site configuration, branding and links">
      {/* Tabs */}
      <div className="flex gap-0 border-b border-gray-800 mb-8">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            className={`flex items-center gap-2 px-5 py-3 text-sm border-b-2 transition-colors ${
              tab === id ? "border-white text-white font-medium" : "border-transparent text-gray-500 hover:text-gray-300"
            }`}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-16 text-gray-500">
          <Loader2 size={20} className="animate-spin mr-3" /> Loading…
        </div>
      ) : (
        <div className="max-w-2xl space-y-6">
          {tabSettings.map(s => (
            <div key={s.key}>
              <label className="text-xs text-gray-400 tracking-widest uppercase block mb-2">{s.label}</label>

              {s.type === "text" && s.key.includes("description") ? (
                <textarea
                  value={values[s.key] ?? ""}
                  onChange={e => setValues(v => ({ ...v, [s.key]: e.target.value }))}
                  rows={3}
                  className={inputCls + " resize-none"}
                />
              ) : s.type === "url" || s.key.startsWith("social_") ? (
                <div className="relative">
                  <input
                    type="url"
                    value={values[s.key] ?? ""}
                    onChange={e => setValues(v => ({ ...v, [s.key]: e.target.value }))}
                    placeholder="https://"
                    className={inputCls}
                  />
                  {values[s.key] && (
                    <a href={values[s.key]} target="_blank" rel="noopener noreferrer"
                       className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 hover:text-white transition-colors">
                      Open ↗
                    </a>
                  )}
                </div>
              ) : s.type === "image" ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={values[s.key] ?? ""}
                    onChange={e => setValues(v => ({ ...v, [s.key]: e.target.value }))}
                    placeholder="/uploads/logo.png or https://..."
                    className={inputCls}
                  />
                  {values[s.key] && (
                    <div className="relative w-32 h-12 bg-gray-800 border border-gray-700 overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={values[s.key]} alt="Preview" className="w-full h-full object-contain" />
                    </div>
                  )}
                </div>
              ) : (
                <input
                  type="text"
                  value={values[s.key] ?? ""}
                  onChange={e => setValues(v => ({ ...v, [s.key]: e.target.value }))}
                  className={inputCls}
                />
              )}

              <p className="text-[10px] text-gray-600 mt-1 font-mono">{s.key}</p>
            </div>
          ))}

          <div className="pt-4 border-t border-gray-800">
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 bg-white text-gray-950 text-sm font-black tracking-widest uppercase hover:bg-gray-100 transition-colors disabled:opacity-50"
            >
              {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
              {saving ? "Saving…" : "Save Settings"}
            </button>
          </div>
        </div>
      )}
    </AdminShell>
  );
}

const inputCls = "w-full bg-gray-800 border border-gray-700 text-white text-sm px-3 py-2.5 focus:outline-none focus:border-gray-400 transition-colors placeholder:text-gray-600";
