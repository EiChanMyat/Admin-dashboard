import { useEffect, useMemo, useRef, useState } from "react";

/* =========================
   Types & Defaults
========================= */

type AdminProfile = {
  userId: string;
  name: string;
  bio: string;
  profileUrl: string; // avatar
  coverUrl: string;   // cover photo
  address: string;
  batch: string;
  year: string;
  phone: string;
  birthDate: string | null; // yyyy-mm-dd
  isPrivate: boolean;

  createdAt: string;
  updatedAt: string;
};

const DEFAULT_PROFILE: AdminProfile = {
  userId: "ADM-001",
  name: "John Doe",
  bio: "System administrator responsible for users, posts, and platform security.",
  profileUrl: "https://i.pravatar.cc/160?img=12",
  coverUrl: "",
  address: "123 Admin Street, Yangon, Myanmar",
  batch: "Batch 12",
  year: "2025",
  phone: "+959123456789",
  birthDate: "2000-03-21",
  isPrivate: false,

  createdAt: new Date("2025-01-15T10:30:00Z").toISOString(),
  updatedAt: new Date("2025-08-27T16:45:00Z").toISOString(),
};

/* =========================
   Component
========================= */

export default function AdminProfile() {
  const [profile, setProfile] = useState<AdminProfile>(DEFAULT_PROFILE);

  // modal + form state
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState<AdminProfile>(DEFAULT_PROFILE);
  const [errors, setErrors] = useState<{ name?: string; userId?: string }>({});

  // drag state
  const [dragOverAvatar, setDragOverAvatar] = useState(false);
  const [dragOverCover, setDragOverCover] = useState(false);

  // file refs
  const avatarRef = useRef<HTMLInputElement | null>(null);
  const coverRef = useRef<HTMLInputElement | null>(null);

  // Mount: load from localStorage if present
  useEffect(() => {
    const raw = localStorage.getItem("adminProfile");
    if (raw) {
      try {
        const parsed = JSON.parse(raw) as AdminProfile;
        setProfile(parsed);
      } catch {}
    }
  }, []);

  // Format helper
  const fmt = (iso: string) =>
    new Date(iso).toLocaleString(undefined, {
      year: "numeric",
      month: "short",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
    });

  // Meta tiles
  const meta = useMemo(
    () => [
      { k: "User ID", v: profile.userId },
      { k: "Address", v: profile.address || "—" },
      { k: "Phone", v: profile.phone || "—" },
      { k: "Batch • Year", v: `${profile.batch || "—"} • ${profile.year || "—"}` },
      { k: "Birth Date", v: profile.birthDate ? new Date(profile.birthDate).toLocaleDateString() : "—" },
      { k: "Visibility", v: profile.isPrivate ? "Private" : "Public" },
      { k: "Created", v: fmt(profile.createdAt) },
      { k: "Last Updated", v: fmt(profile.updatedAt) },
    ],
    [profile]
  );

  /* =========================
     Edit Modal Helpers
  ========================= */

  const openModal = () => {
    setForm(profile);
    setErrors({});
    setOpen(true);
  };

  const validate = () => {
    const e: typeof errors = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.userId.trim()) e.userId = "User ID is required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  // Handle avatar/cover files -> preview via object URL
  const handleAvatarFiles = (files?: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setForm((p) => ({ ...p, profileUrl: url }));
  };

  const handleCoverFiles = (files?: FileList | null) => {
    const f = files?.[0];
    if (!f) return;
    const url = URL.createObjectURL(f);
    setForm((p) => ({ ...p, coverUrl: url }));
  };

  const onPickAvatar: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    handleAvatarFiles(e.target.files);
  };
  const onPickCover: React.ChangeEventHandler<HTMLInputElement> = (e) => {
    handleCoverFiles(e.target.files);
  };

  const save = () => {
    if (!validate()) return;
    const now = new Date().toISOString();
    const payload: AdminProfile = {
      ...form,
      createdAt: profile.createdAt || now,
      updatedAt: now,
    };
    localStorage.setItem("adminProfile", JSON.stringify(payload));
    setProfile(payload);
    setOpen(false);
  };

  const copyId = async () => {
    try {
      await navigator.clipboard.writeText(profile.userId);
    } catch {}
  };

  /* =========================
     UI
  ========================= */

  return (
    <div className="p-0 sm:p-6 text-black bg-white">
      {/* Title */}
      <div>
        <h1 className="text-4xl font-bold">Profile</h1>
      </div>

      {/* Cover Banner */}
      <div className="relative h-40 w-full overflow-hidden rounded-none sm:rounded-3xl bg-black">
        {profile.coverUrl ? (
          <img
            src={profile.coverUrl}
            alt="Cover"
            className="h-full w-full object-cover opacity-90"
          />
        ) : (
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-sm text-white/60">No Cover Image</div>
          </div>
        )}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(circle_at_20%_20%,white,transparent_40%)]" />
      </div>

      {/* Card */}
      <section className="-mt-10 mx-auto w-full max-w-4xl">
        <div className="rounded-3xl border border-black/20 bg-white shadow-none">
          <div className="px-6 pb-6 pt-10 sm:px-8">
            {/* Header row */}
            <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
              {/* Avatar */}
              <div className="relative -mt-8 sm:-mt-10">
                <img
                  src={profile.profileUrl}
                  alt={profile.name}
                  className="h-28 w-28 rounded-2xl object-cover ring-4 ring-white border border-black/20 bg-neutral-200"
                />
                <span className="absolute -bottom-1 -right-1 inline-flex h-6 w-6 items-center justify-center rounded-full bg-black text-white text-xs">
                  ✓
                </span>
              </div>

              {/* Name + Bio */}
              <div className="flex-1">
                <h1 className="text-2xl font-semibold leading-tight">{profile.name}</h1>
                <p className="mt-1 max-w-2xl text-sm text-neutral-600">{profile.bio}</p>
                <div className="mt-2 inline-flex items-center gap-2 rounded-full border border-black/15 px-2 py-0.5 text-xs">
                  <span
                    className={`inline-block h-2 w-2 rounded-full ${
                      profile.isPrivate ? "bg-neutral-500" : "bg-black"
                    }`}
                  />
                  {profile.isPrivate ? "Private" : "Public"}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-2">
                <button
                  onClick={openModal}
                  className="rounded-md bg-black px-4 py-2 text-sm font-medium text-white hover:bg-neutral-800"
                >
                  Edit Profile
                </button>
              </div>
            </div>
          </div>

          <div className="border-t border-black/10" />

          {/* Meta tiles */}
          <div className="grid gap-4 p-6 sm:grid-cols-2 lg:grid-cols-3">
            {meta.map((m) => (
              <div
                key={m.k}
                className="group flex items-start justify-between rounded-xl border border-black/15 bg-neutral-50 px-4 py-3 hover:bg-neutral-100"
              >
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-neutral-500">{m.k}</div>
                  <div className="mt-1 font-medium text-neutral-900">{m.v}</div>
                </div>

                {m.k === "User ID" && (
                  <button
                    onClick={copyId}
                    className="mt-1 rounded-md border border-black px-2 py-1 text-xs text-black hover:bg-neutral-200"
                    title="Copy"
                  >
                    Copy
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDIT MODAL (scrollable body + sticky footer) */}
      {open && (
        <div
          className="fixed inset-0 z-50 grid place-items-center bg-black/70 p-4"
          role="dialog"
          aria-modal="true"
          onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        >
          <div className="w-full max-w-4xl rounded-2xl bg-white border border-black flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-black/15 px-6 py-4">
              <div>
                <h3 className="text-lg font-semibold">Edit Profile</h3>
                <p className="text-xs text-neutral-600">Update your information, avatar, and cover.</p>
              </div>
              <button
                className="rounded-full p-2 text-neutral-700 hover:bg-neutral-200"
                onClick={() => setOpen(false)}
                aria-label="Close"
              >
                ✕
              </button>
            </div>

            {/* Body → scrollable */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              <div className="grid gap-6 lg:grid-cols-5">
                {/* LEFT: Images */}
                <div className="lg:col-span-2 grid gap-6">
                  {/* Cover uploader */}
                  <div>
                    <div className="text-sm font-medium">Cover Photo</div>
                    <p className="mb-3 text-xs text-neutral-600">PNG/JPG up to ~3MB</p>

                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverCover(true);
                      }}
                      onDragLeave={() => setDragOverCover(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverCover(false);
                        handleCoverFiles(e.dataTransfer.files);
                      }}
                      className={`mb-3 grid place-items-center rounded-xl border-2 border-dashed p-4 transition ${
                        dragOverCover ? "border-black bg-neutral-100" : "border-neutral-400"
                      }`}
                    >
                      <div className="relative h-28 w-full overflow-hidden rounded-lg bg-neutral-200">
                        {form.coverUrl ? (
                          <img src={form.coverUrl} alt="cover preview" className="h-full w-full object-cover" />
                        ) : (
                          <div className="absolute inset-0 grid place-items-center text-xs text-neutral-600">
                            No cover image
                          </div>
                        )}
                      </div>
                      <p className="mt-3 text-center text-xs text-neutral-600">
                        Drag & drop or{" "}
                        <button
                          className="underline"
                          onClick={() => coverRef.current?.click()}
                          type="button"
                        >
                          choose a file
                        </button>
                      </p>
                      <input ref={coverRef} type="file" accept="image/*" onChange={onPickCover} className="hidden" />
                    </div>

                    <button
                      className="text-xs text-neutral-700 underline hover:text-black"
                      onClick={() => {
                        setForm((p) => ({ ...p, coverUrl: "" }));
                        if (coverRef.current) coverRef.current.value = "";
                      }}
                    >
                      Remove cover
                    </button>
                  </div>

                  {/* Avatar uploader */}
                  <div>
                    <div className="mt-4 text-sm font-medium">Profile Photo</div>
                    <p className="mb-3 text-xs text-neutral-600">PNG/JPG up to ~2MB</p>

                    <div
                      onDragOver={(e) => {
                        e.preventDefault();
                        setDragOverAvatar(true);
                      }}
                      onDragLeave={() => setDragOverAvatar(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragOverAvatar(false);
                        handleAvatarFiles(e.dataTransfer.files);
                      }}
                      className={`mb-3 grid place-items-center rounded-xl border-2 border-dashed p-4 transition ${
                        dragOverAvatar ? "border-black bg-neutral-100" : "border-neutral-400"
                      }`}
                    >
                      <img
                        src={form.profileUrl || "https://placehold.co/200x140?text=Preview"}
                        alt="avatar preview"
                        className="h-28 w-28 rounded-lg object-cover ring-4 ring-neutral-100 border border-black/15"
                      />
                      <p className="mt-3 text-center text-xs text-neutral-600">
                        Drag & drop or{" "}
                        <button className="underline" onClick={() => avatarRef.current?.click()} type="button">
                          choose a file
                        </button>
                      </p>
                      <input ref={avatarRef} type="file" accept="image/*" onChange={onPickAvatar} className="hidden" />
                    </div>

                    <button
                      className="text-xs text-neutral-700 underline hover:text-black"
                      onClick={() => {
                        setForm((p) => ({ ...p, profileUrl: "" }));
                        if (avatarRef.current) avatarRef.current.value = "";
                      }}
                    >
                      Remove photo
                    </button>
                  </div>
                </div>

                {/* RIGHT: Fields */}
                <div className="lg:col-span-3 grid gap-4">
                  <label className="grid gap-1">
                    <span className="text-sm">User ID</span>
                    <input
                      className={`rounded-md border px-3 py-2 text-sm ${
                        errors.userId ? "border-black" : "border-neutral-400"
                      } bg-neutral-50`}
                      value={form.userId}
                      onChange={(e) => setForm({ ...form, userId: e.target.value })}
                    />
                    {errors.userId && <span className="text-xs text-black">{errors.userId}</span>}
                  </label>

                  <label className="grid gap-1">
                    <span className="text-sm">Name</span>
                    <input
                      className={`rounded-md border px-3 py-2 text-sm ${
                        errors.name ? "border-black" : "border-neutral-400"
                      }`}
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      placeholder="Admin name…"
                    />
                    {errors.name && <span className="text-xs text-black">{errors.name}</span>}
                  </label>

                  <label className="grid gap-1">
                    <span className="text-sm">Bio</span>
                    <textarea
                      className="min-h-[110px] rounded-md border border-neutral-400 px-3 py-2 text-sm"
                      value={form.bio}
                      onChange={(e) => setForm({ ...form, bio: e.target.value })}
                      placeholder="A short description about you…"
                    />
                  </label>

                  <div className="grid md:grid-cols-2 gap-4">
                    <label className="grid gap-1">
                      <span className="text-sm">Batch</span>
                      <input
                        className="rounded-md border border-neutral-400 px-3 py-2 text-sm"
                        value={form.batch}
                        onChange={(e) => setForm({ ...form, batch: e.target.value })}
                        placeholder="Batch 12"
                      />
                    </label>

                    <label className="grid gap-1">
                      <span className="text-sm">Year</span>
                      <input
                        className="rounded-md border border-neutral-400 px-3 py-2 text-sm"
                        value={form.year}
                        onChange={(e) => setForm({ ...form, year: e.target.value })}
                        placeholder="2025"
                      />
                    </label>
                  </div>

                  <label className="grid gap-1">
                    <span className="text-sm">Phone</span>
                    <input
                      className="rounded-md border border-neutral-400 px-3 py-2 text-sm"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+959..."
                    />
                  </label>

                  <label className="grid gap-1">
                    <span className="text-sm">Address</span>
                    <input
                      className="rounded-md border border-neutral-400 px-3 py-2 text-sm"
                      value={form.address}
                      onChange={(e) => setForm({ ...form, address: e.target.value })}
                      placeholder="Street, City, Country"
                    />
                  </label>

                  <div className="grid md:grid-cols-2 gap-4">
                    <label className="grid gap-1">
                      <span className="text-sm">Birth Date</span>
                      <input
                        type="date"
                        className="rounded-md border border-neutral-400 px-3 py-2 text-sm"
                        value={form.birthDate ?? ""}
                        onChange={(e) => setForm({ ...form, birthDate: e.target.value || null })}
                      />
                    </label>

                    <label className="grid gap-1">
                      <span className="text-sm">Visibility</span>
                      <div className="flex items-center gap-3 rounded-md border border-neutral-400 px-3 py-2">
                        <input
                          id="isPrivate"
                          type="checkbox"
                          checked={form.isPrivate}
                          onChange={(e) => setForm({ ...form, isPrivate: e.target.checked })}
                        />
                        <label htmlFor="isPrivate" className="text-sm cursor-pointer">
                          {form.isPrivate ? "Private (only you)" : "Public (visible to others)"}
                        </label>
                      </div>
                    </label>
                  </div>

                  {/* Read-only timestamps while editing */}
                  <div className="grid grid-cols-2 gap-4 text-xs text-neutral-700">
                    <div>
                      <span className="font-medium">Created:</span> {fmt(form.createdAt)}
                    </div>
                    <div>
                      <span className="font-medium">Last Updated:</span> {fmt(profile.updatedAt)}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer → always visible */}
            <div className="flex items-center justify-end gap-2 border-t border-black/10 px-6 py-4">
              <button
                className="rounded-md border border-black px-4 py-2 text-sm hover:bg-neutral-200"
                onClick={() => setOpen(false)}
              >
                Cancel
              </button>
              <button
                className="rounded-md bg-black px-4 py-2 text-sm text-white hover:bg-neutral-800"
                onClick={save}
              >
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
