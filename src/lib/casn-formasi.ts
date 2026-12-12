import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  BKN_PELAMAR_2026_EVENT_ID,
  BKN_PELAMAR_2026_ROWS,
  BKN_PELAMAR_2026_TOTALS,
  buildInstansiPelamarSnapshot,
  isCasnNasional2026Event,
  type InstansiPelamarSnapshot,
} from "./bkn-pelamar-2026";
import {
  findInstansiSkbProfile,
  matchesSkbModeFilter,
  type SkbMode,
} from "./bkn-skb-matrix-2026";
import { getInstansiLogoPath } from "./instansi-logos";
import { findInstansiSeoByName } from "./seo-catalog";

export interface CasnEvent {
  event_id: string;
  nama_event: string;
}

export interface CasnPersyaratan {
  id: string;
  nama: string;
  mandatory: number;
}

interface RawSpfRow {
  id: string;
  event_id: string;
  nama_event: string;
  rekrutmen_id?: string | null;
  instansi: string | null;
  jenis_pengadaan: string | null;
  jenis_formasi: string | null;
  periode?: number | null;
  jabatan_kode?: string | null;
  nama_jabatan: string | null;
  group_pendidikan: string | null;
  nama_pendidikan: string | null;
  lokasi_formasi: string | null;
  is_disabilitas: string | number | null;
  jumlah: number | null;
  usia_min: number | null;
  usia_max: number | null;
  jobdesc: string | null;
  penghasilan_min: number | null;
  penghasilan_max: number | null;
  is_butuh_str: string | number | null;
  persyaratan?: Array<{
    id?: string;
    nama?: string;
    mandatory?: number;
  }> | null;
}

interface CompactFormasiRow {
  id: string;
  eventId: string;
  namaEvent: string;
  instansi: string;
  jenisPengadaan: string;
  jenisFormasi: string;
  jabatanKode: string;
  namaJabatan: string;
  groupPendidikan: string;
  namaPendidikan: string;
  lokasiFormasi: string;
  isDisabilitas: boolean;
  isButuhStr: boolean;
  jumlah: number;
  usiaMin: number | null;
  usiaMax: number | null;
  jobdesc: string;
  penghasilanMin: number | null;
  penghasilanMax: number | null;
  persyaratanIds: string[];
  // Pre-lowercased fields for ultra-fast filtering
  _instansi: string;
  _jabatan: string;
  _lokasi: string;
  _jenisFormasi: string;
  _pendidikan: string;
  _groupPendidikan: string;
  _search: string;
}

export interface FormasiSummaryItem {
  id: string;
  eventId: string;
  namaEvent: string;
  instansi: string;
  jenisPengadaan: string;
  jenisFormasi: string;
  namaJabatan: string;
  lokasiFormasi: string;
  jumlah: number;
  penghasilanMin: number | null;
  penghasilanMax: number | null;
  usiaMin: number | null;
  usiaMax: number | null;
  isDisabilitas: boolean;
}

export interface FormasiDetailItem extends FormasiSummaryItem {
  jabatanKode: string;
  groupPendidikan: string;
  pendidikanList: string[];
  lokasiParts: string[];
  jobdesc: string;
  isButuhStr: boolean;
  persyaratan: CasnPersyaratan[];
  recommendedSkbSlug: string | null;
  recommendedSkbLabel: string | null;
  recommendedMaterialSlug: string | null;
  instansiPelamar: InstansiPelamarSnapshot | null;
}

export interface BknJabatanCatalogItem {
  namaJabatan: string;
  totalKuota: number;
  formasiRows: number;
  instansiCount: number;
  sampleInstansi: string[];
  jobdescSnippet: string;
  recommendedSkbSlug: string;
  recommendedSkbLabel: string;
  materialSlug: string;
}

export interface InstansiFacet {
  name: string;
  count: number;
  kebutuhan: number;
  abbr: string;
  bknLabel?: string;
  pelamar?: number;
  submit?: number;
  submitPct?: number;
  pelamarRank?: number;
  pelamarPerKuota?: number;
  submitPerKuota?: number;
}

export interface EventFacets {
  totalRows: number;
  totalKebutuhan: number;
  instansi: InstansiFacet[];
  jenisFormasi: Array<{ name: string; count: number }>;
  groupPendidikan: string[];
  jabatanCount: number;
  lokasiCount: number;
  pendidikanCount: number;
}

interface CachedEventDataset {
  eventId: string;
  fetchedAt: number;
  rows: CompactFormasiRow[];
  byId: Map<string, CompactFormasiRow>;
  instansiKuotaByName: Map<string, number>;
  persyaratanMap: Map<string, CasnPersyaratan>;
  facets: EventFacets;
  jabatanList: string[];
  lokasiList: string[];
  pendidikanList: string[];
}

const BKN_BASE = "https://api-rekrutmen.bkn.go.id/portal/api";
const EVENT_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour
const SPF_CACHE_TTL_MS = 60 * 60 * 1000; // 1 hour (with disk-backed Stale-While-Revalidate)
const DISK_CACHE_DIR = path.join(os.tmpdir(), "cpnsbisa-bkn-cache");

async function fetchGoCasnJson<T>(
  pathWithQuery: string
): Promise<{ status: number; data: T | null } | null> {
  const goBase = process.env.GO_API_BASE_URL?.trim().replace(/\/+$/, "");
  if (!goBase) return null;
  try {
    const res = await fetch(`${goBase}${pathWithQuery}`, {
      signal: AbortSignal.timeout(4000),
      cache: "no-store",
    });
    if (!res.ok) return { status: res.status, data: null };
    return { status: res.status, data: (await res.json()) as T };
  } catch {
    return null;
  }
}

function safeCacheName(id: string): string {
  return id.replace(/[^a-zA-Z0-9_-]/g, "_").slice(0, 64);
}

function isSafeCacheDir(): boolean {
  try {
    const stat = fs.lstatSync(DISK_CACHE_DIR);
    if (stat.isSymbolicLink() || !stat.isDirectory()) return false;
    if (typeof process.getuid === "function" && stat.uid !== process.getuid()) return false;
    return true;
  } catch {
    return false;
  }
}

function readJsonDisk<T>(filePath: string): T | null {
  try {
    if (!isSafeCacheDir()) return null;
    if (!fs.existsSync(filePath) || fs.lstatSync(filePath).isSymbolicLink()) return null;
    return JSON.parse(fs.readFileSync(filePath, "utf8")) as T;
  } catch {
    return null;
  }
}

function writeJsonDisk(filePath: string, data: unknown) {
  try {
    fs.mkdirSync(DISK_CACHE_DIR, { recursive: true, mode: 0o700 });
    if (!isSafeCacheDir()) return;
    if (fs.existsSync(filePath) && fs.lstatSync(filePath).isSymbolicLink()) return;
    const tmp = `${filePath}.${process.pid}.${crypto.randomBytes(4).toString("hex")}.tmp`;
    fs.writeFileSync(tmp, JSON.stringify(data), { encoding: "utf8", mode: 0o600 });
    fs.renameSync(tmp, filePath);
  } catch {
    // ignore disk cache write failure
  }
}

const FALLBACK_EVENTS: CasnEvent[] = [
  {
    event_id: "01a1f6d0-b9de-7098-8ffc-ea929f5ad285",
    nama_event: "Seleksi CASN Nasional 2026",
  },
  {
    event_id: "01a10b29-e7be-70f1-bf52-9abbb8d40000",
    nama_event: "Seleksi CASN Guru Agama Sekolah Rakyat 2026",
  },
  {
    event_id: "2a088b36-5cfe-40b5-ba85-331076b90411",
    nama_event: "Seleksi CASN Sekolah Rakyat 2026",
  },
];

// Global cache survives Next.js hot reloads in dev & persists in Node production process
const globalForCasn = globalThis as unknown as {
  __casnEventsCache?: { fetchedAt: number; events: CasnEvent[] };
  __casnEventsInFlight?: Promise<CasnEvent[]>;
  __casnSpfCache?: Map<string, CachedEventDataset>;
  __casnSpfInFlight?: Map<string, Promise<CachedEventDataset>>;
  __casnJabatanCatalogCache?: { fetchedAt: number; items: BknJabatanCatalogItem[] };
};

const spfCache = (globalForCasn.__casnSpfCache ??= new Map());
const spfInFlight = (globalForCasn.__casnSpfInFlight ??= new Map());

