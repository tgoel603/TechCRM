import "./Documents.css";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Search,
  Upload,
  FileText,
  File,
  FileImage,
  FileSpreadsheet,
  MoreHorizontal,
  Download,
  Grid2x2,
  List,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  ArrowDown,
  ArrowUp,
  Star,
  Check,
} from "lucide-react";

const CURRENT_USER = "Ankit Kumar";

const initialDocuments = [
  { id: 1, name: "Sharma_MergerAgreement_v3.pdf", kind: "PDF Document", case: "C-2024-089", type: "PDF", sizeMB: 2.4, uploaded: "2024-06-18", time: "10:30 AM", by: "Ankit Kumar", initials: "AK", category: "Contract", favorite: true, shared: false },
  { id: 2, name: "Mehta_DivorcePetition.docx", kind: "Word Document", case: "C-2024-088", type: "DOCX", sizeMB: 0.34, uploaded: "2024-06-17", time: "02:15 PM", by: "Riya Singh", initials: "RS", category: "Petition", favorite: false, shared: true },
  { id: 3, name: "TechVentures_IPEvidence.pdf", kind: "PDF Document", case: "C-2024-087", type: "PDF", sizeMB: 8.1, uploaded: "2024-06-16", time: "11:05 AM", by: "Ankit Kumar", initials: "AK", category: "Evidence", favorite: false, shared: false },
  { id: 4, name: "BuildRight_PropertyDeed.pdf", kind: "PDF Document", case: "C-2024-085", type: "PDF", sizeMB: 1.2, uploaded: "2024-06-15", time: "09:30 AM", by: "Riya Singh", initials: "RS", category: "Deed", favorite: false, shared: true },
  { id: 5, name: "Kumar_CourtOrder.pdf", kind: "PDF Document", case: "C-2024-086", type: "PDF", sizeMB: 0.56, uploaded: "2024-06-12", time: "04:00 PM", by: "Manish Pal", initials: "MP", category: "Order", favorite: true, shared: true },
  { id: 6, name: "Nexus_ComplianceReport.xlsx", kind: "Excel Document", case: "C-2024-083", type: "XLSX", sizeMB: 4.3, uploaded: "2024-06-10", time: "01:30 PM", by: "Manish Pal", initials: "MP", category: "Report", favorite: false, shared: false },
  { id: 7, name: "Singh_EmploymentContract.docx", kind: "Word Document", case: "C-2024-084", type: "DOCX", sizeMB: 0.228, uploaded: "2024-06-09", time: "10:10 AM", by: "Ankit Kumar", initials: "AK", category: "Contract", favorite: false, shared: false },
  { id: 8, name: "Case_PreliminaryAnalysis.pptx", kind: "PowerPoint Presentation", case: "C-2024-084", type: "PPTX", sizeMB: 3.6, uploaded: "2024-06-06", time: "09:00 AM", by: "Riya Singh", initials: "RS", category: "Presentation", favorite: false, shared: true },
  { id: 9, name: "Verma_LabourFilingDraft.docx", kind: "Word Document", case: "C-2024-084", type: "DOCX", sizeMB: 0.18, uploaded: "2024-06-04", time: "03:40 PM", by: "Ankit Kumar", initials: "AK", category: "Petition", favorite: false, shared: false },
  { id: 10, name: "Nair_ExhibitPhotos.jpg", kind: "Image File", case: "C-2024-080", type: "JPG", sizeMB: 1.8, uploaded: "2024-06-01", time: "12:00 PM", by: "Manish Pal", initials: "MP", category: "Evidence", favorite: true, shared: true },
  { id: 11, name: "Pillai_SettlementMemo.pdf", kind: "PDF Document", case: "C-2024-079", type: "PDF", sizeMB: 0.96, uploaded: "2024-05-29", time: "08:50 AM", by: "Riya Singh", initials: "RS", category: "Order", favorite: false, shared: false },
  { id: 12, name: "Verma_TaxFilingSummary.xlsx", kind: "Excel Document", case: "C-2024-078", type: "XLSX", sizeMB: 0.74, uploaded: "2024-05-26", time: "05:10 PM", by: "Ankit Kumar", initials: "AK", category: "Report", favorite: false, shared: false },
];

