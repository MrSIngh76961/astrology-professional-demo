import React, { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Calendar,
  Edit3,
  Eye,
  FileText,
  MapPin,
  Plus,
  Search,
  Trash2,
  UserPlus,
} from 'lucide-react';
import { useWorkspace } from '../../context/WorkspaceContext';
import { StatusBadge } from '../../components/ui/StatusBadge';
import { Modal } from '../../components/ui/Modal';
import { AstroChart } from '../../components/charts/AstroChart';
import type { AyanamsaType, ChartStyle, Client, Gender } from '../../types/astrology';

const CITY_PRESETS: Record<string, { lat: string; lon: string; tz: string }> = {
  'New Delhi, India': { lat: '28.6139', lon: '77.2090', tz: 'Asia/Kolkata (UTC+05:30)' },
  'Mumbai, India': { lat: '19.0760', lon: '72.8777', tz: 'Asia/Kolkata (UTC+05:30)' },
  'Jaipur, India': { lat: '26.9124', lon: '75.7873', tz: 'Asia/Kolkata (UTC+05:30)' },
  'Chennai, India': { lat: '13.0827', lon: '80.2707', tz: 'Asia/Kolkata (UTC+05:30)' },
  'Bengaluru, India': { lat: '12.9716', lon: '77.5946', tz: 'Asia/Kolkata (UTC+05:30)' },
  'London, UK': { lat: '51.5072', lon: '-0.1276', tz: 'Europe/London (UTC+00:00)' },
  'New York, USA': { lat: '40.7128', lon: '-74.0060', tz: 'America/New_York (UTC-05:00)' },
};