function makeInstansiAbbr(name: string): string {
  const stop = new Set(["dan", "atau", "republik", "indonesia", "ri", "negeri", "kelas"]);
  const words = name
    .replace(/[^a-zA-Z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length > 0 && !stop.has(w.toLowerCase()));
  if (words.length === 0) return "IN";
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words
    .slice(0, 3)
    .map((w) => w[0].toUpperCase())
    .join("");
}

export const SKB_MATERIAL_SLUG_BY_FORMASI: Record<string, string> = {
  // 10 Rumpun SKB Awal
  "pranata-komputer": "kisi-kisi-skb-pranata-komputer",
  guru: "kisi-kisi-skb-guru-pedagogik",
  perawat: "kisi-kisi-skb-perawat",
  bidan: "kisi-kisi-skb-bidan-kebidanan",
  "dokter-kesmas": "kisi-kisi-skb-dokter-kesmas",
  "auditor-keuangan": "kisi-kisi-skb-auditor-keuangan",
  "analis-hukum": "kisi-kisi-skb-analis-hukum",
  "analis-kebijakan": "kisi-kisi-skb-analis-kebijakan",
  "pranata-humas": "kisi-kisi-skb-pranata-humas",
  arsiparis: "kisi-kisi-skb-arsiparis",
  // 12 Rumpun SKB Ekspansi BKN 2026
  "polisi-kehutanan": "skb-polisi-kehutanan-kisi-kisi",
  statistisi: "skb-statistisi-kisi-kisi",
  "dosen-pendidikan-tinggi": "skb-dosen-pendidikan-tinggi-kisi-kisi",
  "penata-layanan-administrasi": "skb-penata-layanan-administrasi-kisi-kisi",
  pemasyarakatan: "skb-pemasyarakatan-kisi-kisi",
  "keimigrasian-ham": "skb-keimigrasian-ham-kisi-kisi",
  "peradilan-kejaksaan": "skb-peradilan-kejaksaan-kisi-kisi",
  "penunjang-medis": "skb-penunjang-medis-kisi-kisi",
  "sdm-aparatur": "skb-sdm-aparatur-kisi-kisi",
  "koperasi-perdagangan-cukai": "skb-koperasi-perdagangan-cukai-kisi-kisi",
  "pertanian-perikanan-veteriner": "skb-pertanian-perikanan-veteriner-kisi-kisi",
  "penyuluh-kb-sosial": "skb-penyuluh-kb-sosial-kisi-kisi",
  "penyuluh-hukum": "skb-penyuluh-hukum-kisi-kisi",
  "pranata-laboratorium-pendidikan": "skb-pranata-lab-pendidikan-kisi-kisi",
};

function withMaterial(slug: string, label: string): {
  slug: string;
  label: string;
  materialSlug: string;
} {
  return {
    slug,
    label,
    materialSlug:
      SKB_MATERIAL_SLUG_BY_FORMASI[slug] ?? "skb-penata-layanan-administrasi-kisi-kisi",
  };
}

export function matchRecommendedSkb(namaJabatan: string): {
  slug: string;
  label: string;
  materialSlug: string;
} {
  const j = namaJabatan.toLowerCase();

  // 1. Kehutanan, Polhut, Manggala Agni, Satwa Liar
  if (/polisi kehutanan|manggala agni|ekosistem hutan|penyuluh kehutanan|satwa liar|kehutanan/.test(j)) {
    return withMaterial("polisi-kehutanan", "SKB Polisi Kehutanan & Kehutanan");
  }
  // 2. Pemasyarakatan (Kemenimipas)
  if (/pemasyarakatan|kemasyarakatan/.test(j)) {
    return withMaterial("pemasyarakatan", "SKB Pemasyarakatan (Kemenimipas)");
  }
  // 3. Keimigrasian & HAM
  if (/keimigrasian|imigrasi|hak asasi manusia|\bham\b/.test(j)) {
    return withMaterial("keimigrasian-ham", "SKB Keimigrasian & Analis HAM");
  }
  // 4. Peradilan & Kejaksaan (MA / Kejaksaan)
  if (/perkara peradilan|penanganan perkara|\bjaksa\b|\bhakim\b|peradilan/.test(j)) {
    return withMaterial("peradilan-kejaksaan", "SKB Analis Perkara Peradilan & Jaksa");
  }
  // 5. Guru & Pedagogik (sebelum pertanian/TI agar Guru Agribisnis & Guru Koding tetap ke Guru)
  if (/\bguru\b|pamong belajar/.test(j)) {
    return withMaterial("guru", "SKB Guru & Pedagogik");
  }
  // 6. Dokter, Dokter Gigi & Kesehatan Masyarakat (termasuk Dokter Pendidik Klinis)
  if (
    /\bdokter\b|kesehatan masyarakat|epidemiolog|sanitasi lingkungan|promosi kesehatan|kesehatan kerja|administrator kesehatan|layanan kesehatan|psikolog klinis/.test(
      j
    )
  ) {
    return withMaterial("dokter-kesmas", "SKB Dokter & Kesehatan Masyarakat");
  }
  // 7. Perawat
  if (/\bperawat\b|keperawatan/.test(j)) {
    return withMaterial("perawat", "SKB Perawat");
  }
  // 8. Bidan
  if (/\bbidan\b|kebidanan/.test(j)) {
    return withMaterial("bidan", "SKB Bidan");
  }
  // 9. Radiografer, Apoteker & Penunjang Medis
  if (
    /radiografer|apoteker|farmasi|laboratorium kesehatan|perekam medis|nutrisionis|\bgizi\b|fisioterapis|elektromedis|fisikawan medis|anestesi|transfusi darah|terapis gigi|teknisi gigi|okupasi terapis|operator laboratorium/.test(
      j
    )
  ) {
    return withMaterial("penunjang-medis", "SKB Radiografer, Apoteker & Penunjang Medis");
  }
  // 10. Statistisi & Analisis Data Ilmiah
  if (/statistisi|analis data ilmiah/.test(j)) {
    return withMaterial("statistisi", "SKB Statistisi & Asisten Statistisi");
  }
  // 10b. Pranata Laboratorium Pendidikan (Kemdiktisaintek) - spesifik sebelum Dosen
  if (/pranata laboratorium pendidikan|laboratorium pendidikan/.test(j)) {
    return withMaterial(
      "pranata-laboratorium-pendidikan",
      "SKB Pranata Laboratorium Pendidikan (Kemdiktisaintek)"
    );
  }
  // 11. Dosen, Widyaiswara & Pendidik Tinggi
  if (
    /dosen|widyaiswara|instruktur|teknologi pembelajaran|penilaian pendidikan|pengembang kurikulum|pemanfaatan ilmu pengetahuan|perekayasa/.test(
      j
    )
  ) {
    return withMaterial("dosen-pendidikan-tinggi", "SKB Dosen, Widyaiswara & Pendidik Tinggi");
  }
  // 12. Pranata Komputer, SPBE, Sandiman & TI
  if (
    /pranata komputer|informatika|sistem informasi|teknologi informasi|sandiman|siber|sistem intelijen/.test(
      j
    )
  ) {
    return withMaterial("pranata-komputer", "SKB Pranata Komputer & TI");
  }
  // 13. Analis & Pranata SDM Aparatur (ASDMA)
  if (/sumber daya manusia aparatur|sdm aparatur|konselor sdm|kompetensi asn|kepegawaian/.test(j)) {
    return withMaterial("sdm-aparatur", "SKB Analis & Pranata SDM Aparatur");
  }
  // 14. Pengawas Koperasi, Perdagangan & Bea Cukai
  if (
    /koperasi|perdagangan|bea cukai|kena cukai|impor|ekspor|penera|metrologi|kewirausahaan|standardisasi/.test(
      j
    )
  ) {
    return withMaterial(
      "koperasi-perdagangan-cukai",
      "SKB Pengawas Koperasi, Perdagangan & Bea Cukai"
    );
  }
  // 15. Penyuluh Pertanian, Perikanan, Kelautan & Medik Veteriner
  if (
    /pertanian|perikanan|kelautan|veteriner|akuakultur|ekosistem laut|kesehatan ikan|organisme pengganggu tumbuhan|benih tanaman|bibit ternak|mutu pakan|varietas tanaman|sumber daya air|\bkapal\b/.test(
      j
    )
  ) {
    return withMaterial(
      "pertanian-perikanan-veteriner",
      "SKB Pertanian, Perikanan & Medik Veteriner"
    );
  }
  // 16. Penyuluh KB (PLKB), Kependudukan & Sosial
  if (/keluarga berencana|kependudukan|pekerja sosial|penyuluh sosial|swadaya masyarakat/.test(j)) {
    return withMaterial("penyuluh-kb-sosial", "SKB Penyuluh KB (PLKB) & Sosial");
  }
  // 17. Arsiparis & Perpustakaan
  if (/arsiparis|kearsipan|pustakawan|perpustakaan/.test(j)) {
    return withMaterial("arsiparis", "SKB Arsiparis & Perpustakaan");
  }
  // 18. Pranata Humas, Protokol, Diplomat, Bahasa & Penerbitan
  if (
    /hubungan masyarakat|humas|keprotokolan|diplomat|kanselerai|penerjemah|\bbahasa\b|widyabasa|editor buku|ilustrator buku|buku elektronik|kerja sama/.test(
      j
    )
  ) {
    return withMaterial("pranata-humas", "SKB Pranata Humas, Protokol & Bahasa");
  }
  // 19. Analis Hukum, Perancang Peraturan & Kekayaan Intelektual
  if (
    /hukum|perancang|perundang|kekayaan intelektual|\bpaten\b|\bmerek\b|desain industri|perizinan/.test(
      j
    )
  ) {
    return withMaterial("analis-hukum", "SKB Analis Hukum & Perancang Peraturan");
  }
  // 20. Auditor, Pemeriksa BPK & Pengelola Keuangan / PBJ
  if (
    /auditor|^pemeriksa ahli|keuangan|\bapbn\b|akuntan|bendahara|anggaran|pajak|pengadaan barang|laksana barang/.test(
      j
    )
  ) {
    return withMaterial("auditor-keuangan", "SKB Auditor & Pengelola Keuangan");
  }
  // 21. Analis Kebijakan, Perencana, Pemerintahan & Intelijen
  if (/kebijakan|perencana|pemerintahan|intelijen/.test(j)) {
    return withMaterial("analis-kebijakan", "SKB Analis Kebijakan & Perencana");
  }
  // 22. Default Fallback: Penata Layanan Operasional & Administrasi Perkantoran (100% coverage)
  return withMaterial(
    "penata-layanan-administrasi",
    "SKB Penata Layanan Operasional & Administrasi"
  );
}

function sortEventsDefaultFirst(events: CasnEvent[]): CasnEvent[] {
  return [...events].sort((a, b) => {
    const aNat = a.nama_event.toLowerCase().includes("nasional") ? 0 : 1;
    const bNat = b.nama_event.toLowerCase().includes("nasional") ? 0 : 1;
    if (aNat !== bNat) return aNat - bNat;
    return a.nama_event.localeCompare(b.nama_event, "id");
  });
}

export async function getCasnEvents(): Promise<CasnEvent[]> {
  const fromGo = await fetchGoCasnJson<{ events?: CasnEvent[] }>("/api/casn/events");
  if (fromGo?.data && Array.isArray(fromGo.data.events) && fromGo.data.events.length > 0) {
    return fromGo.data.events;
  }

  const eventsCachePath = path.join(DISK_CACHE_DIR, "events.json");
  if (!globalForCasn.__casnEventsCache) {
    const disk = readJsonDisk<{ fetchedAt: number; events: CasnEvent[] }>(eventsCachePath);
    if (disk && Array.isArray(disk.events) && disk.events.length > 0) {
      globalForCasn.__casnEventsCache = disk;
    }
  }
  const cached = globalForCasn.__casnEventsCache;
  if (cached && Date.now() - cached.fetchedAt < EVENT_CACHE_TTL_MS) {
    return cached.events;
  }

  if (!globalForCasn.__casnEventsInFlight) {
    const req = (async () => {
      try {
        const res = await fetch(`${BKN_BASE}/event`, {
          headers: {
            Accept: "application/json",
            "User-Agent": "CPNSbisa-Formasi-Explorer/1.0",
          },
          signal: AbortSignal.timeout(10000),
          cache: "no-store",
        });
        if (!res.ok) throw new Error(`BKN event HTTP ${res.status}`);
        const json = (await res.json()) as { data?: CasnEvent[] };
        const list = Array.isArray(json.data) && json.data.length > 0 ? json.data : FALLBACK_EVENTS;
        const sorted = sortEventsDefaultFirst(list);
        const entry = { fetchedAt: Date.now(), events: sorted };
        globalForCasn.__casnEventsCache = entry;
        writeJsonDisk(eventsCachePath, entry);
        return sorted;
      } catch {
        if (cached) return cached.events;
        return FALLBACK_EVENTS;
      } finally {
        globalForCasn.__casnEventsInFlight = undefined;
      }
    })();

    globalForCasn.__casnEventsInFlight = req;
  }

  // Stale-While-Revalidate: return stale events immediately instead of blocking user on BKN API
  if (cached) {
    globalForCasn.__casnEventsInFlight.catch(() => {});
    return cached.events;
  }

  return globalForCasn.__casnEventsInFlight;
}

async function resolveAllowedEventId(eventId?: string | null): Promise<string> {
  const events = await getCasnEvents();
  if (eventId) {
    const match = events.find((e) => e.event_id === eventId);
    if (match) return match.event_id;
  }
  return events[0]?.event_id ?? FALLBACK_EVENTS[0].event_id;
}

export async function getEventDataset(requestedEventId?: string | null): Promise<CachedEventDataset> {
  const eventId = await resolveAllowedEventId(requestedEventId);
  const spfDiskPath = path.join(DISK_CACHE_DIR, `spf_${safeCacheName(eventId)}.json`);

  let existing = spfCache.get(eventId);
  if (!existing) {
    const diskRaw = readJsonDisk<{ fetchedAt: number; data: RawSpfRow[] }>(spfDiskPath);
    if (diskRaw && Array.isArray(diskRaw.data) && diskRaw.data.length > 0) {
      existing = buildEventDataset(eventId, diskRaw.data, diskRaw.fetchedAt);
      spfCache.set(eventId, existing);
    }
  }
  if (existing && Date.now() - existing.fetchedAt < SPF_CACHE_TTL_MS) {
    return existing;
  }

  const pending = spfInFlight.get(eventId);
  if (pending) {
    if (existing) return existing;
    return pending;
  }

  const task = (async () => {
    try {
      const res = await fetch(`${BKN_BASE}/spf/${encodeURIComponent(eventId)}`, {
        headers: {
          Accept: "application/json",
          "User-Agent": "CPNSbisa-Formasi-Explorer/1.0",
        },
        signal: AbortSignal.timeout(25000),
        cache: "no-store",
      });
      if (!res.ok) {
        throw new Error(`BKN SPF HTTP ${res.status}`);
      }
      const payload = (await res.json()) as { data?: RawSpfRow[] };
      const rawRows = Array.isArray(payload.data) ? payload.data : [];
      const fetchedAt = Date.now();
      const dataset = buildEventDataset(eventId, rawRows, fetchedAt);

      if (rawRows.length > 0) {
        writeJsonDisk(spfDiskPath, { fetchedAt, data: rawRows });
      }

      // Keep at most 4 cached events in RAM
      if (spfCache.size >= 4 && !spfCache.has(eventId)) {
        const oldestKey = spfCache.keys().next().value;
        if (oldestKey) spfCache.delete(oldestKey);
      }
      spfCache.set(eventId, dataset);
      return dataset;
    } catch (err) {
      if (existing) return existing;
      throw err;
    } finally {
      spfInFlight.delete(eventId);
    }
  })();

  spfInFlight.set(eventId, task);
  // Stale-While-Revalidate: serve stale/disk dataset immediately while refreshing in background
  if (existing) {
    task.catch(() => {});
    return existing;
  }
  return task;
}

function buildEventDataset(eventId: string, rawRows: RawSpfRow[], fetchedAt: number): CachedEventDataset {

      const persyaratanMap = new Map<string, CasnPersyaratan>();
      const byId = new Map<string, CompactFormasiRow>();
      const instansiAgg = new Map<string, { count: number; kebutuhan: number }>();
      const jenisFormasiAgg = new Map<string, number>();
      const groupPendidikanSet = new Set<string>();
      const jabatanSet = new Set<string>();
      const lokasiSet = new Set<string>();
      const pendidikanSet = new Set<string>();

      let totalKebutuhan = 0;
      const rows: CompactFormasiRow[] = new Array(rawRows.length);

      for (let i = 0; i < rawRows.length; i++) {
        const r = rawRows[i];
        const instansi = (r.instansi || "Instansi Pemerintah").trim();
        const namaJabatan = (r.nama_jabatan || "Jabatan CASN").trim();
        const lokasiFormasi = (r.lokasi_formasi || "-").trim();
        const jenisFormasi = (r.jenis_formasi || "UMUM").trim();
        const jenisPengadaan = (r.jenis_pengadaan || "CPNS").trim();
        const groupPendidikan = (r.group_pendidikan || "").trim();
        const namaPendidikan = (r.nama_pendidikan || "").trim();
        const jumlah = typeof r.jumlah === "number" && Number.isFinite(r.jumlah) ? r.jumlah : 1;

        totalKebutuhan += jumlah;

        // Deduplicate persyaratan text by id or hash key to keep VPS memory footprint small
        const pIds: string[] = [];
        if (Array.isArray(r.persyaratan)) {
          for (const p of r.persyaratan) {
            const nama = (p?.nama || "").trim();
            if (!nama) continue;
            const pid = (p.id || `${p.mandatory ?? 1}:${nama.slice(0, 64)}`).trim();
            if (!persyaratanMap.has(pid)) {
              persyaratanMap.set(pid, {
                id: pid,
                nama,
                mandatory: typeof p.mandatory === "number" ? p.mandatory : 1,
              });
            }
            pIds.push(pid);
          }
        }

        // Update facet indexes
        const prevInst = instansiAgg.get(instansi);
        if (prevInst) {
          prevInst.count += 1;
          prevInst.kebutuhan += jumlah;
        } else {
          instansiAgg.set(instansi, { count: 1, kebutuhan: jumlah });
        }

        jenisFormasiAgg.set(jenisFormasi, (jenisFormasiAgg.get(jenisFormasi) ?? 0) + 1);
        jabatanSet.add(namaJabatan);
        if (lokasiFormasi !== "-") lokasiSet.add(lokasiFormasi);

        if (groupPendidikan) {
          for (const g of groupPendidikan.split("|")) {
            const gt = g.trim();
            if (gt) groupPendidikanSet.add(gt);
          }
        }
        if (namaPendidikan) {
          for (const p of namaPendidikan.split("|")) {
            const pt = p.trim();
            if (pt) pendidikanSet.add(pt);
          }
        }

        const instLow = instansi.toLowerCase();
        const jabLow = namaJabatan.toLowerCase();
        const lokLow = lokasiFormasi.toLowerCase();
        const jfLow = jenisFormasi.toLowerCase();
        const pendLow = namaPendidikan.toLowerCase();
        const gpLow = groupPendidikan.toLowerCase();

        const compact: CompactFormasiRow = {
          id: r.id,
          eventId: r.event_id || eventId,
          namaEvent: (r.nama_event || "").trim(),
          instansi,
          jenisPengadaan,
          jenisFormasi,
          jabatanKode: (r.jabatan_kode || "").trim(),
          namaJabatan,
          groupPendidikan,
          namaPendidikan,
          lokasiFormasi,
          isDisabilitas: r.is_disabilitas === "1" || r.is_disabilitas === 1,
          isButuhStr: r.is_butuh_str === "1" || r.is_butuh_str === 1,
          jumlah,
          usiaMin: typeof r.usia_min === "number" ? r.usia_min : null,
          usiaMax: typeof r.usia_max === "number" ? r.usia_max : null,
          jobdesc: (r.jobdesc || "").trim(),
          penghasilanMin: typeof r.penghasilan_min === "number" ? r.penghasilan_min : null,
          penghasilanMax: typeof r.penghasilan_max === "number" ? r.penghasilan_max : null,
          persyaratanIds: pIds,
          _instansi: instLow,
          _jabatan: jabLow,
          _lokasi: lokLow,
          _jenisFormasi: jfLow,
          _pendidikan: pendLow,
          _groupPendidikan: gpLow,
          _search: `${jabLow} ${instLow} ${lokLow} ${pendLow}`,
        };

        rows[i] = compact;
        byId.set(compact.id, compact);
      }

      const instansiKuotaByName = new Map<string, number>();
      const instansiFacets: InstansiFacet[] = Array.from(instansiAgg.entries())
        .map(([name, agg]) => {
          instansiKuotaByName.set(name, agg.kebutuhan);
          const snap = buildInstansiPelamarSnapshot(name, agg.kebutuhan, eventId);
          return {
            name,
            count: agg.count,
            kebutuhan: agg.kebutuhan,
            abbr: makeInstansiAbbr(name),
            ...(snap
              ? {
                  bknLabel: snap.bknLabel,
                  pelamar: snap.pelamar,
                  submit: snap.submit,
                  submitPct: snap.submitPct,
                  pelamarRank: snap.rank,
                  pelamarPerKuota: snap.pelamarPerKuota,
                  submitPerKuota: snap.submitPerKuota,
                }
              : {}),
          };
        })
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, "id"));

      const jenisFormasiFacets = Array.from(jenisFormasiAgg.entries())
        .map(([name, count]) => ({ name, count }))
        .sort((a, b) => b.count - a.count);

      const jabatanList = Array.from(jabatanSet).sort((a, b) => a.localeCompare(b, "id"));
      const lokasiList = Array.from(lokasiSet).sort((a, b) => a.localeCompare(b, "id"));
      const pendidikanList = Array.from(pendidikanSet).sort((a, b) => a.localeCompare(b, "id"));
      const groupPendidikanList = Array.from(groupPendidikanSet).sort((a, b) =>
        a.localeCompare(b, "id")
      );

      const dataset: CachedEventDataset = {
        eventId,
        fetchedAt,
        rows,
        byId,
        instansiKuotaByName,
        persyaratanMap,
        facets: {
          totalRows: rows.length,
          totalKebutuhan,
          instansi: instansiFacets,
          jenisFormasi: jenisFormasiFacets,
          groupPendidikan: groupPendidikanList,
          jabatanCount: jabatanList.length,
          lokasiCount: lokasiList.length,
          pendidikanCount: pendidikanList.length,
        },
        jabatanList,
        lokasiList,
        pendidikanList,
      };
      return dataset;
}