const typeIcons = {
  PDF: <FileText size={18} color="#ef4444" />,
  DOCX: <File size={18} color="#3b82f6" />,
  XLSX: <FileSpreadsheet size={18} color="#10b981" />,
  PPTX: <FileImage size={18} color="#f97316" />,
  JPG: <FileImage size={18} color="#f59e0b" />,
};

const catColors = {
  Contract: "badge-blue",
  Petition: "badge-purple",
  Evidence: "badge-orange",
  Deed: "badge-green",
  Order: "badge-red",
  Report: "badge-gray",
  Presentation: "badge-purple",
};

const avatarColors = {
  AK: "#3b82f6",
  RS: "#8b5cf6",
  MP: "#10b981",
};

const tabs = ["All Documents", "My Documents", "Shared with Me", "Favorites"];
const allCategories = ["Contract", "Petition", "Evidence", "Deed", "Order", "Report", "Presentation"];
const allTypes = ["PDF", "DOCX", "XLSX", "PPTX", "JPG"];

const formatSize = (mb) => (mb >= 1 ? `${mb.toFixed(1)} MB` : `${Math.round(mb * 1024)} KB`);

const formatDate = (iso) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return iso;
  return d.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
};

const guessType = (filename) => {
  const ext = filename.split(".").pop()?.toUpperCase() || "";
  if (["PDF", "DOCX", "XLSX", "PPTX", "JPG", "PNG"].includes(ext)) return ext === "PNG" ? "JPG" : ext;
  return "PDF";
};

const kindForType = {
  PDF: "PDF Document",
  DOCX: "Word Document",
  XLSX: "Excel Document",
  PPTX: "PowerPoint Presentation",
  JPG: "Image File",
};

