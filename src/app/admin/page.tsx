import React from "react";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/auth";
import { AppShell } from "@/components/AppShell";
import { AdminUsersManager } from "./AdminUsersManager";
import { AdminAnnouncementsManager } from "./AdminAnnouncementsManager";
import { AdminContactInbox } from "./AdminContactInbox";
import { AdminVideosManager } from "./AdminVideosManager";
import { AdminCertificatesManager } from "./AdminCertificatesManager";
import { AdminReviewsManager } from "./AdminReviewsManager";
import { AdminSkbRequestsManager } from "./AdminSkbRequestsManager";
import { AdminTrafficAnalytics } from "./AdminTrafficAnalytics";
import { AdminIpLogTable } from "./AdminIpLogTable";
import { AdminWorkspaceTabs } from "./AdminWorkspaceTabs";
import { normalizeAdminTab } from "./admin-tabs";
import { lookupIpCountries } from "@/lib/ip-geo";
import { buildCertificateNo } from "@/lib/certificate";
import { parseReviewTags } from "@/lib/tryout-review";
import type { SubtestScoreMap } from "@/lib/scoring";

export const dynamic = "force-dynamic";

export default async function AdminTrafficDashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string; tab?: string }>;
}) {
  const user = await requireAdmin();
  const { range, tab } = await searchParams;
  const days = range === "30d" ? 30 : 7;
  const initialTab = normalizeAdminTab(tab);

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
    skbRequests,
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
    prisma.skbRequest.findMany({
      include: {
        user: { select: { name: true, email: true, role: true } },
        _count: { select: { votes: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 100,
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

  const dailySeries = Array.from(bucketMap.values()).map((d) => ({
    label: d.label,
    views: d.views,
    visitors: d.visitors.size,
  }));

  const topPaths = Array.from(pathCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8);

  const topReferrers = Array.from(referrerCounts.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5);

  const mobilePct = totalPageviews > 0 ? Math.round((mobileCount / totalPageviews) * 100) : 0;
  const desktopPct = totalPageviews > 0 ? 100 - mobilePct : 0;
  const unreadInboxCount = contactMessages.filter((c) => c.status === "NEW").length;
  const openSkbRequestsCount = skbRequests.filter((r) => r.status !== "DONE").length;

  const ipLogRows = visitorIpList.map((row) => {
    const geo = ipGeoMap.get(row.ip);
    return {
      ip: row.ip,
      countryCode: geo?.countryCode ?? null,
      country: geo?.country || "Tidak diketahui",
      city: geo?.city ?? null,
      userLabel: row.userLabel,
      deviceType: row.deviceType,
      lastPath: row.lastPath,
      hits: row.hits,
      lastSeenLabel: row.lastSeen.toLocaleString("id-ID", {
        day: "2-digit",
        month: "short",
        hour: "2-digit",
        minute: "2-digit",
        timeZone: "Asia/Jakarta",
      }),
    };
  });

  return (
    <AppShell
      user={user}
      mode="admin"
      title="Panel Administrator"
      activeAdminTab={initialTab}
    >
      <AdminWorkspaceTabs
        initialTab={initialTab}
        days={days}
        liveExamsCount={liveExamsCount}
        totalQuestions={totalQuestions}
        counts={{
          inboxTotal: contactMessages.length,
          inboxUnread: unreadInboxCount,
          users: registeredUsers.length,
          reviews: tryoutReviews.length,
          skbRequestsTotal: skbRequests.length,
          skbRequestsOpen: openSkbRequestsCount,
          announcements: announcements.length,
          certificates: issuedCertificates.length,
          videos: tutorialVideos.length,
          ipLog: ipLogRows.length,
        }}
        panels={{
          traffic: (
            <AdminTrafficAnalytics
              days={days}
              uniqueVisitors={uniqueVisitors}
              totalPageviews={totalPageviews}
              attemptsInPeriod={attemptsInPeriod}
              newUsersCount={newUsersCount}
              openReportsCount={openReportsCount}
              unreadInboxCount={unreadInboxCount}
              dailySeries={dailySeries}
              topReferrers={topReferrers}
              desktopPct={desktopPct}
              mobilePct={mobilePct}
              topPaths={topPaths}
            />
          ),
          inbox: (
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
          ),
          users: (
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
          ),
          reviews: (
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
          ),
          "skb-requests": (
            <AdminSkbRequestsManager
              initialItems={skbRequests.map((req) => ({
                id: req.id,
                title: req.title,
                instansi: req.instansi,
                notes: req.notes,
                status: req.status,
                voteCount: req._count.votes,
                authorName: req.user.name,
                authorEmail: req.user.email,
                authorRole: req.user.role,
                createdAtLabel: new Date(req.createdAt).toLocaleString("id-ID", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                  timeZone: "Asia/Jakarta",
                }),
              }))}
            />
          ),
          pengumuman: (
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
          ),
          sertifikat: (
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
          ),
          videos: (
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
          ),
          "ip-log": (
            <AdminIpLogTable
              days={days}
              topCountries={topCountries}
              rows={ipLogRows}
            />
          ),
        }}
      />
    </AppShell>
  );
}