export interface QueryFormasiParams {
  eventId?: string | null;
  instansi?: string | null;
  jabatan?: string | null;
  lokasi?: string | null;
  jenisFormasi?: string | null;
  skbMode?: string | null;
  pendidikan?: string | null;
  jenjang?: string | null;
  q?: string | null;
  sort?: string | null;
  ids?: string[] | null;
  page?: number;
  limit?: number;
  includeFacets?: boolean;
}

export async function queryCasnFormasi(params: QueryFormasiParams) {
  if (process.env.GO_API_BASE_URL) {
    const qs = new URLSearchParams();
    if (params.eventId) qs.set("eventId", params.eventId);
    if (params.instansi) qs.set("instansi", params.instansi);
    if (params.jabatan) qs.set("jabatan", params.jabatan);
    if (params.lokasi) qs.set("lokasi", params.lokasi);
    if (params.jenisFormasi) qs.set("jenisFormasi", params.jenisFormasi);
    if (params.skbMode) qs.set("skbMode", params.skbMode);
    if (params.pendidikan) qs.set("pendidikan", params.pendidikan);
    if (params.jenjang) qs.set("jenjang", params.jenjang);
    if (params.q) qs.set("q", params.q);
    if (params.sort) qs.set("sort", params.sort);
    if (params.ids && params.ids.length > 0) qs.set("ids", params.ids.join(","));
    if (params.page) qs.set("page", String(params.page));
    if (params.limit) qs.set("limit", String(params.limit));
    if (params.includeFacets) qs.set("includeFacets", "1");
    const fromGo = await fetchGoCasnJson<{
      eventId: string;
      fetchedAt: number;
      total: number;
      totalKebutuhan: number;
      page: number;
      limit: number;
      hasMore: boolean;
      items: FormasiSummaryItem[];
      facets?: EventFacets;
    }>(`/api/casn/formasi?${qs.toString()}`);
    if (fromGo?.data) return fromGo.data;
  }

  const dataset = await getEventDataset(params.eventId);

  const instQ = (params.instansi || "").trim().toLowerCase();
  const jabQ = (params.jabatan || "").trim().toLowerCase();
  const lokQ = (params.lokasi || "").trim().toLowerCase();
  const jfQ = (params.jenisFormasi || "").trim().toLowerCase();
  const skbQ = (params.skbMode || "").trim().toLowerCase();
  const pendQ = (params.pendidikan || "").trim().toLowerCase();
  const jenjQ = (params.jenjang || "").trim().toLowerCase();
  const freeQ = (params.q || "").trim().toLowerCase();
  const idSet = params.ids && params.ids.length > 0 ? new Set(params.ids) : null;

  const sort = (params.sort || "default").toLowerCase();
  const hasFilters = Boolean(
    idSet || instQ || jfQ || skbQ || jabQ || lokQ || pendQ || jenjQ || freeQ
  );
  const limit = Math.min(50, Math.max(1, Number.isFinite(params.limit) ? Math.floor(params.limit!) : 20));
  const page = Math.min(100_000, Math.max(1, Number.isFinite(params.page) ? Math.floor(params.page!) : 1));
  const start = (page - 1) * limit;

  let total = 0;
  let totalKebutuhan = 0;
  let slice: CompactFormasiRow[];

  if (!hasFilters && sort === "default") {
    total = dataset.rows.length;
    totalKebutuhan = dataset.facets.totalKebutuhan;
    slice = dataset.rows.slice(start, start + limit);
  } else {
    const filtered: CompactFormasiRow[] = [];
    for (let i = 0; i < dataset.rows.length; i++) {
      const r = dataset.rows[i];
      if (idSet && !idSet.has(r.id)) continue;
      if (instQ && r._instansi !== instQ) continue;
      if (jfQ && r._jenisFormasi !== jfQ) continue;
      if (skbQ && !matchesSkbModeFilter(r.instansi, skbQ, dataset.eventId)) continue;
      if (jabQ && !r._jabatan.includes(jabQ)) continue;
      if (lokQ && !r._lokasi.includes(lokQ)) continue;
      if (pendQ && !r._pendidikan.includes(pendQ)) continue;
      if (jenjQ && !r._groupPendidikan.includes(jenjQ)) continue;
      if (freeQ && !r._search.includes(freeQ)) continue;

      filtered.push(r);
      totalKebutuhan += r.jumlah;
    }

    if (sort === "kuota_desc") {
      filtered.sort((a, b) => b.jumlah - a.jumlah);
    } else if (sort === "gaji_desc") {
      filtered.sort((a, b) => (b.penghasilanMax ?? 0) - (a.penghasilanMax ?? 0));
    } else if (sort === "jabatan_asc") {
      filtered.sort((a, b) => a.namaJabatan.localeCompare(b.namaJabatan, "id"));
    } else if (sort === "ketat_asc" || sort === "pelamar_desc") {
      const facetByInst = new Map(dataset.facets.instansi.map((f) => [f.name, f]));
      if (sort === "ketat_asc") {
        filtered.sort((a, b) => {
          const ra = facetByInst.get(a.instansi)?.pelamarPerKuota ?? Number.MAX_SAFE_INTEGER;
          const rb = facetByInst.get(b.instansi)?.pelamarPerKuota ?? Number.MAX_SAFE_INTEGER;
          if (ra !== rb) return ra - rb;
          return b.jumlah - a.jumlah;
        });
      } else {
        filtered.sort((a, b) => {
          const pa = facetByInst.get(a.instansi)?.pelamar ?? -1;
          const pb = facetByInst.get(b.instansi)?.pelamar ?? -1;
          if (pa !== pb) return pb - pa;
          return b.jumlah - a.jumlah;
        });
      }
    }

    total = filtered.length;
    slice = filtered.slice(start, start + limit);
  }

  const items: FormasiSummaryItem[] = slice.map((r) => ({
    id: r.id,
    eventId: r.eventId,
    namaEvent: r.namaEvent,
    instansi: r.instansi,
    jenisPengadaan: r.jenisPengadaan,
    jenisFormasi: r.jenisFormasi,
    namaJabatan: r.namaJabatan,
    lokasiFormasi: r.lokasiFormasi,
    jumlah: r.jumlah,
    penghasilanMin: r.penghasilanMin,
    penghasilanMax: r.penghasilanMax,
    usiaMin: r.usiaMin,
    usiaMax: r.usiaMax,
    isDisabilitas: r.isDisabilitas,
  }));

  return {
    eventId: dataset.eventId,
    fetchedAt: dataset.fetchedAt,
    total,
    totalKebutuhan,
    page,
    limit,
    hasMore: start + slice.length < total,
    items,
    facets: params.includeFacets ? dataset.facets : undefined,
  };
}

