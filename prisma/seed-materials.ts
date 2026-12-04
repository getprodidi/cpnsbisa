import { PrismaClient } from "@prisma/client";
import { TWK_MATERIALS } from "./materials-data/twk";
import { TIU_MATERIALS } from "./materials-data/tiu";
import { TKP_MATERIALS } from "./materials-data/tkp";
import { SKB_MATERIALS } from "./materials-data/skb";

const prisma = new PrismaClient();

async function main() {
  const allMaterials = [
    ...TWK_MATERIALS,
    ...TIU_MATERIALS,
    ...TKP_MATERIALS,
    ...SKB_MATERIALS,
  ];

  const topics = await prisma.topic.findMany({
    select: { id: true, slug: true, name: true },
  });
  const topicMap = new Map(topics.map((t) => [t.slug, t.id]));

  let created = 0;
  let updated = 0;
  let totalChars = 0;

  for (const m of allMaterials) {
    const topicId = topicMap.get(m.topicSlug);
    if (!topicId) {
      throw new Error(`Topic slug not found in DB: ${m.topicSlug} (material: ${m.slug})`);
    }

    const existing = await prisma.studyMaterial.findUnique({
      where: { slug: m.slug },
      select: { id: true },
    });

    await prisma.studyMaterial.upsert({
      where: { slug: m.slug },
      update: {
        topicId,
        title: m.title,
        summary: m.summary,
        contentMarkdown: m.contentMarkdown,
        estimatedReadMin: m.estimatedReadMin,
        orderNumber: m.orderNumber,
        isPublished: true,
      },
      create: {
        topicId,
        slug: m.slug,
        title: m.title,
        summary: m.summary,
        contentMarkdown: m.contentMarkdown,
        estimatedReadMin: m.estimatedReadMin,
        orderNumber: m.orderNumber,
        isPublished: true,
      },
    });

    totalChars += m.contentMarkdown.length;
    if (existing) updated++;
    else created++;
  }

  const finalCount = await prisma.studyMaterial.count({ where: { isPublished: true } });
  console.log(
    `Done! Updated: ${updated}, Created: ${created}, Total Published Materials: ${finalCount}, Total Content Length: ${totalChars.toLocaleString("id-ID")} chars.`
  );
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
