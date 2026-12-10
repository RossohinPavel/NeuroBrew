import * as v from "valibot";
import * as fields from "./fields.js";

export const LookupProjectQuerySchema = v.object({
  username: fields.UsernameInputSchema,
  name: fields.ProjectNameInputSchema,
});

export const ProjectResponseSchema = v.object({
  id: v.number(),
  userId: v.number(),
  name: v.string(),
  description: v.optional(v.string()),
  createdAt: v.string(),
  updatedAt: v.string(),
});

export const ListProjectsQuerySchema = v.object({
  username: fields.UsernameInputSchema,
});

export const ListProjectsResponseSchema = v.array(ProjectResponseSchema);

export const CreateProjectRequestSchema = v.object({
  name: fields.ProjectNameInputSchema,
  description: v.optional(v.pipe(
    v.string(),
    v.maxLength(255),
  )),
});

export type LookupProjectQuery = v.InferInput<typeof LookupProjectQuerySchema>;
export type ProjectResponse = v.InferOutput<typeof ProjectResponseSchema>;
export type ListProjectsQuery = v.InferInput<typeof ListProjectsQuerySchema>;
export type ListProjectsResponse = v.InferOutput<typeof ListProjectsResponseSchema>;
export type CreateProjectRequest = v.InferInput<typeof CreateProjectRequestSchema>;