export async function suggestCasnField(
  eventId: string | null,
  field: "jabatan" | "lokasi" | "pendidikan",
  query: string
): Promise<string[]> {
  const dataset = await getEventDataset(eventId);
  const source =
    field === "jabatan"
      ? dataset.jabatanList
      : field === "lokasi"
        ? dataset.lokasiList
        : dataset.pendidikanList;

  const q = query.trim().toLowerCase();
  if (!q) return source.slice(0, 40);

  const starts: string[] = [];
  const contains: string[] = [];
  for (let i = 0; i < source.length; i++) {
    const item = source[i];
    const low = item.toLowerCase();
    if (low.startsWith(q)) {
      starts.push(item);
      if (starts.length >= 40) break;
    } else if (low.includes(q) && contains.length < 40) {
      contains.push(item);
    }
  }
  return [...starts, ...contains].slice(0, 40);
}

export async function getCasnFormasiDetail(
  eventId: string | null,
  id: string
): Promise<FormasiDetailItem | null> {
  if (process.env.GO_API_BASE_URL) {
    const qs = eventId ? `?eventId=${encodeURIComponent(eventId)}` : "";
    const fromGo = await fetchGoCasnJson<{ detail?: FormasiDetailItem }>(
      `/api/casn/formasi/${encodeURIComponent(id)}${qs}`
    );
    if (fromGo) {
      if (fromGo.status === 404 || fromGo.status === 400) return null;
      if (fromGo.data?.detail) return fromGo.data.detail;
    }
  }

  const dataset = await getEventDataset(eventId);
  const r = dataset.byId.get(id);
  if (!r) return null;

  const persyaratan: CasnPersyaratan[] = [];
  for (const pid of r.persyaratanIds) {
    const p = dataset.persyaratanMap.get(pid);
    if (p) persyaratan.push(p);
  }

  const pendidikanList = r.namaPendidikan
    ? r.namaPendidikan
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const lokasiParts = r.lokasiFormasi
    ? r.lokasiFormasi
        .split("|")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];

  const rec = matchRecommendedSkb(r.namaJabatan);

  return {
    id: r.id,
    eventId: r.eventId,
    namaEvent: r.namaEvent,
    instansi: r.instansi,
    jenisPengadaan: r.jenisPengadaan,
    jenisFormasi: r.jenisFormasi,
    jabatanKode: r.jabatanKode,
    namaJabatan: r.namaJabatan,
    groupPendidikan: r.groupPendidikan,
    pendidikanList,
    lokasiFormasi: r.lokasiFormasi,
    lokasiParts,
    jumlah: r.jumlah,
    penghasilanMin: r.penghasilanMin,
    penghasilanMax: r.penghasilanMax,
    usiaMin: r.usiaMin,
    usiaMax: r.usiaMax,
    isDisabilitas: r.isDisabilitas,
    isButuhStr: r.isButuhStr,
    jobdesc: r.jobdesc,
    persyaratan,
    recommendedSkbSlug: rec.slug,
    recommendedSkbLabel: rec.label,
    recommendedMaterialSlug: rec.materialSlug,
    instansiPelamar: buildInstansiPelamarSnapshot(
      r.instansi,
      dataset.instansiKuotaByName.get(r.instansi) ?? r.jumlah,
      dataset.eventId
    ),
  };
}

