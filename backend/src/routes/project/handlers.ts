import type * as contracts from "@shared/contracts";
import * as tables from "../../database/index.js";
import { and, eq } from "drizzle-orm";
import type { RouteHandler } from "fastify";


export const getProject: RouteHandler<{
  Body: contracts.GetProjectRequest;
  Reply: contracts.ProjectResponse;
}> = async (req, res) => {
  const { username, name } = req.body;

  const [result] = await req.server.drizzle
    .select({ project: tables.project })
    .from(tables.project)
    .innerJoin(tables.profile, and(
      eq(tables.project.userId, tables.profile.userId),
      eq(tables.profile.username, username),
    ))
    .where(eq(tables.project.name, name))
    .limit(1);

  if (!result) {
    throw req.server.httpErrors.notFound("Project not found");
  }

  return res.code(200).send({
    ...result.project,
    description: result.project.description ?? undefined,
    createdAt: result.project.createdAt.toISOString(),
    updatedAt: result.project.updatedAt.toISOString(),
  });
};

export const listProjects: RouteHandler<{
  Body: contracts.ListProjectsRequest;
  Reply: contracts.ListProjectsResponse;
}> = async (req, res) => {
  const { username } = req.body;

  const projects = await req.server.drizzle
    .select({ project: tables.project })
    .from(tables.project)
    .innerJoin(tables.profile, eq(tables.profile.userId, tables.project.userId))
    .where(eq(tables.profile.username, username));

  return res.code(200).send(projects.map(({ project }) => ({
    ...project,
    description: project.description ?? undefined,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
  })));
};

export const createProject: RouteHandler<{
  Body: contracts.CreateProjectRequest;
  Reply: contracts.ProjectResponse;
}> = async (req, res) => {
  const project = await req.server.drizzle.transaction(async (tx) => {
    const [project] = await tx
      .insert(tables.project)
      .values({
        userId: req.user.userId,
        name: req.body.name,
        description: req.body.description || null,
      })
      .onConflictDoNothing({ target: [tables.project.userId, tables.project.name] })
      .returning();

    if (!project) {
      throw req.server.httpErrors.conflict("Project name is already in use");
    }

    await tx
      .insert(tables.file)
      .values({
        projectId: project.id,
        type: "agentsmd",
        name: "AGENTS.md",
        content: `# ${project.name}`,
      });

    return project;
  });

  return res.code(201).send({
    ...project,
    description: project.description ?? undefined,
    createdAt: project.createdAt.toISOString(),
    updatedAt: project.updatedAt.toISOString(),
  });
};

// Удаляет проект текущего пользователя вместе с его файлами.
export const deleteProject: RouteHandler<{
  Body: contracts.DeleteProjectRequest;
}> = async (req, res) => {
  const result = await req.server.drizzle
    .delete(tables.project)
    .where(and(
      eq(tables.project.userId, req.user.userId),
      eq(tables.project.name, req.body.name),
    ));

  if (result.count === 0) {
    throw req.server.httpErrors.notFound("Project not found");
  }

  return res.code(204).send();
};

