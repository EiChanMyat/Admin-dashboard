import { useEffect, useMemo, useRef, useState } from "react";

type Member = {
  id: number;
  studentId: string;
  name: string;
  email: string;
  role: "admin" | "user";
};

const initialMembers: Member[] = [
  { id: 1, studentId: "U00123", name: "Alice Johnson",  email: "alice@example.com",  role: "admin" },
  { id: 2, studentId: "U00777", name: "Bob Smith",      email: "bob@example.com",    role: "user" },
  { id: 3, studentId: "U00456", name: "Charlie Lee",    email: "charlie@example.com",role: "user" },
  { id: 4, studentId: "U00999", name: "Dana Kim",       email: "dana@example.com",   role: "user" },
];

type BanDuration = "1" | "7" | "15" | "custom";

export default function AdminMemberManagement() {
  const [members, setMembers] = useState<Member[]>(initialMembers);
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const filtered = useMemo(() => {
    const q = query.toLowerCase().trim();
    return members.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.email.toLowerCase().includes(q) ||
        m.studentId.toLowerCase().includes(q) ||
        m.role.toLowerCase().includes(q)
    );
  }, [members, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = filtered.slice((page - 1) * pageSize, page * pageSize);

  // --- Actions ---
  const onDelete = (m: Member) => {
    if (confirm(`Delete ${m.name}?`)) {
      setMembers((prev) => prev.filter((x) => x.id !== m.id));
    }
  };

  // Mail modal
  const [mailTarget, setMailTarget] = useState<Member | null>(null);
  const [mailContent, setMailContent] = useState("");
  const [attachment, setAttachment] = useState<File | null>(null);

  const sendMail = () => {
    if (!mailContent.trim()) {
      alert("Message cannot be empty!");
      return;
    }
    alert(
      `Mail sent to ${mailTarget?.name} <${mailTarget?.email}>:\n\n${mailContent}${
        attachment ? `\n\nAttached: ${attachment.name}` : ""
      }`
    );
    setMailTarget(null);
    setMailContent("");
    setAttachment(null);
  };

  // Warn modal
  const [warnTarget, setWarnTarget] = useState<Member | null>(null);
  const [warnMessage, setWarnMessage] = useState("");

  const confirmWarn = () => {
    if (!warnMessage.trim()) {
      alert("Warning message cannot be empty!");
      return;
    }
    alert(`Warning sent to ${warnTarget?.name}:\n\n${warnMessage}`);
    setWarnTarget(null);
    setWarnMessage("");
  };

  // Ban modal
  const [banTarget, setBanTarget] = useState<Member | null>(null);
  const [banDuration, setBanDuration] = useState<BanDuration>("1");
  const [customDays, setCustomDays] = useState<string>("");
  const [banReason, setBanReason] = useState<string>("");

  const openBan = (m: Member) => {
    setBanTarget(m);
    setBanDuration("1");
    setCustomDays("");
    setBanReason("");
  };

  const confirmBan = () => {
    let days: number;
    if (banDuration === "custom") {
      const n = parseInt(customDays, 10);
      if (!Number.isFinite(n) || n <= 0) {
        alert("Please enter a valid number of days for a customized ban.");
        return;
      }
      days = n;
    } else {
      days = parseInt(banDuration, 10);
    }

    if (!banReason.trim()) {
      alert("Please provide a reason for the ban.");
      return;
    }

    alert(
      `Banned ${banTarget?.name}\nDuration: ${days} day(s)\nReason: ${banReason}`
    );
    setBanTarget(null);
    setBanDuration("1");
    setCustomDays("");
    setBanReason("");
  };

  /* ====== Row action menu (kebab) ====== */
  const [openMenuFor, setOpenMenuFor] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function onDocClick(e: MouseEvent) {
      if (!menuRef.current) return;
      if (!menuRef.current.contains(e.target as Node)) {
        setOpenMenuFor(null);
      }
    }
    function onEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenMenuFor(null);
    }
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onEsc);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onEsc);
    };
  }, []);

  return (
    <div className="p-6 space-y-6 text-black bg-white">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <h1 className="text-4xl font-bold">Member Management</h1>
      </div>

      {/* Search */}
      <input
        className="w-full rounded-md border border-black px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-black"
        placeholder="Search by student ID, name, email, or role…"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setPage(1);
        }}
      />

      {/* Table */}
      <div className="overflow-x-auto border border-black rounded-md">
        <table className="min-w-full text-sm">
          <thead className="bg-black text-white">
            <tr>
              <th className="px-6 py-3 text-left font-semibold">No</th>
              <th className="px-6 py-3 text-left font-semibold">Student ID</th>
              <th className="px-6 py-3 text-left font-semibold">Name</th>
              <th className="px-6 py-3 text-left font-semibold">Email</th>
              <th className="px-6 py-3 text-left font-semibold">Role</th>
              <th className="px-6 py-3 text-right font-semibold">Action</th>
            </tr>
          </thead>
          <tbody>
            {current.map((m, idx) => (
              <tr key={m.id} className="border-t border-black hover:bg-neutral-100">
                <td className="px-6 py-3">{(page - 1) * pageSize + idx + 1}</td>
                <td className="px-6 py-3">{m.studentId}</td>
                <td className="px-6 py-3">{m.name}</td>
                <td className="px-6 py-3">{m.email}</td>
                <td className="px-6 py-3 capitalize">{m.role}</td>

                {/* Compact Action menu */}
                <td className="px-6 py-3 text-right">
                  <div className="relative inline-block text-left" ref={openMenuFor === m.id ? menuRef : null}>
                    <button
                      aria-haspopup="menu"
                      aria-expanded={openMenuFor === m.id}
                      onClick={() => setOpenMenuFor((id) => (id === m.id ? null : m.id))}
                      className="inline-flex items-center justify-center rounded-md border border-black px-2.5 py-1.5 text-sm hover:bg-black hover:text-white"
                      title="Actions"
                    >
                      {/* simple kebab icon */}
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <circle cx="12" cy="5" r="2" />
                        <circle cx="12" cy="12" r="2" />
                        <circle cx="12" cy="19" r="2" />
                      </svg>
                    </button>

                    {openMenuFor === m.id && (
                      <div
                        role="menu"
                        className="absolute right-0 mt-2 w-44 origin-top-right rounded-md border border-black/20 bg-white shadow-lg focus:outline-none z-20"
                      >
                        <button
                          role="menuitem"
                          className="w-full text-left px-3 py-2 text-sm hover:bg-neutral-100"
                          onClick={() => {
                            setOpenMenuFor(null);
                            setMailTarget(m);
                          }}
                        >
                          Send Mail
                        </button>
                        <button
                          role="menuitem"
                          className="w-full text-left px-3 py-2 text-sm hover:bg-neutral-100"
                          onClick={() => {
                            setOpenMenuFor(null);
                            setWarnTarget(m);
                          }}
                        >
                          Warn
                        </button>
                        <button
                          role="menuitem"
                          className="w-full text-left px-3 py-2 text-sm hover:bg-neutral-100"
                          onClick={() => {
                            setOpenMenuFor(null);
                            openBan(m);
                          }}
                        >
                          Ban
                        </button>
                        <div className="my-1 h-px bg-neutral-200" />
                        <button
                          role="menuitem"
                          className="w-full text-left px-3 py-2 text-sm text-red-600 hover:bg-red-50"
                          onClick={() => {
                            setOpenMenuFor(null);
                            onDelete(m);
                          }}
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            ))}

            {current.length === 0 && (
              <tr>
                <td colSpan={6} className="px-6 py-10 text-center text-gray-500">
                  No members found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm">
          Showing {(page - 1) * pageSize + (current.length ? 1 : 0)}–
          {Math.min(page * pageSize, filtered.length)} of {filtered.length}
        </p>
        <div className="flex gap-2">
          <button
            className="rounded-md border border-black px-3 py-1 text-sm disabled:opacity-50"
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            Prev
          </button>
          <button
            className="rounded-md border border-black px-3 py-1 text-sm disabled:opacity-50"
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next
          </button>
        </div>
      </div>

      {/* ===================== Send Mail Modal ===================== */}
      {mailTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-md bg-white p-6">
            <h2 className="text-xl font-semibold mb-4">
              Send Mail to {mailTarget.name}
            </h2>

            <textarea
              className="w-full rounded-md border border-black px-3 py-2 text-sm h-28 focus:outline-none focus:ring-1 focus:ring-black"
              placeholder="Write your message..."
              value={mailContent}
              onChange={(e) => setMailContent(e.target.value)}
            />

            <div className="mt-3">
              <label className="text-sm font-medium">Attachment</label>
              <input
                type="file"
                className="mt-1 block w-full text-sm"
                onChange={(e) => setAttachment(e.target.files?.[0] || null)}
              />
              {attachment && (
                <p className="mt-1 text-xs text-gray-600">Selected: {attachment.name}</p>
              )}
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                className="rounded-md border border-black px-4 py-2 text-sm hover:bg-neutral-200"
                onClick={() => {
                  setMailTarget(null);
                  setMailContent("");
                  setAttachment(null);
                }}
              >
                Cancel
              </button>
              <button
                className="rounded-md bg-black px-4 py-2 text-sm text-white hover:bg-neutral-800"
                onClick={sendMail}
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== Warn Modal ===================== */}
      {warnTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-md bg-white p-6">
            <h2 className="text-xl font-semibold mb-4">
              Send Warning — {warnTarget.name}
            </h2>

            <textarea
              className="w-full rounded-md border border-black px-3 py-2 text-sm h-28 focus:outline-none focus:ring-1 focus:ring-black"
              placeholder="Type warning message..."
              value={warnMessage}
              onChange={(e) => setWarnMessage(e.target.value)}
            />

            <div className="mt-4 flex justify-end gap-2">
              <button
                className="rounded-md border border-black px-4 py-2 text-sm hover:bg-neutral-200"
                onClick={() => {
                  setWarnTarget(null);
                  setWarnMessage("");
                }}
              >
                Cancel
              </button>
              <button
                className="rounded-md bg-black px-4 py-2 text-sm text-white hover:bg-neutral-800"
                onClick={confirmWarn}
              >
                Warn
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ===================== Ban Modal ===================== */}
      {banTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="w-full max-w-md rounded-md bg-white p-6">
            <h2 className="text-xl font-semibold mb-4">
              Temporary Ban — {banTarget.name}
            </h2>

            {/* Duration */}
            <div className="grid gap-2">
              <span className="text-sm font-medium">Ban Duration</span>
              <div className="grid grid-cols-2 gap-2">
                <label className="flex items-center gap-2 border border-black rounded-md px-3 py-2">
                  <input
                    type="radio"
                    name="banDuration"
                    checked={banDuration === "1"}
                    onChange={() => setBanDuration("1")}
                  />
                  <span className="text-sm">1 day</span>
                </label>
                <label className="flex items-center gap-2 border border-black rounded-md px-3 py-2">
                  <input
                    type="radio"
                    name="banDuration"
                    checked={banDuration === "7"}
                    onChange={() => setBanDuration("7")}
                  />
                  <span className="text-sm">7 days</span>
                </label>
                <label className="flex items-center gap-2 border border-black rounded-md px-3 py-2">
                  <input
                    type="radio"
                    name="banDuration"
                    checked={banDuration === "15"}
                    onChange={() => setBanDuration("15")}
                  />
                  <span className="text-sm">15 days</span>
                </label>
                <label className="flex items-center gap-2 border border-black rounded-md px-3 py-2">
                  <input
                    type="radio"
                    name="banDuration"
                    checked={banDuration === "custom"}
                    onChange={() => setBanDuration("custom")}
                  />
                  <span className="text-sm">Customized</span>
                </label>
              </div>

              {/* Custom days */}
              <div className="mt-2">
                <input
                  type="number"
                  min={1}
                  disabled={banDuration !== "custom"}
                  value={banDuration === "custom" ? customDays : ""}
                  onChange={(e) => setCustomDays(e.target.value)}
                  placeholder="Enter number of days"
                  className="w-full rounded-md border border-black px-3 py-2 text-sm disabled:bg-neutral-100 disabled:text-neutral-400"
                />
              </div>
            </div>

            {/* Reason */}
            <div className="mt-4">
              <label className="text-sm font-medium">Reason</label>
              <textarea
                className="mt-1 w-full rounded-md border border-black px-3 py-2 text-sm h-24 focus:outline-none focus:ring-1 focus:ring-black"
                placeholder="Describe the reason for the ban…"
                value={banReason}
                onChange={(e) => setBanReason(e.target.value)}
              />
            </div>

            {/* Actions */}
            <div className="mt-4 flex justify-end gap-2">
              <button
                className="rounded-md border border-black px-4 py-2 text-sm hover:bg-neutral-200"
                onClick={() => {
                  setBanTarget(null);
                  setBanDuration("1");
                  setCustomDays("");
                  setBanReason("");
                }}
              >
                Cancel
              </button>
              <button
                className="rounded-md bg-black px-4 py-2 text-sm text-white hover:bg-neutral-800"
                onClick={confirmBan}
              >
                Ban
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
