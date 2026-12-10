import { Router } from "express";
import { prisma } from "../../db";
import { settingsToObject } from "../../lib/settings";
import { parseBody } from "../../lib/validate";
import { settingsSchema } from "../../schemas";

export const settingsRouter = Router();

settingsRouter.get("/", async (_req, res) => {
  const rows = await prisma.setting.findMany();
  res.json({ settings: settingsToObject(rows) });
});

settingsRouter.put("/", async (req, res) => {
  const input = parseBody(settingsSchema, req.body);
  await prisma.$transaction(
    Object.entries(input).map(([key, value]) =>
      prisma.setting.upsert({
        where: { key },
        create: { key, value },
        update: { value },
      }),
    ),
  );
  const rows = await prisma.setting.findMany();
  res.json({ settings: settingsToObject(rows) });
});
