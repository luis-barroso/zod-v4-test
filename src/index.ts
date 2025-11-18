import { z, type ZodType } from "zod";

const codeObjectSchema = <T extends ZodType>(codeEnum: T) =>
  z.object({ code: codeEnum });

export const codeObjectBackwardsCompatibilitySchema = <T extends ZodType>(
  codeEnum: T
) =>
  codeObjectSchema(codeEnum).transform((data) => ({
    type: data.code,
    code: data.code,
  }));