export default function Documents() {
  const [documents, setDocuments] = useState(initialDocuments);
  const [search, setSearch] = useState("");
  const [activeTab, setActiveTab] = useState("All Documents");
  const [view, setView] = useState("list");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [sortDir, setSortDir] = useState("desc");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [categoryFilters, setCategoryFilters] = useState([]);
  const [typeFilters, setTypeFilters] = useState([]);
  const [toast, setToast] = useState("");

  const fileInputRef = useRef(null);
  const filterBoxRef = useRef(null);

  // Close the filters popover on outside click.
  useEffect(() => {
    const handleClick = (event) => {
      if (filterBoxRef.current && !filterBoxRef.current.contains(event.target)) {
        setFiltersOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  // Auto-dismiss the upload toast.
  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2800);
    return () => clearTimeout(timer);
  }, [toast]);

  // Reset to page 1 whenever filters/search/tab/sort/pageSize change.
  useEffect(() => {
    setPage(1);
  }, [search, activeTab, sortDir, pageSize, categoryFilters, typeFilters]);

  const tabFiltered = useMemo(() => {
    switch (activeTab) {
      case "My Documents":
        return documents.filter((d) => d.by === CURRENT_USER);
      case "Shared with Me":
        return documents.filter((d) => d.shared);
      case "Favorites":
        return documents.filter((d) => d.favorite);
      default:
        return documents;
    }
  }, [documents, activeTab]);

  const filtered = useMemo(() => {
    let result = tabFiltered.filter(
      (d) =>
        d.name.toLowerCase().includes(search.toLowerCase()) ||
        d.case.toLowerCase().includes(search.toLowerCase())
    );

    if (categoryFilters.length) {
      result = result.filter((d) => categoryFilters.includes(d.category));
    }
    if (typeFilters.length) {
      result = result.filter((d) => typeFilters.includes(d.type));
    }

    result = [...result].sort((a, b) =>
      sortDir === "desc" ? new Date(b.uploaded) - new Date(a.uploaded) : new Date(a.uploaded) - new Date(b.uploaded)
    );

    return result;
  }, [tabFiltered, search, categoryFilters, typeFilters, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const pageStart = filtered.length === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const pageEnd = Math.min(safePage * pageSize, filtered.length);
  const paginated = filtered.slice((safePage - 1) * pageSize, safePage * pageSize);

  const statCards = useMemo(() => {
    const total = documents.length;
    const pdf = documents.filter((d) => d.type === "PDF").length;
    const word = documents.filter((d) => d.type === "DOCX").length;
    const other = total - pdf - word;
    return [
      { label: "Total Documents", value: total.toLocaleString(), trend: `${total} on file`, icon: <FileText size={20} color="#2563eb" />, bg: "#eaf0ff" },
      { label: "PDFs", value: pdf.toLocaleString(), trend: `${total ? Math.round((pdf / total) * 100) : 0}% of total`, icon: <FileText size={20} color="#ef4444" />, bg: "#fdeaea" },
      { label: "Word Docs", value: word.toLocaleString(), trend: `${total ? Math.round((word / total) * 100) : 0}% of total`, icon: <File size={20} color="#2563eb" />, bg: "#eaf0ff" },
      { label: "Other Files", value: other.toLocaleString(), trend: `${total ? Math.round((other / total) * 100) : 0}% of total`, icon: <File size={20} color="#10b981" />, bg: "#e8f9f0" },
    ];
  }, [documents]);

  const toggleFavorite = (id) => {
    setDocuments((prev) => prev.map((d) => (d.id === id ? { ...d, favorite: !d.favorite } : d)));
  };

  const toggleCategoryFilter = (cat) => {
    setCategoryFilters((prev) => (prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]));
  };

  const toggleTypeFilter = (type) => {
    setTypeFilters((prev) => (prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]));
  };

  const clearFilters = () => {
    setCategoryFilters([]);
    setTypeFilters([]);
  };

  const activeFilterCount = categoryFilters.length + typeFilters.length;

  const handleUploadClick = () => fileInputRef.current?.click();

  const handleFilesSelected = (event) => {
    const files = Array.from(event.target.files || []);
    if (!files.length) return;

    const today = new Date();
    const newDocs = files.map((file, index) => {
      const type = guessType(file.name);
      return {
        id: Date.now() + index,
        name: file.name,
        kind: kindForType[type] || "Document",
        case: "Unassigned",
        type,
        sizeMB: file.size / (1024 * 1024),
        uploaded: today.toISOString().slice(0, 10),
        time: today.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" }),
        by: CURRENT_USER,
        initials: "AK",
        category: "Evidence",
        favorite: false,
        shared: false,
      };
    });

    setDocuments((prev) => [...newDocs, ...prev]);
    setToast(`${files.length} file${files.length > 1 ? "s" : ""} uploaded successfully.`);
    event.target.value = "";
  };

  const handleDelete = (doc) => {
    const confirmed = window.confirm(`Delete "${doc.name}"?`);
    if (!confirmed) return;
    setDocuments((prev) => prev.filter((d) => d.id !== doc.id));
    setToast("Document deleted.");
  };

  // Builds a compact page list like 1, 2, 3, ..., totalPages
  const pageNumbers = useMemo(() => {
    if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
    const set = new Set([1, 2, 3, totalPages]);
    return Array.from(set).sort((a, b) => a - b);
  }, [totalPages]);

  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        multiple
        style={{ display: "none" }}
        onChange={handleFilesSelected}
      />

      {toast && <div className="docs-toast">{toast}</div>}

      <div className="docs-header-row">
        <div className="docs-header-titles">
          <h2 className="docs-title">Documents</h2>
          <p className="docs-subtitle">Manage and organize all your case documents</p>
        </div>
        <button className="btn btn-primary docs-upload-btn" onClick={handleUploadClick}>
          <Upload size={15} /> Upload Document
        </button>
      </div>

      <div className="stats-grid docs-stats-grid">
        {statCards.map((s) => (
          <div className="stat-card docs-stat-card" key={s.label}>
            <div className="docs-stat-top">
              <span className="stat-card-label">{s.label}</span>
              <div className="docs-stat-icon" style={{ background: s.bg }}>
                {s.icon}
              </div>
            </div>
            <div className="stat-card-value docs-stat-value">{s.value}</div>
            <div className="docs-stat-trend">{s.trend}</div>
          </div>
        ))}
      </div>

      <div className="panel docs-table-panel">
        <div className="docs-toolbar">
          <div className="docs-tabs">
            {tabs.map((tab) => (
              <button
                key={tab}
                className={`docs-tab ${activeTab === tab ? "docs-tab-active" : ""}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="docs-toolbar-right">
            <div className="docs-search-wrap">
              <Search size={14} className="docs-search-icon" />
              <input
                className="docs-search-input"
                placeholder="Search documents..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="docs-view-toggle">
              <button
                className={`docs-view-btn ${view === "list" ? "docs-view-btn-active" : ""}`}
                onClick={() => setView("list")}
                aria-label="List view"
              >
                <List size={15} />
              </button>
              <button
                className={`docs-view-btn ${view === "grid" ? "docs-view-btn-active" : ""}`}
                onClick={() => setView("grid")}
                aria-label="Grid view"
              >
                <Grid2x2 size={15} />
              </button>
            </div>
            <div className="docs-filter-wrap" ref={filterBoxRef}>
              <button className="btn btn-secondary docs-filter-btn" onClick={() => setFiltersOpen((v) => !v)}>
                <SlidersHorizontal size={14} /> Filters
                {activeFilterCount > 0 && <span className="docs-filter-count">{activeFilterCount}</span>}
              </button>
              {filtersOpen && (
                <div className="docs-filter-popover">
                  <div className="docs-filter-section">
                    <div className="docs-filter-section-title">Category</div>
                    <div className="docs-filter-options">
                      {allCategories.map((cat) => (
                        <button
                          key={cat}
                          className={`docs-filter-chip ${categoryFilters.includes(cat) ? "docs-filter-chip-active" : ""}`}
                          onClick={() => toggleCategoryFilter(cat)}
                        >
                          {categoryFilters.includes(cat) && <Check size={11} />}
                          {cat}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="docs-filter-section">
                    <div className="docs-filter-section-title">File Type</div>
                    <div className="docs-filter-options">
                      {allTypes.map((type) => (
                        <button
                          key={type}
                          className={`docs-filter-chip ${typeFilters.includes(type) ? "docs-filter-chip-active" : ""}`}
                          onClick={() => toggleTypeFilter(type)}
                        >
                          {typeFilters.includes(type) && <Check size={11} />}
                          {type}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="docs-filter-footer">
                    <button className="docs-filter-clear" onClick={clearFilters}>
                      Clear all
                    </button>
                    <button className="btn btn-primary docs-filter-apply" onClick={() => setFiltersOpen(false)}>
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {view === "list" ? (
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ paddingLeft: 20 }}>File Name</th>
                <th>Case</th>
                <th>Category</th>
                <th>Size</th>
                <th>Uploaded By</th>
                <th>
                  <button
                    className="docs-date-th"
                    onClick={() => setSortDir((d) => (d === "desc" ? "asc" : "desc"))}
                  >
                    Date {sortDir === "desc" ? <ArrowDown size={11} /> : <ArrowUp size={11} />}
                  </button>
                </th>
                <th style={{ paddingRight: 20 }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.map((d) => (
                <tr key={d.id}>
                  <td style={{ paddingLeft: 20 }}>
                    <div className="docs-name-cell">
                      <div className="docs-file-icon-wrap">{typeIcons[d.type] || <File size={18} color="#6b7280" />}</div>
                      <div className="docs-name-text-wrap">
                        <span className="docs-name-text">{d.name}</span>
                        <span className="docs-name-kind">{d.kind}</span>
                      </div>
                      <button
                        className={`docs-fav-btn ${d.favorite ? "docs-fav-btn-active" : ""}`}
                        onClick={() => toggleFavorite(d.id)}
                        aria-label="Toggle favorite"
                      >
                        <Star size={14} fill={d.favorite ? "currentColor" : "none"} />
                      </button>
                    </div>
                  </td>
                  <td className="docs-case-cell">{d.case}</td>
                  <td>
                    <span className={`badge ${catColors[d.category] || "badge-gray"}`}>{d.category}</span>
                  </td>
                  <td className="docs-muted-cell">{formatSize(d.sizeMB)}</td>
                  <td>
                    <div className="docs-uploader-cell">
                      <div className="avatar-sm" style={{ background: avatarColors[d.initials] || "#6b7280" }}>
                        {d.initials}
                      </div>
                      <span>{d.by}</span>
                    </div>
                  </td>
                  <td className="docs-muted-cell">
                    <div className="docs-date-cell">
                      <span>{formatDate(d.uploaded)}</span>
                      <span className="docs-time-text">{d.time}</span>
                    </div>
                  </td>
                  <td style={{ paddingRight: 20 }}>
                    <div className="docs-actions-cell">
                      <button className="btn btn-ghost docs-action-btn" onClick={() => setToast(`Downloading ${d.name}...`)}>
                        <Download size={14} />
                      </button>
                      <DocActionsMenu onDelete={() => handleDelete(d)} />
                    </div>
                  </td>
                </tr>
              ))}
              {paginated.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="docs-empty-state">No documents found.</div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        ) : (
          <div className="docs-grid">
            {paginated.map((d) => (
              <div className="docs-grid-card" key={d.id}>
                <div className="docs-grid-card-top">
                  <div className="docs-file-icon-wrap docs-grid-icon">{typeIcons[d.type] || <File size={20} color="#6b7280" />}</div>
                  <button
                    className={`docs-fav-btn ${d.favorite ? "docs-fav-btn-active" : ""}`}
                    onClick={() => toggleFavorite(d.id)}
                    aria-label="Toggle favorite"
                  >
                    <Star size={14} fill={d.favorite ? "currentColor" : "none"} />
                  </button>
                </div>
                <div className="docs-name-text" title={d.name}>{d.name}</div>
                <div className="docs-name-kind">{d.kind}</div>
                <span className={`badge ${catColors[d.category] || "badge-gray"}`} style={{ width: "fit-content" }}>{d.category}</span>
                <div className="docs-grid-meta">
                  <span>{formatSize(d.sizeMB)}</span>
                  <span>{formatDate(d.uploaded)}</span>
                </div>
                <div className="docs-grid-footer">
                  <div className="docs-uploader-cell">
                    <div className="avatar-sm" style={{ background: avatarColors[d.initials] || "#6b7280" }}>
                      {d.initials}
                    </div>
                    <span>{d.by}</span>
                  </div>
                  <div className="docs-actions-cell">
                    <button className="btn btn-ghost docs-action-btn" onClick={() => setToast(`Downloading ${d.name}...`)}>
                      <Download size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
            {paginated.length === 0 && <div className="docs-empty-state">No documents found.</div>}
          </div>
        )}

        <div className="docs-pagination">
          <span className="docs-pagination-info">
            {filtered.length === 0
              ? "No documents to show"
              : `Showing ${pageStart} to ${pageEnd} of ${filtered.length} document${filtered.length === 1 ? "" : "s"}`}
          </span>
          <div className="docs-pagination-controls">
            <button
              className="docs-page-btn"
              aria-label="Previous page"
              disabled={safePage === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft size={14} />
            </button>
            {pageNumbers.map((num, idx) => (
              <span key={num} style={{ display: "flex", alignItems: "center" }}>
                {idx > 0 && pageNumbers[idx - 1] !== num - 1 && <span className="docs-page-dots">...</span>}
                <button
                  className={`docs-page-btn ${safePage === num ? "docs-page-btn-active" : ""}`}
                  onClick={() => setPage(num)}
                >
                  {num}
                </button>
              </span>
            ))}
            <button
              className="docs-page-btn"
              aria-label="Next page"
              disabled={safePage === totalPages}
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            >
              <ChevronRight size={14} />
            </button>
          </div>
          <select
            className="docs-page-size"
            value={pageSize}
            onChange={(e) => setPageSize(Number(e.target.value))}
          >
            <option value={10}>10 / page</option>
            <option value={25}>25 / page</option>
            <option value={50}>50 / page</option>
          </select>
        </div>
      </div>
    </div>
  );
}

function DocActionsMenu({ onDelete }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div className="docs-more-wrap" ref={ref}>
      <button className="btn btn-ghost docs-action-btn" onClick={() => setOpen((v) => !v)}>
        <MoreHorizontal size={14} />
      </button>
      {open && (
        <div className="docs-more-menu">
          <button
            className="docs-more-item docs-more-item-danger"
            onClick={() => {
              setOpen(false);
              onDelete();
            }}
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}