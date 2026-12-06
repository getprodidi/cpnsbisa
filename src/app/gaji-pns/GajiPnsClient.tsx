"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  PP5_2024_GOLONGAN,
  TUKIN_ILLUSTRATIVE_PRESETS,
  calculatePnsSalary,
  type GolonganCode,
} from "@/lib/gaji-pns";
import { IconArrowRight, IconCalculator, IconShield } from "@/components/Icons";

function rp(val: number): string {
  return `Rp${Math.round(val).toLocaleString("id-ID")}`;
}

export function GajiPnsClient() {
  const [golongan, setGolongan] = useState<GolonganCode>("III/a");
  const [mkg, setMkg] = useState<number>(0);
  const [menikah, setMenikah] = useState<boolean>(false);
  const [jumlahAnak, setJumlahAnak] = useState<0 | 1 | 2>(0);
  const [useCustomJabatan, setUseCustomJabatan] = useState<boolean>(false);
  const [customJabatanStr, setCustomJabatanStr] = useState<string>("540000");
  const [tukinAmount, setTukinAmount] = useState<number>(3915950);
  const [tukinCpnsPct, setTukinCpnsPct] = useState<80 | 100>(80);
  const [viewMode, setViewMode] = useState<"pns" | "cpns">("pns");

  const selectedSpec = useMemo(
    () => PP5_2024_GOLONGAN.find((g) => g.code === golongan) ?? PP5_2024_GOLONGAN[4],
    [golongan]
  );

  const handleGolonganChange = (next: GolonganCode) => {
    setGolongan(next);
    const nextSpec = PP5_2024_GOLONGAN.find((g) => g.code === next);
    if (nextSpec && !nextSpec.mkgTable.some((row) => row.mkg === mkg)) {
      setMkg(nextSpec.mkgTable[0].mkg);
    }
  };

  const result = useMemo(() => {
    const customJabatanVal = useCustomJabatan
      ? Math.max(0, Number(customJabatanStr.replace(/[^\d]/g, "")) || 0)
      : null;

    return calculatePnsSalary({
      golongan,
      mkg,
      menikah,
      jumlahAnak,
      tunjanganJabatanCustom: customJabatanVal,
      tukinAmount,
      tukinCpnsPct,
    });
  }, [golongan, mkg, menikah, jumlahAnak, useCustomJabatan, customJabatanStr, tukinAmount, tukinCpnsPct]);

  const active = viewMode === "pns" ? result.pnsFull : result.cpns80;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left: Parameters */}
        <section className="lg:col-span-5 bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-5">
          <div>
            <h2 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
              Atur Golongan &amp; Komponen Gaji
            </h2>
            <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-0.5">
              Gaji pokok mengacu tabel resmi PP Nomor 5 Tahun 2024.
            </p>
          </div>

          {/* Golongan */}
          <div className="space-y-1.5">
            <label htmlFor="gaji-golongan" className="block text-xs font-extrabold">
              Golongan Ruang &amp; Jenjang Umum
            </label>
            <select
              id="gaji-golongan"
              value={golongan}
              onChange={(e) => handleGolonganChange(e.target.value as GolonganCode)}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm font-semibold"
            >
              {PP5_2024_GOLONGAN.map((item) => (
                <option key={item.code} value={item.code}>
                  Golongan {item.code} ({item.pangkat}) · {item.pendidikanUmum}
                </option>
              ))}
            </select>
          </div>

          {/* MKG */}
          <div className="space-y-1.5">
            <label htmlFor="gaji-mkg" className="block text-xs font-extrabold">
              Masa Kerja Golongan (MKG)
            </label>
            <select
              id="gaji-mkg"
              value={mkg}
              onChange={(e) => setMkg(Number(e.target.value))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm font-semibold tabular-nums"
            >
              {selectedSpec.mkgTable.map((row) => (
                <option key={row.mkg} value={row.mkg}>
                  MKG {row.mkg} tahun · Pokok {rp(row.gajiPokok)}
                </option>
              ))}
            </select>
          </div>

          {/* Family Status */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <div className="space-y-1.5">
              <p className="text-xs font-extrabold">Status Pernikahan</p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setMenikah(false)}
                  className={`min-h-[42px] rounded-xl border text-xs font-bold transition-colors ${
                    !menikah
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                      : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                  }`}
                >
                  Lajang
                </button>
                <button
                  type="button"
                  onClick={() => setMenikah(true)}
                  className={`min-h-[42px] rounded-xl border text-xs font-bold transition-colors ${
                    menikah
                      ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                      : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                  }`}
                >
                  Menikah (+10%)
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-extrabold">Anak Tertanggung (Maks 2)</p>
              <div className="grid grid-cols-3 gap-1.5">
                {([0, 1, 2] as const).map((cnt) => (
                  <button
                    key={cnt}
                    type="button"
                    onClick={() => setJumlahAnak(cnt)}
                    className={`min-h-[42px] rounded-xl border text-xs font-bold tabular-nums transition-colors ${
                      jumlahAnak === cnt
                        ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                    }`}
                  >
                    {cnt}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Tunjangan Umum vs JF */}
          <div className="space-y-2 pt-1 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-extrabold">Tunjangan Umum / Jabatan Fungsional</p>
              <button
                type="button"
                onClick={() => setUseCustomJabatan((v) => !v)}
                className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] underline"
              >
                {useCustomJabatan ? "Pakai Tunj. Umum" : "Isi Tunj. JF Custom"}
              </button>
            </div>
            {useCustomJabatan ? (
              <div>
                <label htmlFor="gaji-jf-custom" className="sr-only">
                  Nominal Tunjangan Jabatan Fungsional
                </label>
                <input
                  id="gaji-jf-custom"
                  type="number"
                  min={0}
                  step={50000}
                  value={customJabatanStr}
                  onChange={(e) => setCustomJabatanStr(e.target.value)}
                  className="w-full min-h-[42px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm font-semibold tabular-nums"
                />
                <p className="text-[11px] text-[#525E59] dark:text-[#869B93] mt-1">
                  Contoh: Jabatan Fungsional Ahli Pertama umumnya mulai Rp540.000 per bulan.
                </p>
              </div>
            ) : (
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] tabular-nums">
                Default Perpres No. 12/2006 untuk Golongan {golongan}:{" "}
                <strong className="text-[#101A17] dark:text-[#F2F7F4]">
                  {rp(selectedSpec.tunjanganUmum)}
                </strong>
              </p>
            )}
          </div>

          {/* Tukin / TPP */}
          <div className="space-y-2.5 pt-1 border-t border-[#E5E3DB] dark:border-[#25302C]">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="gaji-tukin" className="text-xs font-extrabold">
                Tukin (Pusat) / TPP (Pemda) per Bulan
              </label>
              <span className="text-xs font-bold text-[#0F6855] dark:text-[#6EE0CC] tabular-nums">
                {rp(tukinAmount)}
              </span>
            </div>
            <input
              id="gaji-tukin"
              type="number"
              min={0}
              step={100000}
              value={tukinAmount}
              onChange={(e) => setTukinAmount(Math.max(0, Number(e.target.value) || 0))}
              className="w-full min-h-[44px] px-3 rounded-xl border border-[#7B8C84] dark:border-[#62786F] bg-[#FAF9F5] dark:bg-[#0C100F] text-sm font-bold tabular-nums"
            />

            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-[#525E59] dark:text-[#9FB2AA]">
                Preset contoh ilustrasi (dapat diubah sesuai instansi tujuan):
              </p>
              <div className="flex flex-wrap gap-1.5">
                {TUKIN_ILLUSTRATIVE_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setTukinAmount(preset.amount)}
                    className={`min-h-[34px] px-2.5 rounded-lg border text-[11px] font-bold transition-colors ${
                      tukinAmount === preset.amount
                        ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4] text-[#0F6855] dark:text-[#6EE0CC]"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#D8E2DD]"
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between gap-2 pt-1">
              <span className="text-xs font-semibold text-[#3B4A45] dark:text-[#9FB2AA]">
                Porsi Tukin saat masih CPNS:
              </span>
              <div className="inline-flex gap-1.5">
                {([80, 100] as const).map((pct) => (
                  <button
                    key={pct}
                    type="button"
                    onClick={() => setTukinCpnsPct(pct)}
                    className={`min-h-[34px] px-3 rounded-lg border text-xs font-bold tabular-nums ${
                      tukinCpnsPct === pct
                        ? "bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] border-[#117560] dark:border-[#5EEAD4]"
                        : "bg-[#FAF9F5] dark:bg-[#0C100F] border-[#E5E3DB] dark:border-[#25302C]"
                    }`}
                  >
                    {pct}%
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Right: Take-Home Pay Summary & Breakdown */}
        <section className="lg:col-span-7 space-y-4">
          {/* Headline Comparison Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setViewMode("cpns")}
              className={`text-left rounded-2xl p-5 border transition-colors ${
                viewMode === "cpns"
                  ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                  : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
              }`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                Masa CPNS (80% Gaji Pokok)
              </p>
              <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#101A17] dark:text-[#F2F7F4] mt-1 tabular-nums">
                {rp(result.cpns80.takeHomePay)}
              </p>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
                Estimasi bersih / bulan tahun pertama
              </p>
            </button>

            <button
              type="button"
              onClick={() => setViewMode("pns")}
              className={`text-left rounded-2xl p-5 border transition-colors ${
                viewMode === "pns"
                  ? "bg-[#EBF3EF] dark:bg-[#172420] border-[#117560] dark:border-[#5EEAD4]"
                  : "bg-white dark:bg-[#131917] border-[#E5E3DB] dark:border-[#25302C] hover:border-[#117560]"
              }`}
            >
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#0F6855] dark:text-[#6EE0CC]">
                Setelah Diangkat PNS (100%)
              </p>
              <p className="font-editorial text-2xl sm:text-3xl font-bold text-[#101A17] dark:text-[#F2F7F4] mt-1 tabular-nums">
                {rp(result.pnsFull.takeHomePay)}
              </p>
              <p className="text-xs text-[#3B4A45] dark:text-[#9FB2AA] mt-1">
                Estimasi bersih / bulan · Golongan {golongan} MKG {mkg}
              </p>
            </button>
          </div>

          {/* Detailed Ledger */}
          <div className="bg-white dark:bg-[#131917] border border-[#E5E3DB] dark:border-[#25302C] rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E3DB] dark:border-[#25302C] pb-3">
              <div className="flex items-center gap-2">
                <IconCalculator className="w-5 h-5 text-[#0F6855] dark:text-[#6EE0CC]" />
                <h3 className="text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                  Rincian Estimasi Slip ({viewMode === "pns" ? "PNS 100%" : "CPNS 80%"})
                </h3>
              </div>
              <span className="text-xs font-bold text-[#525E59] dark:text-[#9FB2AA]">
                Gol. {golongan} · {selectedSpec.pangkat}
              </span>
            </div>

            <div className="space-y-2 text-sm tabular-nums">
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA]">
                Komponen Penghasilan
              </p>
              <div className="flex justify-between py-1.5 border-b border-[#F3F2EC] dark:border-[#1B2320]">
                <span>Gaji Pokok (PP No. 5/2024)</span>
                <span className="font-bold">{rp(active.gajiPokok)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#F3F2EC] dark:border-[#1B2320]">
                <span>Tunjangan Suami/Istri (10%)</span>
                <span className="font-semibold">{rp(active.tunjanganPasangan)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#F3F2EC] dark:border-[#1B2320]">
                <span>Tunjangan Anak ({jumlahAnak} x 2%)</span>
                <span className="font-semibold">{rp(active.tunjanganAnak)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#F3F2EC] dark:border-[#1B2320]">
                <span>Tunjangan Pangan / Beras ({1 + (menikah ? 1 : 0) + jumlahAnak} jiwa)</span>
                <span className="font-semibold">{rp(active.tunjanganBeras)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#F3F2EC] dark:border-[#1B2320]">
                <span>{useCustomJabatan ? "Tunjangan Jabatan Fungsional" : "Tunjangan Umum"}</span>
                <span className="font-semibold">{rp(active.tunjanganUmumAtauJabatan)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#E5E3DB] dark:border-[#25302C]">
                <span>Tukin / TPP Instansi</span>
                <span className="font-bold text-[#0F6855] dark:text-[#6EE0CC]">{rp(active.tukin)}</span>
              </div>
              <div className="flex justify-between py-2 font-extrabold">
                <span>Total Penghasilan Kotor</span>
                <span>{rp(active.totalKotor)}</span>
              </div>

              <p className="text-xs font-extrabold uppercase tracking-wider text-[#525E59] dark:text-[#9FB2AA] pt-2">
                Estimasi Potongan Wajib
              </p>
              <div className="flex justify-between py-1.5 border-b border-[#F3F2EC] dark:border-[#1B2320] text-[#3B4A45] dark:text-[#9FB2AA]">
                <span>IWP 8% (Pensiun 4,75% + THT 3,25%)</span>
                <span>- {rp(active.potonganIwp)}</span>
              </div>
              <div className="flex justify-between py-1.5 border-b border-[#E5E3DB] dark:border-[#25302C] text-[#3B4A45] dark:text-[#9FB2AA]">
                <span>Iuran BPJS Kesehatan (1%)</span>
                <span>- {rp(active.potonganBpjs)}</span>
              </div>

              <div className="flex justify-between items-center pt-2 text-base font-extrabold text-[#101A17] dark:text-[#F2F7F4]">
                <span>Estimasi Take-Home Pay / Bulan</span>
                <span className="text-lg text-[#0F6855] dark:text-[#6EE0CC]">
                  {rp(active.takeHomePay)}
                </span>
              </div>
              <p className="text-xs text-[#525E59] dark:text-[#9FB2AA]">
                Estimasi 14x penghasilan per tahun (termasuk THR &amp; Gaji ke-13 di luar variasi
                porsi Tukin): <strong className="text-[#101A17] dark:text-[#F2F7F4]">{rp(active.takeHomePay * 14)}</strong>
              </p>
            </div>

            <div className="rounded-xl bg-[#FAF9F5] dark:bg-[#0C100F] border border-[#E5E3DB] dark:border-[#25302C] p-3.5 flex items-start gap-2.5 text-xs text-[#3B4A45] dark:text-[#9FB2AA] leading-relaxed">
              <IconShield className="w-4 h-4 text-[#0F6855] dark:text-[#6EE0CC] shrink-0 mt-0.5" />
              <p>
                <strong>Transparansi Perhitungan:</strong> Gaji pokok menggunakan Lampiran resmi PP
                No. 5 Tahun 2024. Nominal Tukin/TPP mengikuti Perpres atau Pergub masing-masing
                instansi dan di luar perhitungan PPh Pasal 21 maupun potongan lokal kantor.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <Link
                href="/banding-formasi"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl bg-[#117560] dark:bg-[#5EEAD4] text-white dark:text-[#0C100F] text-xs font-bold hover:bg-[#0D5D4C] transition-colors"
              >
                Bandingkan Rentang Gaji di Formasi BKN
                <IconArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/rencana-belajar"
                className="inline-flex items-center min-h-[44px] px-4 rounded-xl border border-[#E5E3DB] dark:border-[#25302C] text-xs font-bold text-[#24322D] dark:text-[#D8E2DD] hover:border-[#117560] transition-colors"
              >
                Susun Rencana Belajar CPNS
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
