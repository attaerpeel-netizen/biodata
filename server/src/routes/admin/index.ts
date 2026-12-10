import { Router } from "express";
import { requireAuth } from "../../middleware/auth";
import { certificatesRouter } from "./certificates";
import { dashboardRouter } from "./dashboard";
import { educationRouter } from "./education";
import { experienceRouter } from "./experience";
import { hobbiesRouter } from "./hobbies";
import { mediaRouter } from "./media";
import { messagesRouter } from "./messages";
import { profileRouter } from "./profile";
import { projectsRouter } from "./projects";
import { settingsRouter } from "./settings";
import { skillsRouter } from "./skills";

export const adminRouter = Router();

adminRouter.use(requireAuth);
adminRouter.use("/dashboard", dashboardRouter);
adminRouter.use("/projects", projectsRouter);
adminRouter.use("/profile", profileRouter);
adminRouter.use("/skills", skillsRouter);
adminRouter.use("/experience", experienceRouter);
adminRouter.use("/hobbies", hobbiesRouter);
adminRouter.use("/education", educationRouter);
adminRouter.use("/certificates", certificatesRouter);
adminRouter.use("/messages", messagesRouter);
adminRouter.use("/settings", settingsRouter);
adminRouter.use("/media", mediaRouter);