export interface CasnFormasiStats {
  eventId: string;
  namaEvent: string;
  totalFormasi: number;
  totalKebutuhan: number;
  instansiCount: number;
  avgSalaryMax: number | null;
  highestSalaryMax: number | null;
  topSalaryPositions: Array<{
    id: string;
    namaJabatan: string;
    instansi: string;
    jenisPengadaan: string;
    jenisFormasi: string;
    penghasilanMin: number | null;
    penghasilanMax: number;
    jumlah: number;
  }>;
  topInstansiByQuota: Array<{
    name: string;
    abbr: string;
    formasiCount: number;
    kebutuhan: number;
    avgSalaryMax: number | null;
  }>;
  topPendidikan: Array<{
    name: string;
    formasiCount: number;
    kebutuhan: number;
  }>;
  jenisFormasiDist: Array<{
    name: string;
    formasiCount: number;
    kebutuhan: number;
  }>;
  pelamarSnapshot: {
    asOf: string;
    source: string;
    totalPelamar: number;
    totalSubmit: number;
    submitPct: number;
    rows: Array<{
      rank: number;
      name: string;
      bknLabel: string;
      formasiCount: number;
      kebutuhan: number;
      pelamar: number;
      submit: number;
      submitPct: number;
      pelamarPerKuota: number;
      submitPerKuota: number;
    }>;
  } | null;
}

