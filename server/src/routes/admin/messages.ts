import { Router } from "express";
import { prisma } from "../../db";

export const messagesRouter = Router();

messagesRouter.get("/", async (_req, res) => {
  const [messages, unread] = await Promise.all([
    prisma.contactMessage.findMany({
      orderBy: [{ isRead: "asc" }, { createdAt: "desc" }],
      take: 200,
    }),
    prisma.contactMessage.count({ where: { isRead: false } }),
  ]);
  res.json({ messages, unread });
});

messagesRouter.patch("/:id/read", async (req, res) => {
  const message = await prisma.contactMessage.update({
    where: { id: req.params.id },
    data: { isRead: true },
  });
  res.json({ message });
});

messagesRouter.delete("/:id", async (req, res) => {
  await prisma.contactMessage.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
