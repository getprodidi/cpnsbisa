import React from "react";
import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { IconChart, IconExam, IconFlag, IconUser } from "@/components/Icons";
import { AdminUsersManager } from "./AdminUsersManager";
import { AdminAnnouncementsManager } from "./AdminAnnouncementsManager";
import { AdminContactInbox } from "./AdminContactInbox";
import { AdminVideosManager } from "./AdminVideosManager";
import { AdminCertificatesManager } from "./AdminCertificatesManager";
import { AdminReviewsManager } from "./AdminReviewsManager";
import { lookupIpCountries } from "@/lib/ip-geo";
import { buildCertificateNo } from "@/lib/certificate";
import { parseReviewTags } from "@/lib/tryout-review";
import type { SubtestScoreMap } from "@/lib/scoring";

export const dynamic = "force-dynamic";

export default async function AdminTrafficDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const user = await requireAdmin();
  const { range } = await searchParams;
  const days = range === "30d" ? 30 : 7;

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - (days - 1));
  startDate.setHours(0, 0, 0, 0);

  const [
    events,
    newUsersCount,
    attemptsInPeriod,
    liveExamsCount,
    openReportsCount,
    totalQuestions,
    registeredUsers,
    announcements,
    contactMessages,
    tutorialVideos,
    issuedCertificates,
    tryoutReviews,
  ] = await Promise.all([
    prisma.pageViewEvent.findMany({
      where: { createdAt: { gte: startDate } },
      select: {
        path: true,
        sessionHash: true,
        referrer: true,
        deviceType: true,
        ipAddress: true,
        createdAt: true,
        user: { select: { name: true, email: true, role: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 25000,
    }),
    prisma.user.count({
      where: { role: "USER", createdAt: { gte: startDate } },
    }),
    prisma.examAttempt.count({
      where: { startedAt: { gte: startDate } },
    }),
    prisma.examAttempt.count({
      where: { status: "IN_PROGRESS", expiresAt: { gt: new Date() } },
    }),
    prisma.questionReport.count({
      where: { status: "OPEN" },
    }),
    prisma.question.count(),
    prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        targetInstansi: true,
        targetFormasi: { select: { name: true } },
        registeredIp: true,
        lastLoginIp: true,
        createdAt: true,
        _count: { select: { attempts: true, materialProgress: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 200,
    }),
    prisma.announcement.findMany({
      orderBy: { createdAt: "desc" },
      take: 20,
    }),
    prisma.contactMessage.findMany({
      orderBy: [{ status: "asc" }, { createdAt: "desc" }],
      take: 50,
    }),
    prisma.tutorialVideo.findMany({
      orderBy: [{ orderNumber: "asc" }, { createdAt: "desc" }],
      take: 30,
    }),
    prisma.examAttempt.findMany({
      where: { status: "SUBMITTED", isPassed: true },
      include: {
        user: { select: { name: true, email: true } },
        package: { select: { title: true, type: true } },
      },
      orderBy: { submittedAt: "desc" },
      take: 150,
    }),
    prisma.tryoutReview.findMany({
      include: {
        user: { select: { name: true, email: true, targetInstansi: true } },
        package: { select: { title: true, type: true } },
        attempt: { select: { totalScore: true, isPassed: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 150,
    }),
  ]);

  const totalPageviews = events.length;
  const uniqueVisitors = new Set(events.map((e) => e.sessionHash)).size;

  // Daily buckets
  const bucketMap = new Map<string, { label: string; views: number; visitors: Set<string> }>();
  for (let i = 0; i < days; i++) {
    const dt = new Date(startDate);
    dt.setDate(startDate.getDate() + i);
    const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
    const label = dt.toLocaleDateString("id-ID", { day: "2-digit", month: "short" });
    bucketMap.set(iso, { label, views: 0, visitors: new Set() });
  }

  const referrerCounts = new Map<string, number>();
  const pathCounts = new Map<string, number>();
  const ipMap = new Map<
    string,
    {
      ip: string;
      hits: number;
      sessions: Set<string>;
      lastPath: string;
      lastSeen: Date;
      deviceType: string;
      userLabel: string | null;
    }
  >();
  let mobileCount = 0;

  for (const ev of events) {
    const dt = new Date(ev.createdAt);
    const iso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, "0")}-${String(dt.getDate()).padStart(2, "0")}`;
    const b = bucketMap.get(iso);
    if (b) {
      b.views += 1;
      b.visitors.add(ev.sessionHash);
    }
    referrerCounts.set(ev.referrer, (referrerCounts.get(ev.referrer) || 0) + 1);
    pathCounts.set(ev.path, (pathCounts.get(ev.path) || 0) + 1);
    if (ev.deviceType === "MOBILE") mobileCount += 1;

    const ipKey = ev.ipAddress || "Tidak tercatat";
    const existingIp = ipMap.get(ipKey);
    const userLabel = ev.user ? `${ev.user.name} (${ev.user.email})` : null;
    if (existingIp) {
      existingIp.hits += 1;
      existingIp.sessions.add(ev.sessionHash);
      if (dt > existingIp.lastSeen) {
        existingIp.lastPath = ev.path;
        existingIp.lastSeen = dt;
        existingIp.deviceType = ev.deviceType;
      }
      if (userLabel && !existingIp.userLabel) existingIp.userLabel = userLabel;
    } else {
      ipMap.set(ipKey, {
        ip: ipKey,
        hits: 1,
        sessions: new Set([ev.sessionHash]),
        lastPath: ev.path,
        lastSeen: dt,
        deviceType: ev.deviceType,
        userLabel,
      });
    }
  }

  const visitorIpList = Array.from(ipMap.values())
    .sort((a, b) => b.lastSeen.getTime() - a.lastSeen.getTime())
    .slice(0, 100);

  const ipGeoMap = await lookupIpCountries(visitorIpList.map((row) => row.ip));

  const countryCounts = new Map<string, number>();
  for (const row of visitorIpList) {
    const geo = ipGeoMap.get(row.ip);
    const label = geo?.country || "Tidak diketahui";
    countryCounts.set(label, (countryCounts.get(label) ?? 0) + 1);
  }
  const topCountries = Array.from(countryCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6);

  const dailySeries = Array.from(bucketMap.values());
  const maxDailyViews = Math.max(...dailySeries.map((d) => d.views), 1);

  const topPaths = Array.from(pathCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  const topReferrers = Array.from(referrerCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const mobilePct = totalPageviews > 0 ? Math.round((mobileCount / totalPageviews) * 100) : 0;
  const desktopPct = totalPageviews > 0 ? 100 - mobilePct : 0;
  const unreadInboxCount = contactMessages.filter((c) => c.status === "NEW").length;

  return (
    <AppShell user={user} mode="admin" title="Traffic & Analitik Website">
      <div className="space-y-6">
        {/* Quick-Jump Navigation Bar for Admin Dashboard */}
        <nav
          aria-label="Navigasi cepat bagian panel admin"
          className="flex items-center gap-2 overflow-x-auto pb-1"
        >
          {[
            { href: "#traffic", label: "Traffic" },
            {
              href: "#inbox",
              label:
                unreadInboxCount > 0
                  ? `Kotak Masuk (${unreadInboxCount} baru)`
                  : `Kotak Masuk (${contactMessages.length})`,
              highlight: unreadInboxCount > 0,
            },
            { href: "#pengumuman", label: `Pengumuman (${announcements.length})` },
            { href: "#users", label: `Pengguna (${registeredUsers.length})` },
            { href: "#sertifikat", label: `Sertifikat (${issuedCertificates.length})` },
            { href: "#reviews", label: `Review (${tryoutReviews.length})` },
            { href: "#videos", label: `Video (${tutorialVideos.length})` },
            { href: "#ip-log", label: `Log IP (${visitorIpList.length})` },
          ].map((tab) => (
            <a
              key={tab.href}
              href={tab.href}
              className={`inline-flex items-center min-h-[44px] px-4 rounded-full text-xs font-extrabold whitespace-nowrap border transition-colors ${
                tab.highlight
                  ? "bg-rose-600 border-rose-600 text-white hover:bg-rose-700"
                  : "bg-white dark:bg-[#111827] border-[#DCE4F0] dark:border-[#263348] text-[#0F172A] dark:text-slate-200 hover:border-[#1D5CE5]"
              }`}
            >
              {tab.label}
            </a>
          ))}
        </nav>

        {/* Admin Header Banner */}
        <section
          id="traffic"
          className="scroll-mt-20 rounded-2xl bg-[#E8F1FD] dark:bg-[#172554] border border-blue-200 dark:border-blue-900 p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="text-xl font-extrabold text-[#0F172A] dark:text-white">
                Pantauan Traffic CPNSbisa!
              </h2>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-[#DCFCE7] dark:bg-green-950/60 text-[#15803D] dark:text-[#4ADE80] text-xs font-bold">
                <span className="w-2 h-2 rounded-full bg-[#15803D] dark:bg-[#4ADE80]" aria-hidden="true" />
                {liveExamsCount} ujian sedang berlangsung
              </span>
            </div>
            <p className="text-sm text-[#475569] dark:text-slate-300">
              Data traffic direkam langsung dari kunjungan halaman nyata di database lokal ({totalQuestions.toLocaleString("id-ID")} soal aktif).
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <a
              href="/admin?range=7d"
              className={`inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg text-xs font-bold transition-colors ${
                days === 7
                  ? "bg-[#1D5CE5] text-white"
                  : "bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348]"
              }`}
            >
              7 Hari Terakhir
            </a>
            <a
              href="/admin?range=30d"
              className={`inline-flex items-center justify-center min-h-[44px] px-4 rounded-lg text-xs font-bold transition-colors ${
                days === 30
                  ? "bg-[#1D5CE5] text-white"
                  : "bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348]"
              }`}
            >
              30 Hari Terakhir
            </a>
          </div>
        </section>

        {/* 4 KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-xl p-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#E8F1FD] dark:bg-[#172554] text-[#1D5CE5] dark:text-[#60A5FA] flex items-center justify-center shrink-0">
              <IconUser className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">Unique Visitors</p>
              <p className="text-2xl font-extrabold tabular-nums">{uniqueVisitors.toLocaleString("id-ID")}</p>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{days} hari terakhir</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-xl p-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#DCFCE7] dark:bg-green-950/50 text-[#15803D] dark:text-[#4ADE80] flex items-center justify-center shrink-0">
              <IconChart className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">Total Pageviews</p>
              <p className="text-2xl font-extrabold tabular-nums">{totalPageviews.toLocaleString("id-ID")}</p>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                {uniqueVisitors > 0 ? `${(totalPageviews / uniqueVisitors).toFixed(1)} hal/sesi` : "Belum ada sesi"}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-xl p-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 flex items-center justify-center shrink-0">
              <IconExam className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">Sesi Tryout Dimulai</p>
              <p className="text-2xl font-extrabold tabular-nums">{attemptsInPeriod.toLocaleString("id-ID")}</p>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">{newUsersCount.toLocaleString("id-ID")} pendaftar baru</p>
            </div>
          </div>

          <div className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-xl p-4 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-[#FEF3C7] dark:bg-amber-950/50 text-[#92400E] dark:text-[#FACC15] flex items-center justify-center shrink-0">
              <IconFlag className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">Laporan Soal Terbuka</p>
              <p className="text-2xl font-extrabold tabular-nums">{openReportsCount.toLocaleString("id-ID")}</p>
              <Link href="/admin/reports" className="inline-flex items-center min-h-[44px] -my-2 text-xs font-semibold text-[#1D5CE5] dark:text-[#60A5FA] hover:underline">
                Kelola moderasi
              </Link>
            </div>
          </div>
        </section>

        {/* Daily Traffic Chart + Referrer & Device Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          <section className="lg:col-span-8 bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="font-bold text-base">Pageviews Harian ({days} Hari Terakhir)</h3>
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                  Setiap perpindahan halaman pengguna otomatis tercatat.
                </p>
              </div>
            </div>

            {totalPageviews === 0 ? (
              <div className="p-8 rounded-xl bg-[#F4F7FB] dark:bg-[#1E293B] text-center text-sm text-[#475569] dark:text-[#94A3B8]">
                Belum ada catatan pageview pada rentang ini. Kunjungi beberapa halaman lalu muat ulang dashboard ini.
              </div>
            ) : (
              <div className="h-52 flex items-end gap-1.5 sm:gap-2 pt-4 pb-1 overflow-x-auto">
                {dailySeries.map((d) => {
                  const pct = d.views > 0 ? Math.max(10, Math.round((d.views / maxDailyViews) * 100)) : 4;
                  return (
                    <div
                      key={d.label}
                      className="flex-1 min-w-[32px] h-full flex flex-col items-center justify-end gap-1.5"
                    >
                      <span className="text-[11px] font-bold tabular-nums text-[#475569] dark:text-[#94A3B8]">
                        {d.views}
                      </span>
                      <div
                        className={`w-full max-w-[36px] rounded-t-md ${
                          d.views > 0 ? "bg-[#1D5CE5]" : "bg-slate-200 dark:bg-slate-800"
                        }`}
                        style={{ height: `${pct}%` }}
                        title={`${d.label}: ${d.views} pageviews (${d.visitors.size} unique)`}
                      />
                      <span className="text-[10px] text-[#475569] dark:text-[#94A3B8] truncate max-w-full">
                        {d.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="lg:col-span-4 bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-5">
            <div className="space-y-3">
              <h3 className="font-bold text-base">Sumber Traffic</h3>
              {topReferrers.length === 0 ? (
                <p className="text-xs text-[#475569] dark:text-[#94A3B8]">Belum ada data sumber kunjungan.</p>
              ) : (
                <div className="space-y-2.5">
                  {topReferrers.map(([ref, cnt]) => {
                    const pct = Math.round((cnt / Math.max(1, totalPageviews)) * 100);
                    return (
                      <div key={ref} className="space-y-1 text-xs">
                        <div className="flex justify-between">
                          <span className="font-semibold truncate">{ref}</span>
                          <span className="tabular-nums font-bold">
                            {cnt} ({pct}%)
                          </span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-[#F4F7FB] dark:bg-[#1E293B] overflow-hidden">
                          <div className="h-full bg-[#1D5CE5] rounded-full" style={{ width: `${pct}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#DCE4F0] dark:border-[#263348] space-y-2 text-xs">
              <div className="flex justify-between">
                <span className="font-bold">Rasio Perangkat</span>
                <span className="tabular-nums text-[#475569] dark:text-[#94A3B8]">
                  {desktopPct}% Desktop • {mobilePct}% Mobile
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#F4F7FB] dark:bg-[#1E293B] overflow-hidden flex">
                <div className="bg-[#1D5CE5] h-full" style={{ width: `${desktopPct}%` }} />
                <div className="bg-[#15803D] h-full" style={{ width: `${mobilePct}%` }} />
              </div>
            </div>
          </section>
        </div>

        {/* Top Pages & Admin Quick Actions */}
        <section className="bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-bold text-base">Halaman Paling Sering Dikunjungi</h3>
            <div className="flex flex-wrap gap-2">
              <Link
                href="/admin/questions/import"
                className="inline-flex items-center min-h-[44px] px-4 rounded-lg bg-[#1D5CE5] hover:bg-[#174AC0] text-white text-xs font-semibold"
              >
                Import Bank Soal (CSV)
              </Link>
              <Link
                href="/admin/packages"
                className="inline-flex items-center min-h-[44px] px-4 rounded-lg border border-[#DCE4F0] dark:border-[#263348] text-xs font-semibold hover:border-[#1D5CE5]"
              >
                Kelola Paket Tryout
              </Link>
            </div>
          </div>

          {topPaths.length === 0 ? (
            <p className="text-sm text-[#475569] dark:text-[#94A3B8]">Belum ada halaman tercatat.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-[#475569] dark:text-[#94A3B8] border-b border-[#DCE4F0] dark:border-[#263348]">
                  <tr>
                    <th className="py-2 pr-3">Path Halaman</th>
                    <th className="py-2 px-2 text-right">Jumlah Views</th>
                    <th className="py-2 pl-2 text-right">Porsi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE4F0] dark:divide-[#263348]">
                  {topPaths.map(([path, count]) => (
                    <tr key={path}>
                      <td className="py-2.5 pr-3 font-mono text-xs sm:text-sm font-medium">{path}</td>
                      <td className="py-2.5 px-2 text-right font-bold tabular-nums">{count.toLocaleString("id-ID")}</td>
                      <td className="py-2.5 pl-2 text-right text-xs tabular-nums text-[#475569] dark:text-[#94A3B8]">
                        {Math.round((count / Math.max(1, totalPageviews)) * 100)}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>

        {/* Contact Us Inbox */}
        <div id="inbox" className="scroll-mt-20">
          <AdminContactInbox
            initialItems={contactMessages.map((c) => ({
              id: c.id,
              name: c.name,
              contact: c.contact,
              category: c.category,
              message: c.message,
              pagePath: c.pagePath,
              ipAddress: c.ipAddress,
              status: c.status,
              createdAtLabel: new Date(c.createdAt).toLocaleString("id-ID", {
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "Asia/Jakarta",
              }),
            }))}
          />
        </div>

        {/* Announcements CMS */}
        <div id="pengumuman" className="scroll-mt-20">
          <AdminAnnouncementsManager
            initialItems={announcements.map((a) => ({
              id: a.id,
              title: a.title,
              body: a.body,
              badge: a.badge,
              ctaLabel: a.ctaLabel,
              ctaHref: a.ctaHref,
              isActive: a.isActive,
              createdAtLabel: new Date(a.createdAt).toLocaleString("id-ID", {
                day: "2-digit",
                month: "short",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "Asia/Jakarta",
              }),
            }))}
          />
        </div>

        {/* Registered Accounts Manager (Search, Reset Password, Role, Delete) */}
        <div id="users" className="scroll-mt-20">
          <AdminUsersManager
            currentAdminId={user.id}
            initialUsers={registeredUsers.map((u) => ({
              id: u.id,
              name: u.name,
              email: u.email,
              role: u.role,
              targetInstansi: u.targetInstansi,
              targetFormasiName: u.targetFormasi?.name ?? null,
              lastIp: u.lastLoginIp || u.registeredIp || null,
              attemptsCount: u._count.attempts,
              createdAtLabel: new Date(u.createdAt).toLocaleString("id-ID", {
                day: "2-digit",
                month: "short",
                year: "numeric",
                hour: "2-digit",
                minute: "2-digit",
                timeZone: "Asia/Jakarta",
              }),
            }))}
          />
        </div>

        {/* Issued Graduation Certificates Manager */}
        <div id="sertifikat" className="scroll-mt-20">
          <AdminCertificatesManager
            items={issuedCertificates.map((att) => {
              let subMap: SubtestScoreMap = {};
              try {
                subMap = JSON.parse(att.subtestScoresJson);
              } catch {
                subMap = {};
              }
              const maxTotal = Object.values(subMap).reduce((sum, s) => sum + s.maxScore, 0);
              const subtestSummary = Object.entries(subMap)
                .map(([code, stat]) => `${code} ${stat.score}`)
                .join(" | ");
              return {
                attemptId: att.id,
                certificateNo: buildCertificateNo(att.package.type, att.attemptNumber, att.id),
                userName: att.user.name,
                userEmail: att.user.email,
                packageTitle: att.package.title,
                packageType: att.package.type,
                attemptNumber: att.attemptNumber,
                totalScore: att.totalScore,
                maxTotal,
                subtestSummary,
                strictMode: att.strictMode,
                isProctorVerified: att.isProctorVerified,
                submittedAtLabel: new Date(att.submittedAt || att.startedAt).toLocaleString(
                  "id-ID",
                  {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                    timeZone: "Asia/Jakarta",
                  }
                ),
              };
            })}
          />
        </div>

        {/* Tryout Reviews & Testimonials Moderation */}
        <AdminReviewsManager
          initialItems={tryoutReviews.map((rev) => ({
            id: rev.id,
            attemptId: rev.attemptId,
            userName: rev.user.name,
            userEmail: rev.user.email,
            targetInstansi: rev.user.targetInstansi,
            packageTitle: rev.package.title,
            packageType: rev.package.type,
            totalScore: rev.attempt.totalScore,
            isPassed: rev.attempt.isPassed,
            rating: rev.rating,
            tags: parseReviewTags(rev.tagsJson),
            comment: rev.comment,
            allowPublic: rev.allowPublic,
            isApproved: rev.isApproved,
            createdAtLabel: new Date(rev.createdAt).toLocaleString("id-ID", {
              day: "2-digit",
              month: "short",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit",
              timeZone: "Asia/Jakarta",
            }),
          }))}
        />

        {/* Video Panduan YouTube Manager */}
        <div id="videos" className="scroll-mt-20">
          <AdminVideosManager
            initialItems={tutorialVideos.map((v) => ({
              id: v.id,
              title: v.title,
              description: v.description,
              category: v.category,
              youtubeId: v.youtubeId,
              duration: v.duration,
              isActive: v.isActive,
            }))}
          />
        </div>

        {/* Visitor IP Addresses List */}
        <section
          id="ip-log"
          className="scroll-mt-20 bg-white dark:bg-[#111827] border border-[#DCE4F0] dark:border-[#263348] rounded-2xl p-5 space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-base">
                Daftar IP Pengunjung ({visitorIpList.length} IP Unik • {days} Hari Terakhir)
              </h3>
              <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                Alamat IP pengunjung website beserta negara asal, jumlah akses, perangkat, akun terkait, dan halaman terakhir.
              </p>
            </div>
            {topCountries.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {topCountries.map(([country, cnt]) => (
                  <span
                    key={country}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F4F7FB] dark:bg-[#1E293B] border border-[#DCE4F0] dark:border-[#334155] text-[11px] font-bold text-[#334155] dark:text-slate-200"
                  >
                    <span>{country}</span>
                    <span className="text-[#1D5CE5] dark:text-[#60A5FA] tabular-nums">({cnt})</span>
                  </span>
                ))}
              </div>
            )}
          </div>

          {visitorIpList.length === 0 ? (
            <p className="text-sm text-[#475569] dark:text-[#94A3B8]">
              Belum ada IP pengunjung tercatat pada rentang ini.
            </p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-[#475569] dark:text-[#94A3B8] border-b border-[#DCE4F0] dark:border-[#263348]">
                  <tr>
                    <th className="py-2 pr-3">Alamat IP</th>
                    <th className="py-2 px-2">Negara / Lokasi</th>
                    <th className="py-2 px-2">Akun Terkait</th>
                    <th className="py-2 px-2">Perangkat</th>
                    <th className="py-2 px-2">Halaman Terakhir</th>
                    <th className="py-2 px-2 text-right">Hits</th>
                    <th className="py-2 pl-2 text-right">Aktif Terakhir (WIB)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#DCE4F0] dark:divide-[#263348]">
                  {visitorIpList.map((row) => {
                    const geo = ipGeoMap.get(row.ip);
                    return (
                      <tr key={row.ip}>
                        <td className="py-2.5 pr-3 font-mono text-xs sm:text-sm font-semibold tabular-nums whitespace-nowrap">
                          {row.ip}
                        </td>
                        <td className="py-2.5 px-2 text-xs whitespace-nowrap">
                          <div className="inline-flex items-center gap-1.5">
                            {geo?.countryCode && (
                              <span className="px-1.5 py-0.5 rounded bg-[#E8F1FD] dark:bg-[#172554] text-[#1D5CE5] dark:text-[#60A5FA] font-mono text-[10px] font-extrabold">
                                {geo.countryCode}
                              </span>
                            )}
                            <span className="font-semibold text-[#1E293B] dark:text-slate-200">
                              {geo?.country || "Tidak diketahui"}
                            </span>
                            {geo?.city && (
                              <span className="text-[#475569] dark:text-[#94A3B8]">
                                ({geo.city})
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="py-2.5 px-2 text-xs text-[#334155] dark:text-slate-300">
                          {row.userLabel || (
                            <span className="text-[#475569] dark:text-[#94A3B8]">Pengunjung Tamu</span>
                          )}
                        </td>
                        <td className="py-2.5 px-2">
                          <span className="px-2 py-0.5 rounded bg-[#F4F7FB] dark:bg-[#1E293B] text-[11px] font-bold">
                            {row.deviceType}
                          </span>
                        </td>
                        <td className="py-2.5 px-2 font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                          {row.lastPath}
                        </td>
                        <td className="py-2.5 px-2 text-right font-bold tabular-nums">{row.hits.toLocaleString("id-ID")}</td>
                        <td className="py-2.5 pl-2 text-right text-xs tabular-nums text-[#475569] dark:text-[#94A3B8] whitespace-nowrap">
                          {row.lastSeen.toLocaleString("id-ID", {
                            day: "2-digit",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                            timeZone: "Asia/Jakarta",
                          })}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </AppShell>
  );
}
