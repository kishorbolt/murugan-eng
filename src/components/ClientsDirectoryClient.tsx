"use client";

import React, { useMemo, useState } from "react";
import { Building2, MapPin, Search } from "lucide-react";
import { clientsData } from "@/data/company";

export function ClientsDirectoryClient() {
  const [query, setQuery] = useState("");
  const [selectedLocation, setSelectedLocation] = useState("All");

  const locations = useMemo(() => {
    const unique = Array.from(new Set(clientsData.map((c) => c.location)));
    return ["All", ...unique];
  }, []);

  const filteredClients = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return clientsData.filter((client) => {
      const matchesLocation =
        selectedLocation === "All" || client.location === selectedLocation;
      const matchesQuery =
        normalized === "" ||
        client.name.toLowerCase().includes(normalized) ||
        client.location.toLowerCase().includes(normalized);
      return matchesLocation && matchesQuery;
    });
  }, [query, selectedLocation]);

  return (
    <div>
      {/* Search and Location Filter Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-xl border border-slate-200 bg-[#F4F6F9] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="relative flex-1 max-w-md">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <label htmlFor="client-search" className="sr-only">
            Search clients by company name or location
          </label>
          <input
            id="client-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search client name or location..."
            className="w-full rounded-md border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-[#182333] placeholder:text-slate-400 focus:border-[#123D82] focus:outline-none focus:ring-2 focus:ring-[#123D82]/20"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label
            htmlFor="location-filter"
            className="text-xs font-bold uppercase tracking-wider text-slate-600"
          >
            Location:
          </label>
          <select
            id="location-filter"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="rounded-md border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-[#0B1F4B] focus:border-[#123D82] focus:outline-none focus:ring-2 focus:ring-[#123D82]/20"
          >
            {locations.map((loc) => (
              <option key={loc} value={loc}>
                {loc === "All" ? "All Locations" : loc}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results Count */}
      <p className="mb-5 text-sm font-medium text-slate-600">
        Showing{" "}
        <span className="font-bold text-[#0B1F4B]">
          {filteredClients.length}
        </span>{" "}
        of {clientsData.length} listed client entries from SMEC&apos;s official
        company brochure.
      </p>

      {/* Clients Grid */}
      {filteredClients.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-[#F4F6F9] p-10 text-center">
          <p className="font-heading text-base font-bold text-[#0B1F4B]">
            No matching clients found
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Try clearing your search or selecting &ldquo;All Locations&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedLocation("All");
            }}
            className="mt-4 rounded-md bg-[#0B1F4B] px-4 py-2 text-xs font-semibold text-white hover:bg-[#123D82]"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredClients.map((client) => (
            <div
              key={client.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-[#123D82]/40 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#0B1F4B] text-[#F28C00]">
                  <Building2 className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="font-heading text-sm font-bold leading-snug text-[#0B1F4B] sm:text-base">
                  {client.name}
                </h2>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                <span className="inline-flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#123D82]">
                  <MapPin
                    className="h-3.5 w-3.5 text-[#F28C00]"
                    aria-hidden="true"
                  />
                  <span>{client.location}</span>
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  #{String(client.id).padStart(2, "0")}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