export async function getCasnFormasiStats(
  requestedEventId?: string | null
): Promise<CasnFormasiStats> {
  if (process.env.GO_API_BASE_URL) {
    const qs = requestedEventId ? `?eventId=${encodeURIComponent(requestedEventId)}` : "";
    const fromGo = await fetchGoCasnJson<CasnFormasiStats>(`/api/casn/stats${qs}`);
    if (fromGo?.data) return fromGo.data;
  }

  const dataset = await getEventDataset(requestedEventId);

  let salarySum = 0;
  let salaryCount = 0;
  let highestSalaryMax: number | null = null;

  // Deduplicate top salary rows by instansi + jabatan so diverse positions appear
  const bestSalaryByKey = new Map<
    string,
    {
      id: string;
      namaJabatan: string;
      instansi: string;
      jenisPengadaan: string;
      jenisFormasi: string;
      penghasilanMin: number | null;
      penghasilanMax: number;
      jumlah: number;
    }
  >();

  const instAgg = new Map<
    string,
    { formasiCount: number; kebutuhan: number; salSum: number; salCnt: number }
  >();
  const pendAgg = new Map<string, { formasiCount: number; kebutuhan: number }>();
  const jfAgg = new Map<string, { formasiCount: number; kebutuhan: number }>();

  for (let i = 0; i < dataset.rows.length; i++) {
    const r = dataset.rows[i];
    const salMax = r.penghasilanMax && r.penghasilanMax > 0 ? r.penghasilanMax : null;

    if (salMax) {
      salarySum += salMax;
      salaryCount += 1;
      if (highestSalaryMax === null || salMax > highestSalaryMax) {
        highestSalaryMax = salMax;
      }

      const key = `${r.instansi}::${r.namaJabatan}`;
      const existing = bestSalaryByKey.get(key);
      if (!existing) {
        bestSalaryByKey.set(key, {
          id: r.id,
          namaJabatan: r.namaJabatan,
          instansi: r.instansi,
          jenisPengadaan: r.jenisPengadaan,
          jenisFormasi: r.jenisFormasi,
          penghasilanMin: r.penghasilanMin,
          penghasilanMax: salMax,
          jumlah: r.jumlah,
        });
      } else {
        existing.jumlah += r.jumlah;
        if (salMax > existing.penghasilanMax) {
          existing.penghasilanMax = salMax;
          existing.penghasilanMin = r.penghasilanMin;
        }
      }
    }

    // Instansi stats
    const ia = instAgg.get(r.instansi);
    if (ia) {
      ia.formasiCount += 1;
      ia.kebutuhan += r.jumlah;
      if (salMax) {
        ia.salSum += salMax;
        ia.salCnt += 1;
      }
    } else {
      instAgg.set(r.instansi, {
        formasiCount: 1,
        kebutuhan: r.jumlah,
        salSum: salMax ?? 0,
        salCnt: salMax ? 1 : 0,
      });
    }

    // Jenis formasi distribution
    const jfa = jfAgg.get(r.jenisFormasi);
    if (jfa) {
      jfa.formasiCount += 1;
      jfa.kebutuhan += r.jumlah;
    } else {
      jfAgg.set(r.jenisFormasi, { formasiCount: 1, kebutuhan: r.jumlah });
    }

    // Top pendidikan counts
    if (r.namaPendidikan) {
      const seenPend = new Set<string>();
      for (const rawP of r.namaPendidikan.split("|")) {
        const pt = rawP.trim();
        if (!pt || seenPend.has(pt)) continue;
        seenPend.add(pt);
        const pa = pendAgg.get(pt);
        if (pa) {
          pa.formasiCount += 1;
          pa.kebutuhan += r.jumlah;
        } else {
          pendAgg.set(pt, { formasiCount: 1, kebutuhan: r.jumlah });
        }
      }
    }
  }

  const topSalaryPositions = Array.from(bestSalaryByKey.values())
    .sort((a, b) => b.penghasilanMax - a.penghasilanMax || b.jumlah - a.jumlah)
    .slice(0, 15);

  const topInstansiByQuota = Array.from(instAgg.entries())
    .map(([name, agg]) => ({
      name,
      abbr: makeInstansiAbbr(name),
      formasiCount: agg.formasiCount,
      kebutuhan: agg.kebutuhan,
      avgSalaryMax: agg.salCnt > 0 ? Math.round(agg.salSum / agg.salCnt) : null,
    }))
    .sort((a, b) => b.kebutuhan - a.kebutuhan)
    .slice(0, 12);

  const topPendidikan = Array.from(pendAgg.entries())
    .map(([name, agg]) => ({ name, ...agg }))
    .sort((a, b) => b.formasiCount - a.formasiCount)
    .slice(0, 15);

  const jenisFormasiDist = Array.from(jfAgg.entries())
    .map(([name, agg]) => ({ name, ...agg }))
    .sort((a, b) => b.kebutuhan - a.kebutuhan);

  let pelamarSnapshot: CasnFormasiStats["pelamarSnapshot"] = null;
  if (isCasnNasional2026Event(dataset.eventId)) {
    const rows = dataset.facets.instansi
      .filter(
        (f): f is InstansiFacet & {
          bknLabel: string;
          pelamar: number;
          submit: number;
          submitPct: number;
          pelamarRank: number;
          pelamarPerKuota: number;
          submitPerKuota: number;
        } => typeof f.pelamar === "number" && typeof f.submit === "number" && typeof f.pelamarRank === "number"
      )
      .map((f) => ({
        rank: f.pelamarRank,
        name: f.name,
        bknLabel: f.bknLabel,
        formasiCount: f.count,
        kebutuhan: f.kebutuhan,
        pelamar: f.pelamar,
        submit: f.submit,
        submitPct: f.submitPct,
        pelamarPerKuota: f.pelamarPerKuota,
        submitPerKuota: f.submitPerKuota,
      }))
      .sort((a, b) => a.rank - b.rank);

    if (rows.length > 0) {
      pelamarSnapshot = {
        asOf: BKN_PELAMAR_2026_TOTALS.asOf,
        source: BKN_PELAMAR_2026_TOTALS.source,
        totalPelamar: BKN_PELAMAR_2026_TOTALS.totalPelamar,
        totalSubmit: BKN_PELAMAR_2026_TOTALS.totalSubmit,
        submitPct: BKN_PELAMAR_2026_TOTALS.submitPct,
        rows,
      };
    }
  }

  return {
    eventId: dataset.eventId,
    namaEvent: dataset.rows[0]?.namaEvent || "Seleksi CASN 2026",
    totalFormasi: dataset.facets.totalRows,
    totalKebutuhan: dataset.facets.totalKebutuhan,
    instansiCount: dataset.facets.instansi.length,
    avgSalaryMax: salaryCount > 0 ? Math.round(salarySum / salaryCount) : null,
    highestSalaryMax,
    topSalaryPositions,
    topInstansiByQuota,
    topPendidikan,
    jenisFormasiDist,
    pelamarSnapshot,
  };
}

export interface CasnMajorOpportunity {
  eventId: string;
  namaEvent: string;
  jurusan: string;
  totalFormasi: number;
  totalKebutuhan: number;
  instansiCount: number;
  highestSalaryMax: number | null;
  avgSalaryMax: number | null;
  highestSalarySample: {
    id: string;
    namaJabatan: string;
    instansi: string;
    lokasiFormasi: string;
    penghasilanMin: number | null;
    penghasilanMax: number | null;
    jumlah: number;
  } | null;
  topInstansi: Array<{
    name: string;
    abbr: string;
    formasiCount: number;
    kebutuhan: number;
  }>;
  topFormasi: Array<{
    id: string;
    namaJabatan: string;
    instansi: string;
    lokasiFormasi: string;
    jenisFormasi: string;
    jumlah: number;
    penghasilanMin: number | null;
    penghasilanMax: number | null;
  }>;
}

export async function getCasnMajorOpportunity(
  jurusanRaw: string,
  requestedEventId?: string | null
): Promise<CasnMajorOpportunity> {
  if (process.env.GO_API_BASE_URL && jurusanRaw.trim().length >= 2) {
    const qs = new URLSearchParams({ jurusan: jurusanRaw.trim() });
    if (requestedEventId) qs.set("event", requestedEventId);
    const fromGo = await fetchGoCasnJson<CasnMajorOpportunity>(`/api/casn/peluang?${qs.toString()}`);
    if (fromGo?.data) return fromGo.data;
  }

  const dataset = await getEventDataset(requestedEventId);
  const jurusan = jurusanRaw.trim();
  const needle = jurusan.toLowerCase();

  let totalFormasi = 0;
  let totalKebutuhan = 0;
  let highestSalaryMax: number | null = null;
  let salarySum = 0;
  let salaryCnt = 0;
  let highestSalarySample: CasnMajorOpportunity["highestSalarySample"] = null;

  const instAgg = new Map<string, { formasiCount: number; kebutuhan: number }>();
  const matchedRows: CompactFormasiRow[] = [];

  if (needle.length >= 2) {
    for (const r of dataset.rows) {
      if (!r._pendidikan.includes(needle)) continue;
      totalFormasi += 1;
      totalKebutuhan += r.jumlah;
      matchedRows.push(r);

      const salMax = r.penghasilanMax && r.penghasilanMax > 0 ? r.penghasilanMax : null;
      if (salMax) {
        salarySum += salMax;
        salaryCnt += 1;
        if (highestSalaryMax === null || salMax > highestSalaryMax) {
          highestSalaryMax = salMax;
          highestSalarySample = {
            id: r.id,
            namaJabatan: r.namaJabatan,
            instansi: r.instansi,
            lokasiFormasi: r.lokasiFormasi,
            penghasilanMin: r.penghasilanMin,
            penghasilanMax: r.penghasilanMax,
            jumlah: r.jumlah,
          };
        }
      }

      const ia = instAgg.get(r.instansi);
      if (ia) {
        ia.formasiCount += 1;
        ia.kebutuhan += r.jumlah;
      } else {
        instAgg.set(r.instansi, { formasiCount: 1, kebutuhan: r.jumlah });
      }
    }
  }

  const topInstansi = Array.from(instAgg.entries())
    .map(([name, agg]) => ({
      name,
      abbr: makeInstansiAbbr(name),
      ...agg,
    }))
    .sort((a, b) => b.kebutuhan - a.kebutuhan || b.formasiCount - a.formasiCount)
    .slice(0, 6);

  const topFormasi = matchedRows
    .sort((a, b) => (b.penghasilanMax ?? 0) - (a.penghasilanMax ?? 0) || b.jumlah - a.jumlah)
    .slice(0, 8)
    .map((r) => ({
      id: r.id,
      namaJabatan: r.namaJabatan,
      instansi: r.instansi,
      lokasiFormasi: r.lokasiFormasi,
      jenisFormasi: r.jenisFormasi,
      jumlah: r.jumlah,
      penghasilanMin: r.penghasilanMin,
      penghasilanMax: r.penghasilanMax,
    }));

  return {
    eventId: dataset.eventId,
    namaEvent: dataset.rows[0]?.namaEvent || "Seleksi CASN 2026",
    jurusan,
    totalFormasi,
    totalKebutuhan,
    instansiCount: instAgg.size,
    highestSalaryMax,
    avgSalaryMax: salaryCnt > 0 ? Math.round(salarySum / salaryCnt) : null,
    highestSalarySample,
    topInstansi,
    topFormasi,
  };
}

function trimJobdescSnippet(raw: string): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  if (clean.length <= 220) return clean;
  return `${clean.slice(0, 217).trimEnd()}...`;
}

