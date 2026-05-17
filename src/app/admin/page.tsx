"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import {
  Package, Clock, CheckCircle, Truck, XCircle, Search,
  RefreshCw, User, MapPin, Calendar, Phone, Mail, ChevronDown
} from "lucide-react";

type BookingStatus = "PENDING" | "CONFIRMED" | "IN_TRANSIT" | "DELIVERED" | "CANCELLED";

interface Booking {
  id: string;
  createdAt: string;
  status: BookingStatus;
  fullName: string;
  phone: string;
  email: string;
  pickupAddress: string;
  destinationAddress: string;
  itemCategory: string;
  itemDescription: string;
  numberOfItems: number;
  weight: number | null;
  preferredDate: string;
  additionalNotes: string | null;
  estimatedPrice: number | null;
  confirmedPrice: number | null;
  adminNotes: string | null;
}

const statusConfig: Record<BookingStatus, { label: string; color: string; bg: string; icon: React.ElementType }> = {
  PENDING: { label: "Pending", color: "#f59e0b", bg: "#f59e0b15", icon: Clock },
  CONFIRMED: { label: "Confirmed", color: "#3b82f6", bg: "#3b82f615", icon: CheckCircle },
  IN_TRANSIT: { label: "In Transit", color: "#FF6500", bg: "#FF650015", icon: Truck },
  DELIVERED: { label: "Delivered", color: "#22c55e", bg: "#22c55e15", icon: CheckCircle },
  CANCELLED: { label: "Cancelled", color: "#ef4444", bg: "#ef444415", icon: XCircle },
};

function StatusBadge({ status }: { status: BookingStatus }) {
  const cfg = statusConfig[status];
  const Icon = cfg.icon;
  return (
    <span
      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium"
      style={{ color: cfg.color, background: cfg.bg }}
    >
      <Icon size={11} />
      {cfg.label}
    </span>
  );
}

