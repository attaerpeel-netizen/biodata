import { Router } from "express";
import { prisma } from "../../db";

export const dashboardRouter = Router();

dashboardRouter.get("/", async (_req, res) => {
  const [projects, publishedProjects, skills, certificates, messages, unread, media] =
    await Promise.all([
      prisma.project.count(),
      prisma.project.count({ where: { published: true } }),
      prisma.skill.count(),
      prisma.certificate.count(),
      prisma.contactMessage.count(),
      prisma.contactMessage.count({ where: { isRead: false } }),
      prisma.media.count(),
    ]);

  const recentMessages = await prisma.contactMessage.findMany({
    orderBy: { createdAt: "desc" },
    take: 5,
  });

  res.json({
    stats: {
      projects,
      publishedProjects,
      skills,
      certificates,
      messages,
      unread,
      media,
    },
    recentMessages,
  });
});