export async function getBknJabatanCatalog(): Promise<BknJabatanCatalogItem[]> {
  if (process.env.GO_API_BASE_URL) {
    const fromGo = await fetchGoCasnJson<{ items?: BknJabatanCatalogItem[] }>("/api/casn/jabatan-catalog");
    if (fromGo?.data && Array.isArray(fromGo.data.items) && fromGo.data.items.length > 0) {
      return fromGo.data.items;
    }
  }

  const cached = globalForCasn.__casnJabatanCatalogCache;
  if (cached && Date.now() - cached.fetchedAt < SPF_CACHE_TTL_MS && cached.items.length > 0) {
    return cached.items;
  }

  try {
    const events = await getCasnEvents();
    const datasets = await Promise.all(
      events.map((ev) => getEventDataset(ev.event_id).catch(() => null))
    );

    const byJabatan = new Map<
      string,
      {
        namaJabatan: string;
        totalKuota: number;
        formasiRows: number;
        instansiSet: Set<string>;
        jobdescSnippet: string;
      }
    >();

    for (const ds of datasets) {
      if (!ds) continue;
      for (let i = 0; i < ds.rows.length; i++) {
        const r = ds.rows[i];
        const name = r.namaJabatan.trim();
        if (!name || name === "-") continue;
        const key = name.toLowerCase();
        const existing = byJabatan.get(key);
        if (existing) {
          existing.totalKuota += r.jumlah;
          existing.formasiRows += 1;
          if (r.instansi && r.instansi !== "-") existing.instansiSet.add(r.instansi);
          if (!existing.jobdescSnippet && r.jobdesc) {
            existing.jobdescSnippet = trimJobdescSnippet(r.jobdesc);
          }
        } else {
          const instansiSet = new Set<string>();
          if (r.instansi && r.instansi !== "-") instansiSet.add(r.instansi);
          byJabatan.set(key, {
            namaJabatan: name,
            totalKuota: r.jumlah,
            formasiRows: 1,
            instansiSet,
            jobdescSnippet: r.jobdesc ? trimJobdescSnippet(r.jobdesc) : "",
          });
        }
      }
    }

    const items: BknJabatanCatalogItem[] = Array.from(byJabatan.values())
      .map((entry) => {
        const rec = matchRecommendedSkb(entry.namaJabatan);
        return {
          namaJabatan: entry.namaJabatan,
          totalKuota: entry.totalKuota,
          formasiRows: entry.formasiRows,
          instansiCount: entry.instansiSet.size,
          sampleInstansi: Array.from(entry.instansiSet).slice(0, 3),
          jobdescSnippet: entry.jobdescSnippet,
          recommendedSkbSlug: rec.slug,
          recommendedSkbLabel: rec.label,
          materialSlug: rec.materialSlug,
        };
      })
      .sort(
        (a, b) =>
          b.totalKuota - a.totalKuota ||
          b.instansiCount - a.instansiCount ||
          a.namaJabatan.localeCompare(b.namaJabatan, "id")
      );

    if (items.length > 0) {
      globalForCasn.__casnJabatanCatalogCache = { fetchedAt: Date.now(), items };
    }
    return items;
  } catch {
    return cached?.items ?? [];
  }
}

export interface LowCompetitionFormasiItem {
  id: string;
  instansi: string;
  namaJabatan: string;
  lokasiFormasi: string;
  jenisFormasi: string;
  namaPendidikan: string;
  jumlah: number;
  penghasilanMin: number | null;
  penghasilanMax: number | null;
  isDisabilitas: boolean;
  instansiPelamar: number | null;
  instansiSubmit: number | null;
  pelamarPerKuota: number | null;
  submitPerKuota: number | null;
  tier: "Sangat Longgar" | "Longgar" | "Menengah" | "Ketat" | "Belum Rilis BKN";
}

export interface LowCompetitionResult {
  eventId: string;
  namaEvent: string;
  jurusan: string;
  jenis: string;
  sort: string;
  asOf: string;
  totalMatched: number;
  totalKebutuhan: number;
  trackedInstansiMatched: number;
  items: LowCompetitionFormasiItem[];
}

export async function getCasnLowCompetitionOpportunities(params: {
  jurusan?: string | null;
  jenis?: string | null;
  skbMode?: string | null;
  sort?: string | null;
  limit?: number;
  eventId?: string | null;
}): Promise<LowCompetitionResult> {
  if (process.env.GO_API_BASE_URL) {
    const qs = new URLSearchParams();
    if (params.jurusan) qs.set("jurusan", params.jurusan);
    if (params.jenis) qs.set("jenis", params.jenis);
    if (params.skbMode) qs.set("skbMode", params.skbMode);
    if (params.sort) qs.set("sort", params.sort);
    if (params.limit) qs.set("limit", String(params.limit));
    const fromGo = await fetchGoCasnJson<LowCompetitionResult>(`/api/casn/formasi-sepi?${qs.toString()}`);
    if (fromGo?.data) return fromGo.data;
  }

  const dataset = await getEventDataset(params.eventId);
  const jurusan = (params.jurusan || "").trim();
  const needle = jurusan.toLowerCase();
  const jenis = (params.jenis || "semua").trim().toLowerCase();
  const skbMode = (params.skbMode || "").trim().toLowerCase();
  const sort = (params.sort || "peluang").trim().toLowerCase();
  const limit = Math.min(30, Math.max(5, params.limit ?? 20));

  const facetByInst = new Map(dataset.facets.instansi.map((f) => [f.name, f]));

  const matched: LowCompetitionFormasiItem[] = [];
  let totalKebutuhan = 0;
  let trackedInstansiMatched = 0;

  for (let i = 0; i < dataset.rows.length; i++) {
    const r = dataset.rows[i];
    if (needle.length >= 2 && !r._pendidikan.includes(needle) && !r._jabatan.includes(needle)) {
      continue;
    }
    if (skbMode && !matchesSkbModeFilter(r.instansi, skbMode, dataset.eventId)) {
      continue;
    }
    if (jenis !== "semua") {
      if (jenis === "disabilitas") {
        if (!r.isDisabilitas && !r._jenisFormasi.includes("disabilitas")) continue;
      } else if (jenis === "cumlaude") {
        if (!r._jenisFormasi.includes("cumlaude") && !r._jenisFormasi.includes("lulusan terbaik")) continue;
      } else if (jenis === "papua") {
        if (!r._jenisFormasi.includes("papua")) continue;
      } else if (jenis === "umum") {
        if (!r._jenisFormasi.includes("umum")) continue;
      }
    }

    const instFacet = facetByInst.get(r.instansi);
    const pelamar = instFacet?.pelamar ?? null;
    const submit = instFacet?.submit ?? null;
    const pelamarPerKuota = instFacet?.pelamarPerKuota ?? null;
    const submitPerKuota = instFacet?.submitPerKuota ?? null;

    if (pelamarPerKuota !== null) trackedInstansiMatched += 1;
    totalKebutuhan += r.jumlah;

    let tier: LowCompetitionFormasiItem["tier"] = "Belum Rilis BKN";
    if (pelamarPerKuota !== null) {
      if (pelamarPerKuota <= 10) tier = "Sangat Longgar";
      else if (pelamarPerKuota <= 25) tier = "Longgar";
      else if (pelamarPerKuota <= 60) tier = "Menengah";
      else tier = "Ketat";
    }

    matched.push({
      id: r.id,
      instansi: r.instansi,
      namaJabatan: r.namaJabatan,
      lokasiFormasi: r.lokasiFormasi,
      jenisFormasi: r.jenisFormasi,
      namaPendidikan: r.namaPendidikan,
      jumlah: r.jumlah,
      penghasilanMin: r.penghasilanMin,
      penghasilanMax: r.penghasilanMax,
      isDisabilitas: r.isDisabilitas,
      instansiPelamar: pelamar,
      instansiSubmit: submit,
      pelamarPerKuota,
      submitPerKuota,
      tier,
    });
  }

  if (sort === "kuota") {
    matched.sort((a, b) => b.jumlah - a.jumlah || (a.pelamarPerKuota ?? 99999) - (b.pelamarPerKuota ?? 99999));
  } else if (sort === "gaji") {
    matched.sort((a, b) => (b.penghasilanMax ?? 0) - (a.penghasilanMax ?? 0) || b.jumlah - a.jumlah);
  } else {
    // Default "peluang": prioritize tracked BKN instansi with lowest pelamarPerKuota, then highest formasi kuota
    matched.sort((a, b) => {
      const ra = a.pelamarPerKuota ?? Number.MAX_SAFE_INTEGER;
      const rb = b.pelamarPerKuota ?? Number.MAX_SAFE_INTEGER;
      if (ra !== rb) return ra - rb;
      return b.jumlah - a.jumlah || (b.penghasilanMax ?? 0) - (a.penghasilanMax ?? 0);
    });
  }

  return {
    eventId: dataset.eventId,
    namaEvent: dataset.rows[0]?.namaEvent || "Seleksi CASN 2026",
    jurusan,
    jenis,
    sort,
    asOf: BKN_PELAMAR_2026_TOTALS.shortAsOf,
    totalMatched: matched.length,
    totalKebutuhan,
    trackedInstansiMatched,
    items: matched.slice(0, limit),
  };
}