export function AllClientsPage() {
  const navigate = useNavigate();
  const { clients, updateClient, deleteClient, setSelectedClientId } = useWorkspace();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [genderFilter, setGenderFilter] = useState<string>('All');
  const [sortBy, setSortBy] = useState<'fullName' | 'dob' | 'createdAt'>('createdAt');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [page, setPage] = useState(1);
  const pageSize = 5;

  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [deletingClient, setDeletingClient] = useState<Client | null>(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return clients
      .filter((c) => {
        const matchesQ =
          !q ||
          c.fullName.toLowerCase().includes(q) ||
          c.birthplace.toLowerCase().includes(q) ||
          c.email.toLowerCase().includes(q);
        const matchesStatus = statusFilter === 'All' || c.status === statusFilter;
        const matchesGender = genderFilter === 'All' || c.gender === genderFilter;
        return matchesQ && matchesStatus && matchesGender;
      })
      .sort((a, b) => {
        const valA = a[sortBy] ?? '';
        const valB = b[sortBy] ?? '';
        return sortDir === 'asc'
          ? valA.localeCompare(valB)
          : valB.localeCompare(valA);
      });
  }, [clients, search, statusFilter, genderFilter, sortBy, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const currentPage = Math.min(page, totalPages);
  const paginated = filtered.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  const toggleSort = (col: 'fullName' | 'dob' | 'createdAt') => {
    if (sortBy === col) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(col);
      setSortDir('asc');
    }
  };

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            CLIENT MANAGEMENT · DIRECTORY
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">All Clients</h1>
          <p className="text-xs text-[#91a0b8] mt-1">
            Search, filter, sort, and manage client profiles persisted in your browser.
          </p>
        </div>
        <button
          onClick={() => navigate('/clients/new')}
          className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2.5 text-xs font-bold text-[#171923] self-start sm:self-auto"
        >
          <UserPlus className="w-3.5 h-3.5" />
          Add New Client
        </button>
      </div>

      {/* Filters Bar */}
      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-4 flex flex-wrap items-center gap-3">
        <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 flex-1 min-w-[200px]">
          <Search className="w-3.5 h-3.5 text-[#7c8ca6]" />
          <input
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
            placeholder="Search by name, birthplace, or email…"
            className="w-full bg-transparent text-xs text-[#edf2fb] placeholder:text-[#6f809b] outline-none"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-xs text-[#edf2fb] outline-none"
        >
          <option value="All">All Statuses</option>
          <option value="Active">Active</option>
          <option value="Reviewed">Reviewed</option>
          <option value="Draft">Draft</option>
        </select>

        <select
          value={genderFilter}
          onChange={(e) => {
            setGenderFilter(e.target.value);
            setPage(1);
          }}
          className="rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-xs text-[#edf2fb] outline-none"
        >
          <option value="All">All Genders</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* Table */}
      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="text-[10px] text-[#71819a] border-b border-white/10 bg-[#0e1726]">
                <th
                  onClick={() => toggleSort('fullName')}
                  className="px-5 py-3.5 cursor-pointer hover:text-[#f0d39b]"
                >
                  CLIENT NAME {sortBy === 'fullName' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
                <th
                  onClick={() => toggleSort('dob')}
                  className="px-5 py-3.5 cursor-pointer hover:text-[#f0d39b]"
                >
                  BIRTH DATE & TIME {sortBy === 'dob' ? (sortDir === 'asc' ? '↑' : '↓') : ''}
                </th>
                <th className="px-5 py-3.5">BIRTHPLACE</th>
                <th className="px-5 py-3.5">STATUS</th>
                <th className="px-5 py-3.5 text-right">ACTIONS</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-5 py-10 text-center text-xs text-[#91a0b8]">
                    No clients match your search or filter criteria.
                  </td>
                </tr>
              ) : (
                paginated.map((c) => (
                  <tr key={c.id} className="border-t border-white/[0.06] hover:bg-[#1a2639]/50">
                    <td className="px-5 py-3.5">
                      <div className="font-semibold text-[#edf2fb]">{c.fullName}</div>
                      <div className="text-[10px] text-[#91a0b8]">{c.email || c.mobile}</div>
                    </td>
                    <td className="px-5 py-3.5 text-[#c7d1e0]">
                      {c.dob} · {c.tob}
                    </td>
                    <td className="px-5 py-3.5 text-[#91a0b8]">{c.birthplace}</td>
                    <td className="px-5 py-3.5">
                      <StatusBadge status={c.status} />
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-end gap-1.5">
                        <button
                          onClick={() => {
                            setSelectedClientId(c.id);
                            navigate(`/clients/${c.id}`);
                          }}
                          className="rounded-lg border border-white/10 bg-[#172338] p-1.5 text-[#c7d1e0] hover:text-[#f0d39b] hover:border-[#d8ad68]/40"
                          title="View Profile"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setEditingClient(c)}
                          className="rounded-lg border border-white/10 bg-[#172338] p-1.5 text-[#c7d1e0] hover:text-[#f0d39b] hover:border-[#d8ad68]/40"
                          title="Edit Client"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => setDeletingClient(c)}
                          className="rounded-lg border border-white/10 bg-[#172338] p-1.5 text-[#c7d1e0] hover:text-rose-300 hover:border-rose-400/40"
                          title="Delete Client"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="flex items-center justify-between px-5 py-3 border-t border-white/10 text-[11px] text-[#91a0b8]">
          <span>
            Showing {paginated.length} of {filtered.length} client(s)
          </span>
          <div className="flex items-center gap-1.5">
            <button
              disabled={currentPage <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              className="rounded-lg border border-white/10 px-2.5 py-1 disabled:opacity-40 hover:border-[#d8ad68]/40"
            >
              Prev
            </button>
            <span className="px-2 text-[#edf2fb]">
              Page {currentPage} / {totalPages}
            </span>
            <button
              disabled={currentPage >= totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              className="rounded-lg border border-white/10 px-2.5 py-1 disabled:opacity-40 hover:border-[#d8ad68]/40"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* Edit Modal */}
      <Modal
        open={Boolean(editingClient)}
        onClose={() => setEditingClient(null)}
        title="Edit Client Profile"
        subtitle={editingClient?.fullName}
        footer={
          <>
            <button
              onClick={() => setEditingClient(null)}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs text-[#c7d1e0]"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (!editingClient) return;
                updateClient(editingClient.id, editingClient);
                setEditingClient(null);
              }}
              className="rounded-xl bg-[#d8ad68] px-4 py-2 text-xs font-bold text-[#171521]"
            >
              Save Changes
            </button>
          </>
        }
      >
        {editingClient && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <label className="space-y-1">
              <span className="text-[#91a0b8]">Full Name</span>
              <input
                value={editingClient.fullName}
                onChange={(e) => setEditingClient({ ...editingClient, fullName: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#91a0b8]">Email</span>
              <input
                value={editingClient.email}
                onChange={(e) => setEditingClient({ ...editingClient, email: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#91a0b8]">Date of Birth</span>
              <input
                type="date"
                value={editingClient.dob}
                onChange={(e) => setEditingClient({ ...editingClient, dob: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#91a0b8]">Time of Birth</span>
              <input
                type="time"
                value={editingClient.tob}
                onChange={(e) => setEditingClient({ ...editingClient, tob: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
              />
            </label>
            <label className="space-y-1 sm:col-span-2">
              <span className="text-[#91a0b8]">Birthplace</span>
              <input
                value={editingClient.birthplace}
                onChange={(e) => setEditingClient({ ...editingClient, birthplace: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
              />
            </label>
            <label className="space-y-1">
              <span className="text-[#91a0b8]">Status</span>
              <select
                value={editingClient.status}
                onChange={(e) =>
                  setEditingClient({
                    ...editingClient,
                    status: e.target.value as Client['status'],
                  })
                }
                className="w-full rounded-lg border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb] outline-none"
              >
                <option value="Active">Active</option>
                <option value="Reviewed">Reviewed</option>
                <option value="Draft">Draft</option>
              </select>
            </label>
            <label className="space-y-1 sm:col-span-2">
              <span className="text-[#91a0b8]">Notes</span>
              <textarea
                rows={3}
                value={editingClient.notes}
                onChange={(e) => setEditingClient({ ...editingClient, notes: e.target.value })}
                className="w-full rounded-lg border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
              />
            </label>
          </div>
        )}
      </Modal>

      {/* Delete Confirmation Modal */}
      <Modal
        open={Boolean(deletingClient)}
        onClose={() => setDeletingClient(null)}
        title="Confirm Client Deletion"
        maxWidth="max-w-md"
        footer={
          <>
            <button
              onClick={() => setDeletingClient(null)}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs text-[#c7d1e0]"
            >
              Cancel
            </button>
            <button
              onClick={() => {
                if (!deletingClient) return;
                deleteClient(deletingClient.id);
                setDeletingClient(null);
              }}
              className="rounded-xl bg-rose-500 px-4 py-2 text-xs font-bold text-white hover:bg-rose-400"
            >
              Delete Client
            </button>
          </>
        }
      >
        <p className="text-xs text-[#c7d1e0] leading-relaxed">
          Are you sure you want to remove <strong className="text-white">{deletingClient?.fullName}</strong> from your local demonstration workspace? This action cannot be undone.
        </p>
      </Modal>
    </div>
  );
}

export function AddNewClientPage() {
  const navigate = useNavigate();
  const { addClient, settings } = useWorkspace();

  const [form, setForm] = useState({
    fullName: '',
    email: '',
    mobile: '',
    dob: '',
    tob: '',
    birthplace: '',
    latitude: '',
    longitude: '',
    timezone: 'Asia/Kolkata (UTC+05:30)',
    gender: 'Male' as Gender,
    notes: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const applyPreset = (city: string) => {
    const preset = CITY_PRESETS[city];
    if (!preset) return;
    setForm((f) => ({
      ...f,
      birthplace: city,
      latitude: preset.lat,
      longitude: preset.lon,
      timezone: preset.tz,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.fullName.trim()) nextErrors.fullName = 'Full name is required';
    if (!form.dob) nextErrors.dob = 'Date of birth is required';
    if (!form.tob) nextErrors.tob = 'Time of birth is required';
    if (!form.birthplace.trim()) nextErrors.birthplace = 'Birthplace is required';
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Enter a valid email address';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const created = addClient({
      ...form,
      status: 'Active',
      ascendantSign: 'Libra',
      moonSign: 'Aquarius',
      ayanamsa: settings.defaultAyanamsa,
    });
    navigate(`/clients/${created.id}`);
  };

  return (
    <div className="space-y-5 animate-fade-up max-w-4xl">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          CLIENT MANAGEMENT · NEW PROFILE
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">Add New Client</h1>
        <p className="text-xs text-[#91a0b8] mt-1">
          Create a verified birth and consultation profile stored in localStorage.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-6 space-y-5"
      >
        <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-white/10">
          <span className="text-[11px] text-[#91a0b8]">Quick city presets:</span>
          {Object.keys(CITY_PRESETS).map((city) => (
            <button
              type="button"
              key={city}
              onClick={() => applyPreset(city)}
              className="rounded-lg border border-white/10 bg-[#0d1626] px-2.5 py-1 text-[10px] text-[#c7d1e0] hover:border-[#d8ad68]/50 hover:text-[#f0d39b]"
            >
              {city}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <label className="space-y-1.5">
            <span className="text-[#91a0b8]">Full Name *</span>
            <input
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder="e.g. Aarav Kulkarni"
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
            {errors.fullName && <span className="text-[10px] text-rose-400">{errors.fullName}</span>}
          </label>

          <label className="space-y-1.5">
            <span className="text-[#91a0b8]">Email</span>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="client@example.com"
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
            {errors.email && <span className="text-[10px] text-rose-400">{errors.email}</span>}
          </label>

          <label className="space-y-1.5">
            <span className="text-[#91a0b8]">Mobile Number</span>
            <input
              value={form.mobile}
              onChange={(e) => setForm({ ...form, mobile: e.target.value })}
              placeholder="+91 98XXX XXXXX"
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-[#91a0b8]">Gender</span>
            <select
              value={form.gender}
              onChange={(e) => setForm({ ...form, gender: e.target.value as Gender })}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            >
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </label>

          <label className="space-y-1.5">
            <span className="text-[#91a0b8]">Date of Birth *</span>
            <input
              type="date"
              value={form.dob}
              onChange={(e) => setForm({ ...form, dob: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
            {errors.dob && <span className="text-[10px] text-rose-400">{errors.dob}</span>}
          </label>

          <label className="space-y-1.5">
            <span className="text-[#91a0b8]">Time of Birth *</span>
            <input
              type="time"
              value={form.tob}
              onChange={(e) => setForm({ ...form, tob: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
            {errors.tob && <span className="text-[10px] text-rose-400">{errors.tob}</span>}
          </label>

          <label className="space-y-1.5">
            <span className="text-[#91a0b8]">Birthplace *</span>
            <input
              value={form.birthplace}
              onChange={(e) => setForm({ ...form, birthplace: e.target.value })}
              placeholder="City, Country"
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
            {errors.birthplace && (
              <span className="text-[10px] text-rose-400">{errors.birthplace}</span>
            )}
          </label>

          <label className="space-y-1.5">
            <span className="text-[#91a0b8]">Timezone</span>
            <input
              value={form.timezone}
              onChange={(e) => setForm({ ...form, timezone: e.target.value })}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-[#91a0b8]">Latitude</span>
            <input
              value={form.latitude}
              onChange={(e) => setForm({ ...form, latitude: e.target.value })}
              placeholder="e.g. 28.6139"
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
          </label>

          <label className="space-y-1.5">
            <span className="text-[#91a0b8]">Longitude</span>
            <input
              value={form.longitude}
              onChange={(e) => setForm({ ...form, longitude: e.target.value })}
              placeholder="e.g. 77.2090"
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
          </label>

          <label className="space-y-1.5 sm:col-span-2">
            <span className="text-[#91a0b8]">Consultation Notes</span>
            <textarea
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
              placeholder="Key questions, focus areas, or prior observations…"
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
          </label>
        </div>

        <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
          <button
            type="button"
            onClick={() => navigate('/clients')}
            className="rounded-xl border border-white/15 px-4 py-2.5 text-xs text-[#c7d1e0]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-5 py-2.5 text-xs font-bold text-[#171923]"
          >
            Save Client Profile
          </button>
        </div>
      </form>
    </div>
  );
}

export function ClientProfilePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const {
    clients,
    selectedClient,
    setSelectedClientId,
    horoscopes,
    consultations,
    analyses,
    reports,
    settings,
  } = useWorkspace();

  const client = clients.find((c) => c.id === id) ?? selectedClient ?? clients[0];

  if (!client) {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#121d30] p-8 text-center">
        <p className="text-sm text-[#91a0b8]">No client records found.</p>
        <button
          onClick={() => navigate('/clients/new')}
          className="mt-4 rounded-xl bg-[#d8ad68] px-4 py-2 text-xs font-bold text-[#171521]"
        >
          Add First Client
        </button>
      </div>
    );
  }

  const clientHoroscopes = horoscopes.filter((h) => h.clientId === client.id);
  const clientConsultations = consultations.filter((c) => c.clientId === client.id);
  const jaiminiHistory = analyses.filter(
    (a) => a.clientId === client.id && a.category === 'Jaimini'
  );
  const predictiveHistory = analyses.filter(
    (a) => a.clientId === client.id && a.category === 'Predictive'
  );
  const clientReports = reports.filter((r) => r.clientId === client.id);

  return (
    <div className="space-y-6 animate-fade-up">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            CLIENT MANAGEMENT · PROFILE DOSSIER
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">{client.fullName}</h1>
          <p className="text-xs text-[#91a0b8] mt-1">
            {client.birthplace} · DOB {client.dob} at {client.tob}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={client.id}
            onChange={(e) => {
              setSelectedClientId(e.target.value);
              navigate(`/clients/${e.target.value}`);
            }}
            className="rounded-xl border border-white/15 bg-[#111b2b] px-3 py-2 text-xs text-[#edf2fb] outline-none"
          >
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}
              </option>
            ))}
          </select>
          <button
            onClick={() => navigate('/jaimini/chara-karaka')}
            className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-3.5 py-2 text-xs font-bold text-[#171923]"
          >
            Open in Jaimini
          </button>
        </div>
      </div>

      {/* Personal & Birth Info + Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-7 space-y-5">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <h3 className="text-xs font-bold text-[#f0d39b] uppercase tracking-wider mb-3">
              Personal & Birth Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="rounded-xl bg-[#0d1626] p-3">
                <div className="text-[10px] text-[#91a0b8]">Email & Mobile</div>
                <div className="font-semibold text-[#edf2fb] mt-0.5">{client.email || '—'}</div>
                <div className="text-[#aab7cb] mt-0.5">{client.mobile || '—'}</div>
              </div>
              <div className="rounded-xl bg-[#0d1626] p-3">
                <div className="text-[10px] text-[#91a0b8]">Birth Date & Time</div>
                <div className="font-semibold text-[#edf2fb] mt-0.5">
                  {client.dob} · {client.tob}
                </div>
                <div className="text-[#aab7cb] mt-0.5">{client.gender}</div>
              </div>
              <div className="rounded-xl bg-[#0d1626] p-3">
                <div className="text-[10px] text-[#91a0b8]">Coordinates & Timezone</div>
                <div className="font-semibold text-[#edf2fb] mt-0.5">
                  {client.latitude || '—'}, {client.longitude || '—'}
                </div>
                <div className="text-[#aab7cb] mt-0.5">{client.timezone}</div>
              </div>
              <div className="rounded-xl bg-[#0d1626] p-3">
                <div className="text-[10px] text-[#91a0b8]">Chart Summary (Demo)</div>
                <div className="font-semibold text-[#f0d39b] mt-0.5">
                  Asc: {client.ascendantSign ?? 'Libra'} · Moon: {client.moonSign ?? 'Aquarius'}
                </div>
                <div className="text-[#aab7cb] mt-0.5">{client.ayanamsa ?? settings.defaultAyanamsa}</div>
              </div>
            </div>
            {client.notes && (
              <div className="mt-3 rounded-xl border border-white/[0.07] bg-[#0d1626] p-3 text-xs text-[#c7d1e0]">
                <span className="text-[10px] text-[#91a0b8] block mb-1">Astrologer Notes</span>
                {client.notes}
              </div>
            )}
          </div>

          {/* Saved Horoscopes & Consultations */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
              <h4 className="text-xs font-bold text-[#edf2fb] mb-3">
                Saved Horoscopes ({clientHoroscopes.length})
              </h4>
              {clientHoroscopes.length === 0 ? (
                <p className="text-xs text-[#91a0b8]">No saved horoscopes yet.</p>
              ) : (
                <div className="space-y-2">
                  {clientHoroscopes.map((h) => (
                    <div key={h.id} className="rounded-xl bg-[#0d1626] p-3 text-xs">
                      <div className="font-semibold text-[#edf2fb]">{h.title}</div>
                      <div className="text-[10px] text-[#91a0b8] mt-0.5">
                        {h.ayanamsa} · {h.createdAt}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
              <h4 className="text-xs font-bold text-[#edf2fb] mb-3">
                Consultation History ({clientConsultations.length})
              </h4>
              {clientConsultations.length === 0 ? (
                <p className="text-xs text-[#91a0b8]">No consultations recorded.</p>
              ) : (
                <div className="space-y-2">
                  {clientConsultations.map((con) => (
                    <div key={con.id} className="rounded-xl bg-[#0d1626] p-3 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#edf2fb]">{con.topic}</span>
                        <StatusBadge status={con.status} />
                      </div>
                      <div className="text-[10px] text-[#91a0b8] mt-1">{con.date}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: Chart Preview + Analyses + Reports */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <AstroChart
              title={`${client.fullName} — Natal Preview`}
              styleType={settings.defaultChartStyle}
              ascendantSign={client.ascendantSign ?? 'Libra'}
            />
          </div>

          <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-3">
            <h4 className="text-xs font-bold text-[#edf2fb]">
              Analysis & Report History
            </h4>
            <div className="text-xs text-[#91a0b8]">
              Jaimini analyses: <strong className="text-[#f0d39b]">{jaiminiHistory.length}</strong> ·
              Predictive analyses: <strong className="text-[#f0d39b]">{predictiveHistory.length}</strong> ·
              Reports: <strong className="text-[#f0d39b]">{clientReports.length}</strong>
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => navigate('/reports/complete')}
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#d8ad68]/30 bg-[#d8ad68]/10 px-3 py-1.5 text-[11px] font-semibold text-[#f0d39b]"
              >
                <FileText className="w-3.5 h-3.5" />
                Generate Complete Report
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function BirthDetailsPage() {
  const navigate = useNavigate();
  const { clients, selectedClient, addHoroscope, settings } = useWorkspace();

  const [clientId, setClientId] = useState(selectedClient?.id ?? clients[0]?.id ?? '');
  const chosen = clients.find((c) => c.id === clientId);

  const [title, setTitle] = useState('');
  const [dob, setDob] = useState(chosen?.dob ?? '1992-08-14');
  const [tob, setTob] = useState(chosen?.tob ?? '10:35');
  const [birthplace, setBirthplace] = useState(chosen?.birthplace ?? 'New Delhi, India');
  const [ayanamsa, setAyanamsa] = useState<AyanamsaType>(settings.defaultAyanamsa);
  const [chartStyle, setChartStyle] = useState<ChartStyle>(settings.defaultChartStyle);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const clientName = chosen?.fullName ?? 'New Horoscope';
    addHoroscope({
      clientId: chosen?.id ?? 'custom',
      clientName,
      title: title.trim() || `${clientName} — Natal Horoscope`,
      dob,
      tob,
      birthplace,
      ayanamsa,
      chartStyle,
      ascendant: chosen?.ascendantSign ?? 'Libra',
      moonSign: chosen?.moonSign ?? 'Aquarius',
      status: 'Saved',
    });
    navigate('/clients/horoscopes');
  };

  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          CLIENT MANAGEMENT · HOROSCOPE BUILDER
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">Birth Details & Horoscope</h1>
        <p className="text-xs text-[#91a0b8] mt-1">
          Configure birth coordinates, ayanamsa, and chart format to save a horoscope record.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form
          onSubmit={handleSave}
          className="lg:col-span-7 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-6 space-y-4 text-xs"
        >
          <label className="block space-y-1.5">
            <span className="text-[#91a0b8]">Select Client</span>
            <select
              value={clientId}
              onChange={(e) => {
                const next = clients.find((c) => c.id === e.target.value);
                setClientId(e.target.value);
                if (next) {
                  setDob(next.dob);
                  setTob(next.tob);
                  setBirthplace(next.birthplace);
                }
              }}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.fullName} ({c.birthplace})
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-1.5">
            <span className="text-[#91a0b8]">Horoscope Title</span>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={`${chosen?.fullName ?? 'Client'} — Natal & Jaimini Chart`}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none focus:border-[#d8ad68]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="space-y-1.5">
              <span className="text-[#91a0b8]">Date of Birth</span>
              <input
                type="date"
                value={dob}
                onChange={(e) => setDob(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none"
              />
            </label>
            <label className="space-y-1.5">
              <span className="text-[#91a0b8]">Time of Birth</span>
              <input
                type="time"
                value={tob}
                onChange={(e) => setTob(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none"
              />
            </label>
            <label className="space-y-1.5 sm:col-span-2">
              <span className="text-[#91a0b8]">Birthplace</span>
              <input
                value={birthplace}
                onChange={(e) => setBirthplace(e.target.value)}
                className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none"
              />
            </label>
            <label className="space-y-1.5">
              <span className="text-[#91a0b8]">Ayanamsa</span>
              <select
                value={ayanamsa}
                onChange={(e) => setAyanamsa(e.target.value as AyanamsaType)}
                className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none"
              >
                <option value="Lahiri (Chitrapaksha)">Lahiri (Chitrapaksha)</option>
                <option value="Raman">Raman</option>
                <option value="KP (Krishnamurti)">KP (Krishnamurti)</option>
                <option value="Yukteshwar">Yukteshwar</option>
                <option value="True Citra">True Citra</option>
              </select>
            </label>
            <label className="space-y-1.5">
              <span className="text-[#91a0b8]">Chart Style</span>
              <select
                value={chartStyle}
                onChange={(e) => setChartStyle(e.target.value as ChartStyle)}
                className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3.5 py-2.5 text-[#edf2fb] outline-none"
              >
                <option value="North Indian">North Indian</option>
                <option value="South Indian">South Indian</option>
              </select>
            </label>
          </div>

          <div className="pt-2 flex justify-end">
            <button
              type="submit"
              className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-5 py-2.5 text-xs font-bold text-[#171923]"
            >
              Save Horoscope Record
            </button>
          </div>
        </form>

        <div className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
          <AstroChart
            title="Live Chart Style Preview"
            styleType={chartStyle}
            ascendantSign={chosen?.ascendantSign ?? 'Libra'}
          />
        </div>
      </div>
    </div>
  );
}

export function SavedHoroscopesPage() {
  const navigate = useNavigate();
  const { horoscopes } = useWorkspace();
  const [previewId, setPreviewId] = useState<string | null>(null);
  const preview = horoscopes.find((h) => h.id === previewId);

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            CLIENT MANAGEMENT · SAVED CHARTS
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">Saved Horoscopes</h1>
        </div>
        <button
          onClick={() => navigate('/clients/birth-details')}
          className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2 text-xs font-bold text-[#171923]"
        >
          + New Horoscope
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {horoscopes.map((h) => (
          <div key={h.id} className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-3">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="text-sm font-bold text-[#edf2fb]">{h.title}</h3>
                <p className="text-[11px] text-[#91a0b8]">{h.clientName}</p>
              </div>
              <StatusBadge status={h.status} />
            </div>
            <div className="text-[11px] text-[#aab7cb] space-y-1">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-[#d8ad68]" />
                {h.dob} · {h.tob}
              </div>
              <div className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#d8ad68]" />
                {h.birthplace}
              </div>
              <div>
                {h.chartStyle} · {h.ayanamsa}
              </div>
            </div>
            <button
              onClick={() => setPreviewId(h.id)}
              className="w-full rounded-xl border border-[#d8ad68]/30 bg-[#d8ad68]/10 py-2 text-xs font-semibold text-[#f0d39b] hover:bg-[#d8ad68]/20 transition-colors"
            >
              Preview Chart
            </button>
          </div>
        ))}
      </div>

      <Modal
        open={Boolean(preview)}
        onClose={() => setPreviewId(null)}
        title={preview?.title ?? 'Chart Preview'}
        subtitle={`${preview?.dob} · ${preview?.birthplace}`}
      >
        {preview && (
          <AstroChart
            title={preview.title}
            styleType={preview.chartStyle}
            ascendantSign={preview.ascendant}
            planets={preview.planets}
          />
        )}
      </Modal>
    </div>
  );
}

export function ConsultationHistoryPage() {
  const { consultations, clients, addConsultation } = useWorkspace();
  const [openAdd, setOpenAdd] = useState(false);
  const [clientId, setClientId] = useState(clients[0]?.id ?? '');
  const [topic, setTopic] = useState('');
  const [module, setModule] = useState<'Jaimini' | 'Predictive' | 'General'>('Jaimini');
  const [summary, setSummary] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const client = clients.find((c) => c.id === clientId);
    if (!client || !topic.trim()) return;
    addConsultation({
      clientId: client.id,
      clientName: client.fullName,
      date: new Date().toISOString().slice(0, 10),
      topic,
      module,
      summary: summary || 'Consultation session logged in workspace.',
      durationMins: 45,
      status: 'Completed',
    });
    setTopic('');
    setSummary('');
    setOpenAdd(false);
  };

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            CLIENT MANAGEMENT · CONSULTATIONS
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">Consultation History</h1>
        </div>
        <button
          onClick={() => setOpenAdd(true)}
          className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2 text-xs font-bold text-[#171923]"
        >
          <Plus className="w-3.5 h-3.5" />
          Log Consultation
        </button>
      </div>

      <div className="space-y-3">
        {consultations.map((con) => (
          <div key={con.id} className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-bold text-[#edf2fb]">{con.topic}</h3>
                <span className="rounded bg-[#1e2d44] px-2 py-0.5 text-[10px] text-[#d8ad68]">
                  {con.module}
                </span>
              </div>
              <StatusBadge status={con.status} />
            </div>
            <p className="text-xs text-[#c7d1e0]">{con.summary}</p>
            <div className="mt-2 text-[11px] text-[#91a0b8]">
              Client: <strong className="text-[#edf2fb]">{con.clientName}</strong> · {con.date} · {con.durationMins} mins
            </div>
          </div>
        ))}
      </div>

      <Modal
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        title="Log Consultation Session"
      >
        <form onSubmit={handleAdd} className="space-y-3 text-xs">
          <label className="block space-y-1">
            <span className="text-[#91a0b8]">Client</span>
            <select
              value={clientId}
              onChange={(e) => setClientId(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.fullName}
                </option>
              ))}
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-[#91a0b8]">Topic *</span>
            <input
              required
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="e.g. Career & Chara Dasha Review"
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            />
          </label>
          <label className="block space-y-1">
            <span className="text-[#91a0b8]">Module</span>
            <select
              value={module}
              onChange={(e) => setModule(e.target.value as 'Jaimini' | 'Predictive' | 'General')}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            >
              <option value="Jaimini">Jaimini</option>
              <option value="Predictive">Predictive</option>
              <option value="General">General</option>
            </select>
          </label>
          <label className="block space-y-1">
            <span className="text-[#91a0b8]">Summary</span>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
            />
          </label>
          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setOpenAdd(false)}
              className="rounded-xl border border-white/15 px-4 py-2 text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-[#d8ad68] px-4 py-2 text-xs font-bold text-[#171521]"
            >
              Save Entry
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function ClientNotesPage() {
  const { notes, clients, addNote } = useWorkspace();
  const [clientId, setClientId] = useState(clients[0]?.id ?? '');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<'Jaimini' | 'Predictive' | 'Personal' | 'Remedial'>('Jaimini');
  const [content, setContent] = useState('');

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const client = clients.find((c) => c.id === clientId);
    if (!client || !title.trim() || !content.trim()) return;
    addNote({
      clientId: client.id,
      clientName: client.fullName,
      title,
      category,
      content,
    });
    setTitle('');
    setContent('');
  };

  return (
    <div className="space-y-5 animate-fade-up">
      <div>
        <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
          CLIENT MANAGEMENT · NOTES
        </div>
        <h1 className="text-2xl font-bold text-[#edf2fb]">Client Notes</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <form
          onSubmit={handleSave}
          className="lg:col-span-5 rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5 space-y-3 text-xs h-fit"
        >
          <h3 className="text-sm font-bold text-[#edf2fb]">Add Observation Note</h3>
          <select
            value={clientId}
            onChange={(e) => setClientId(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
          >
            {clients.map((c) => (
              <option key={c.id} value={c.id}>
                {c.fullName}
              </option>
            ))}
          </select>
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title…"
            className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
          />
          <select
            value={category}
            onChange={(e) =>
              setCategory(e.target.value as 'Jaimini' | 'Predictive' | 'Personal' | 'Remedial')
            }
            className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
          >
            <option value="Jaimini">Jaimini</option>
            <option value="Predictive">Predictive</option>
            <option value="Personal">Personal</option>
            <option value="Remedial">Remedial</option>
          </select>
          <textarea
            required
            rows={4}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write astrologer observation…"
            className="w-full rounded-xl border border-white/10 bg-[#0d1626] px-3 py-2 text-[#edf2fb]"
          />
          <button
            type="submit"
            className="w-full rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] py-2.5 font-bold text-[#171923]"
          >
            Save Note
          </button>
        </form>

        <div className="lg:col-span-7 space-y-3">
          {notes.map((n) => (
            <div key={n.id} className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] p-5">
              <div className="flex items-center justify-between mb-1.5">
                <h4 className="text-sm font-bold text-[#edf2fb]">{n.title}</h4>
                <span className="rounded bg-[#1e2d44] px-2 py-0.5 text-[10px] text-[#d8ad68]">
                  {n.category}
                </span>
              </div>
              <p className="text-xs text-[#c7d1e0] leading-relaxed">{n.content}</p>
              <div className="mt-2 text-[10px] text-[#91a0b8]">
                {n.clientName} · Updated {n.updatedAt}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ClientReportsPage() {
  const navigate = useNavigate();
  const { reports } = useWorkspace();

  return (
    <div className="space-y-5 animate-fade-up">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[10px] font-bold tracking-[0.2em] text-[#d8ad68] uppercase mb-1">
            CLIENT MANAGEMENT · REPORTS
          </div>
          <h1 className="text-2xl font-bold text-[#edf2fb]">Generated Reports</h1>
        </div>
        <button
          onClick={() => navigate('/reports/complete')}
          className="rounded-xl bg-gradient-to-r from-[#f0d39b] to-[#c99a57] px-4 py-2 text-xs font-bold text-[#171923]"
        >
          + Create Report
        </button>
      </div>

      <div className="rounded-2xl border border-[#b1c2de]/12 bg-[#121d30] overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead>
            <tr className="text-[10px] text-[#71819a] border-b border-white/10">
              <th className="px-5 py-3.5">REPORT TITLE</th>
              <th className="px-5 py-3.5">CLIENT</th>
              <th className="px-5 py-3.5">TYPE</th>
              <th className="px-5 py-3.5">CREATED</th>
              <th className="px-5 py-3.5">STATUS</th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => (
              <tr key={r.id} className="border-t border-white/[0.06] hover:bg-[#1a2639]/50">
                <td className="px-5 py-3.5 font-semibold text-[#edf2fb]">{r.title}</td>
                <td className="px-5 py-3.5 text-[#c7d1e0]">{r.clientName}</td>
                <td className="px-5 py-3.5 text-[#d8ad68]">{r.reportType}</td>
                <td className="px-5 py-3.5 text-[#91a0b8]">{r.createdAt}</td>
                <td className="px-5 py-3.5">
                  <StatusBadge status={r.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
