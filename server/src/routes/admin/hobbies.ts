import { Router } from "express";
import { prisma } from "../../db";
import { AppError } from "../../lib/errors";
import { parseBody } from "../../lib/validate";
import { hobbySchema } from "../../schemas";
import { assertMediaExists, dedupeImages } from "./media-helpers";

export const hobbiesRouter = Router();

const include = {
  images: { orderBy: { sortOrder: "asc" as const }, include: { media: true } },
};

function serialize(hobby: {
  id: string;
  nama: string;
  sortOrder: number;
  published: boolean;
  images: { id: string; mediaId: string; sortOrder: number; media: { url: string; alt: string } }[];
}) {
  return {
    id: hobby.id,
    nama: hobby.nama,
    sortOrder: hobby.sortOrder,
    published: hobby.published,
    images: hobby.images.map((image) => ({
      id: image.id,
      mediaId: image.mediaId,
      url: image.media.url,
      alt: image.media.alt,
      sortOrder: image.sortOrder,
    })),
  };
}

hobbiesRouter.get("/", async (_req, res) => {
  const hobbies = await prisma.hobby.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include,
  });
  res.json({ hobbies: hobbies.map(serialize) });
});

hobbiesRouter.post("/", async (req, res) => {
  const input = parseBody(hobbySchema, req.body);
  const images = dedupeImages(input.images);
  await assertMediaExists(images.map((image) => image.mediaId));
  const sortOrder = input.sortOrder ?? (await prisma.hobby.count());

  const hobby = await prisma.hobby.create({
    data: {
      nama: input.nama,
      sortOrder,
      published: input.published,
      images: {
        create: images.map((image, index) => ({
          mediaId: image.mediaId,
          sortOrder: index,
        })),
      },
    },
    include,
  });

  res.status(201).json({ hobby: serialize(hobby) });
});

hobbiesRouter.put("/:id", async (req, res) => {
  const id = req.params.id;
  const input = parseBody(hobbySchema, req.body);
  const images = dedupeImages(input.images);
  await assertMediaExists(images.map((image) => image.mediaId));

  const existing = await prisma.hobby.findUnique({ where: { id } });
  if (!existing) throw new AppError(404, "NOT_FOUND", "Hobi tidak ditemukan");

  const hobby = await prisma.$transaction(async (tx) => {
    await tx.hobbyImage.deleteMany({ where: { hobbyId: id } });
    return tx.hobby.update({
      where: { id },
      data: {
        nama: input.nama,
        sortOrder: input.sortOrder ?? existing.sortOrder,
        published: input.published,
        images: {
          create: images.map((image, index) => ({
            mediaId: image.mediaId,
            sortOrder: index,
          })),
        },
      },
      include,
    });
  });

  res.json({ hobby: serialize(hobby) });
});

hobbiesRouter.delete("/:id", async (req, res) => {
  await prisma.hobby.delete({ where: { id: req.params.id } });
  res.status(204).end();
});