export interface CasnQuadrantItem {
  canonicalInstansi: string;
  shortName: string;
  slug: string;
  logoPath: string | null;
  category: string;
  pelamarRank: number;
  pelamar: number;
  submit: number;
  submitPct: number;
  totalKuota: number;
  totalFormasi: number;
  pelamarPerKuota: number;
  submitPerKuota: number;
  avgSalaryMax: number;
  highestSalaryMax: number;
  lowestSalaryMin: number | null;
  topJabatan: string;
  // Jurusan-filtered metrics (equals overall when jurusan is empty)
  matchesJurusan: boolean;
  matchedFormasiCount: number;
  matchedKuota: number;
  matchedAvgSalaryMax: number;
  matchedHighestSalaryMax: number;
  matchedTopJabatan: string;
  // Official 2026 SKB profile
  skbMode: SkbMode;
  skbShortBadge: string;
  skbHeadline: string;
  hasDisqualifyingStage: boolean;
}

export interface CasnQuadrantResult {
  eventId: string;
  asOf: string;
  jurusan: string;
  totalInstansi: number;
  matchedInstansiCount: number;
  medianRatio: number;
  medianAvgSalary: number;
  medianMaxSalary: number;
  items: CasnQuadrantItem[];
}

function calcMedian(nums: number[]): number {
  const valid = nums.filter((n) => Number.isFinite(n) && n > 0).sort((a, b) => a - b);
  if (valid.length === 0) return 0;
  const mid = Math.floor(valid.length / 2);
  if (valid.length % 2 === 1) return valid[mid];
  return (valid[mid - 1] + valid[mid]) / 2;
}

function matchesJurusanTokens(
  pendidikanLow: string,
  groupPendLow: string,
  jabatanLow: string,
  tokens: string[]
): boolean {
  for (const tok of tokens) {
    if (pendidikanLow.includes(tok) || groupPendLow.includes(tok) || jabatanLow.includes(tok)) {
      return true;
    }
  }
  return false;
}

export async function getCasnQuadrantData(params?: {
  jurusan?: string | null;
}): Promise<CasnQuadrantResult> {
  const jurusan = (params?.jurusan || "").trim().slice(0, 100);
  if (process.env.GO_API_BASE_URL) {
    const qs = jurusan ? `?jurusan=${encodeURIComponent(jurusan)}` : "";
    const fromGo = await fetchGoCasnJson<CasnQuadrantResult>(`/api/casn/kuadran${qs}`);
    if (fromGo?.data) return fromGo.data;
  }

  const dataset = await getEventDataset(BKN_PELAMAR_2026_EVENT_ID);
  const lowJurusan = jurusan.toLowerCase();

  let tokens: string[] = [];
  if (lowJurusan.length >= 2) {
    if (lowJurusan === "sma/smk" || lowJurusan === "sma" || lowJurusan === "slta") {
      tokens = ["sma", "smk", "slta", "sederajat"];
    } else if (lowJurusan.includes("/")) {
      tokens = lowJurusan
        .split("/")
        .map((s) => s.trim())
        .filter((s) => s.length >= 2);
    } else {
      tokens = [lowJurusan];
    }
  }
  const hasFilter = tokens.length > 0;

  interface InstAgg {
    totalKuota: number;
    totalFormasi: number;
    salSum: number;
    salCnt: number;
    maxSal: number;
    minSal: number | null;
    topJabatan: string;
    mFormasi: number;
    mKuota: number;
    mSalSum: number;
    mSalCnt: number;
    mMaxSal: number;
    mTopJabatan: string;
  }

  const byInst = new Map<string, InstAgg>();

  for (let i = 0; i < dataset.rows.length; i++) {
    const r = dataset.rows[i];
    const key = r.instansi.toLowerCase();
    let agg = byInst.get(key);
    if (!agg) {
      agg = {
        totalKuota: 0,
        totalFormasi: 0,
        salSum: 0,
        salCnt: 0,
        maxSal: 0,
        minSal: null,
        topJabatan: r.namaJabatan,
        mFormasi: 0,
        mKuota: 0,
        mSalSum: 0,
        mSalCnt: 0,
        mMaxSal: 0,
        mTopJabatan: "",
      };
      byInst.set(key, agg);
    }

    agg.totalFormasi += 1;
    agg.totalKuota += r.jumlah;

    const salMax = r.penghasilanMax && r.penghasilanMax > 0 ? r.penghasilanMax : 0;
    const salMin = r.penghasilanMin && r.penghasilanMin > 0 ? r.penghasilanMin : 0;
    if (salMax > 0) {
      agg.salSum += salMax;
      agg.salCnt += 1;
      if (salMax > agg.maxSal) {
        agg.maxSal = salMax;
        agg.topJabatan = r.namaJabatan;
      }
    }
    if (salMin > 0 && (agg.minSal === null || salMin < agg.minSal)) {
      agg.minSal = salMin;
    }

    if (!hasFilter || matchesJurusanTokens(r._pendidikan, r._groupPendidikan, r._jabatan, tokens)) {
      agg.mFormasi += 1;
      agg.mKuota += r.jumlah;
      if (salMax > 0) {
        agg.mSalSum += salMax;
        agg.mSalCnt += 1;
        if (salMax > agg.mMaxSal) {
          agg.mMaxSal = salMax;
          agg.mTopJabatan = r.namaJabatan;
        }
      } else if (!agg.mTopJabatan) {
        agg.mTopJabatan = r.namaJabatan;
      }
    }
  }

  const items: CasnQuadrantItem[] = BKN_PELAMAR_2026_ROWS.map((row) => {
    const key = row.canonicalInstansi.toLowerCase();
    const agg = byInst.get(key);
    const totalKuota = Math.max(1, agg?.totalKuota ?? 1);
    const totalFormasi = agg?.totalFormasi ?? 0;
    const avgSalaryMax = agg && agg.salCnt > 0 ? Math.round(agg.salSum / agg.salCnt) : 0;
    const highestSalaryMax = agg?.maxSal ?? 0;

    const matchesJurusan = !hasFilter || (agg?.mFormasi ?? 0) > 0;
    const matchedFormasiCount = agg?.mFormasi ?? 0;
    const matchedKuota = agg?.mKuota ?? 0;
    const matchedAvgSalaryMax =
      agg && agg.mSalCnt > 0 ? Math.round(agg.mSalSum / agg.mSalCnt) : avgSalaryMax;
    const matchedHighestSalaryMax =
      agg && agg.mMaxSal > 0 ? agg.mMaxSal : highestSalaryMax;

    const seo = findInstansiSeoByName(row.canonicalInstansi);
    const skb = findInstansiSkbProfile(row.canonicalInstansi, BKN_PELAMAR_2026_EVENT_ID);

    return {
      canonicalInstansi: row.canonicalInstansi,
      shortName: seo?.shortName ?? row.bknLabel,
      slug: seo?.slug ?? "kementerian-keuangan",
      logoPath: getInstansiLogoPath(row.canonicalInstansi),
      category: seo?.category ?? "Kementerian / Lembaga",
      pelamarRank: row.rank,
      pelamar: row.pelamar,
      submit: row.submit,
      submitPct: row.pelamar > 0 ? Math.round((row.submit / row.pelamar) * 1000) / 10 : 0,
      totalKuota,
      totalFormasi,
      pelamarPerKuota: Math.round((row.pelamar / totalKuota) * 10) / 10,
      submitPerKuota: Math.round((row.submit / totalKuota) * 10) / 10,
      avgSalaryMax,
      highestSalaryMax,
      lowestSalaryMin: agg?.minSal ?? null,
      topJabatan: agg?.topJabatan || "Jabatan Fungsional",
      matchesJurusan,
      matchedFormasiCount,
      matchedKuota,
      matchedAvgSalaryMax,
      matchedHighestSalaryMax,
      matchedTopJabatan: agg?.mTopJabatan || agg?.topJabatan || "Jabatan Fungsional",
      skbMode: skb?.mode ?? "tambahan_gugur",
      skbShortBadge: skb?.shortBadge ?? "SKB Tambahan",
      skbHeadline: skb?.headline ?? "SKB sesuai ketentuan instansi",
      hasDisqualifyingStage: skb?.hasDisqualifyingStage ?? true,
    };
  });

  const medianRatio = Math.round(calcMedian(items.map((i) => i.pelamarPerKuota)) * 10) / 10;
  const medianAvgSalary = Math.round(calcMedian(items.map((i) => i.avgSalaryMax)));
  const medianMaxSalary = Math.round(calcMedian(items.map((i) => i.highestSalaryMax)));

  return {
    eventId: BKN_PELAMAR_2026_EVENT_ID,
    asOf: BKN_PELAMAR_2026_TOTALS.shortAsOf,
    jurusan,
    totalInstansi: items.length,
    matchedInstansiCount: items.filter((i) => i.matchesJurusan).length,
    medianRatio,
    medianAvgSalary,
    medianMaxSalary,
    items,
  };
}