function BookingRow({ booking, onUpdate }: { booking: Booking; onUpdate: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [adminNotes, setAdminNotes] = useState(booking.adminNotes || "");

  const updateStatus = async (status: BookingStatus) => {
    setUpdating(true);
    await fetch(`/api/bookings/${booking.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ status }),
    });
    setUpdating(false);
    onUpdate();
  };

  const saveNotes = async () => {
    await fetch(`/api/bookings/${booking.id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ adminNotes }),
    });
    onUpdate();
  };

  return (
    <div className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-xl overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-4 p-4 text-left hover:bg-[#0d0d0d] transition-colors"
      >
        <div className="flex-1 min-w-0 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div>
            <p className="text-white text-sm font-medium truncate">{booking.fullName}</p>
            <p className="text-white/30 text-xs truncate">{booking.email}</p>
          </div>
          <div>
            <p className="text-white/60 text-xs truncate">{booking.itemDescription}</p>
            <p className="text-white/30 text-[11px]">{booking.itemCategory} · {booking.numberOfItems} item(s)</p>
          </div>
          <div className="hidden sm:block">
            <p className="text-white/60 text-xs">{new Date(booking.preferredDate).toLocaleDateString("en-GB")}</p>
            <p className="text-white/30 text-[11px]">{new Date(booking.createdAt).toLocaleDateString("en-GB")}</p>
          </div>
          <div className="flex items-center justify-between">
            <StatusBadge status={booking.status} />
            <ChevronDown
              size={14}
              className={`text-white/30 transition-transform ${expanded ? "rotate-180" : ""}`}
            />
          </div>
        </div>
      </button>

      {expanded && (
        <div className="border-t border-[#1a1a1a] p-5 space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/50">
                <User size={12} className="text-[#FF6500]" /> <span>{booking.fullName}</span>
              </div>
              <div className="flex items-center gap-2 text-white/50">
                <Phone size={12} className="text-[#FF6500]" /> <a href={`tel:${booking.phone}`} className="hover:text-[#FF6500]">{booking.phone}</a>
              </div>
              <div className="flex items-center gap-2 text-white/50">
                <Mail size={12} className="text-[#FF6500]" /> <a href={`mailto:${booking.email}`} className="hover:text-[#FF6500]">{booking.email}</a>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-start gap-2 text-white/50">
                <MapPin size={12} className="text-[#FF6500] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[11px] text-white/30 mb-0.5">Pickup</p>
                  <p>{booking.pickupAddress}</p>
                </div>
              </div>
              <div className="flex items-start gap-2 text-white/50">
                <MapPin size={12} className="text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-[11px] text-white/30 mb-0.5">Delivery</p>
                  <p>{booking.destinationAddress}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-2 text-white/50">
                <Calendar size={12} className="text-[#FF6500]" />
                <span>Preferred: {new Date(booking.preferredDate).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" })}</span>
              </div>
              {booking.weight && (
                <p className="text-white/50">Weight: {booking.weight}kg</p>
              )}
              {booking.additionalNotes && (
                <p className="text-white/30 text-xs italic">&quot;{booking.additionalNotes}&quot;</p>
              )}
            </div>
          </div>

          {/* Status update */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#1a1a1a]">
            <span className="text-white/30 text-xs">Update status:</span>
            {(Object.keys(statusConfig) as BookingStatus[]).map((s) => (
              <button
                key={s}
                onClick={() => updateStatus(s)}
                disabled={updating || s === booking.status}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  s === booking.status
                    ? "opacity-50 cursor-default"
                    : "hover:opacity-80 cursor-pointer"
                }`}
                style={{
                  color: statusConfig[s].color,
                  background: statusConfig[s].bg,
                }}
              >
                {statusConfig[s].label}
              </button>
            ))}
          </div>

          {/* Admin notes */}
          <div className="space-y-2 pt-2 border-t border-[#1a1a1a]">
            <label className="text-white/30 text-xs font-medium">Admin Notes</label>
            <div className="flex gap-2">
              <textarea
                value={adminNotes}
                onChange={(e) => setAdminNotes(e.target.value)}
                rows={2}
                className="input-premium flex-1 px-3 py-2 text-xs resize-none"
                placeholder="Internal notes..."
              />
              <button
                onClick={saveNotes}
                className="px-4 py-2 bg-[#FF6500] text-black rounded-xl text-xs font-semibold hover:bg-[#FF8000] transition-colors flex-shrink-0"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminPage() {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [page, setPage] = useState(1);

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    const params = new URLSearchParams({
      page: String(page),
      limit: "20",
      ...(search ? { search } : {}),
      ...(statusFilter ? { status: statusFilter } : {}),
    });
    const res = await fetch(`/api/bookings?${params}`);
    if (res.ok) {
      const data = await res.json();
      setBookings(data.bookings);
      setTotal(data.total);
    }
    setLoading(false);
  }, [page, search, statusFilter]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void fetchBookings();
    }, 0);

    return () => window.clearTimeout(timer);
  }, [fetchBookings]);

  const stats = {
    total,
    pending: bookings.filter((b) => b.status === "PENDING").length,
    inTransit: bookings.filter((b) => b.status === "IN_TRANSIT").length,
    delivered: bookings.filter((b) => b.status === "DELIVERED").length,
  };

  return (
    <div className="min-h-screen bg-[#060606] pt-20 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-white mb-1">Admin Dashboard</h1>
          <p className="text-white/30 text-sm">G-MADO Transport — Bookings Management</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {[
            { label: "Total Bookings", value: total, icon: Package, color: "#FF6500" },
            { label: "Pending", value: stats.pending, icon: Clock, color: "#f59e0b" },
            { label: "In Transit", value: stats.inTransit, icon: Truck, color: "#FF6500" },
            { label: "Delivered", value: stats.delivered, icon: CheckCircle, color: "#22c55e" },
          ].map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[#0a0a0a] border border-[#1a1a1a] rounded-2xl p-5"
            >
              <s.icon size={18} style={{ color: s.color }} className="mb-3" />
              <p className="text-2xl font-bold text-white mb-0.5">{s.value}</p>
              <p className="text-white/30 text-xs">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
            <input
              value={search}
              onChange={(e) => { setSearch(e.target.value); setPage(1); }}
              className="input-premium w-full pl-9 pr-4 py-2.5 text-sm"
              placeholder="Search by name, email, or phone..."
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
            className="input-premium px-4 py-2.5 text-sm appearance-none"
          >
            <option value="">All Status</option>
            {(Object.keys(statusConfig) as BookingStatus[]).map((s) => (
              <option key={s} value={s}>{statusConfig[s].label}</option>
            ))}
          </select>
          <button
            onClick={fetchBookings}
            className="px-4 py-2.5 bg-[#111] border border-[#1e1e1e] rounded-xl text-white/50 hover:text-white flex items-center gap-2 text-sm transition-colors"
          >
            <RefreshCw size={14} className={loading ? "animate-spin" : ""} />
            Refresh
          </button>
        </div>

        {/* Bookings list */}
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <RefreshCw size={24} className="animate-spin text-[#FF6500]" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-20">
            <Package size={32} className="text-white/20 mx-auto mb-3" />
            <p className="text-white/30 text-sm">No bookings found</p>
          </div>
        ) : (
          <div className="space-y-3">
            {bookings.map((booking) => (
              <BookingRow key={booking.id} booking={booking} onUpdate={fetchBookings} />
            ))}
          </div>
        )}

        {/* Pagination */}
        {total > 20 && (
          <div className="flex items-center justify-center gap-3 mt-8">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="px-4 py-2 bg-[#111] border border-[#1e1e1e] rounded-xl text-white/50 disabled:opacity-30 text-sm hover:text-white transition-colors"
            >
              Previous
            </button>
            <span className="text-white/30 text-sm">Page {page} of {Math.ceil(total / 20)}</span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= Math.ceil(total / 20)}
              className="px-4 py-2 bg-[#111] border border-[#1e1e1e] rounded-xl text-white/50 disabled:opacity-30 text-sm hover:text-white transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
