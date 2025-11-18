import { z } from "zod";

const partOfDaySchema = z.string().transform((value, context) => {
  const validValues = ["AFTERNOON", "EVENING", "MORNING", "NIGHT"];
  if (validValues.includes(value)) {
    return value;
  }

  context.addIssue({
    code: "custom",
    message: "Not a valid part of day value",
  });

  return z.NEVER;
});

const inputSchema = z.object({
  partOfDay: partOfDaySchema,
});

const myFunction = async (
  input: z.infer<typeof inputSchema>
): Promise<string> => {
  return input.partOfDay;
};

interface MyInterface {
  myFunction: (input: z.infer<typeof inputSchema>) => Promise<string>;
}

export const myObject: MyInterface = {
  myFunction: z
    .function({
      input: [inputSchema],
      output: z.string(),
    })
    .implementAsync(myFunction),
};

// Error that I get:
//
// Type '$InferOuterFunctionTypeAsync<ZodTuple<readonly [ZodObject<{ partOfDay: ZodPipe<ZodString, ZodTransform<"AFTERNOON" | "EVENING" | "MORNING" | "NIGHT", string>>; }, $strip>], null>, ZodString>' is not assignable to type '(input: { partOfDay: "AFTERNOON" | "EVENING" | "MORNING" | "NIGHT"; }) => Promise<string>'.
//   Type 'MaybeAsync<string>' is not assignable to type 'Promise<string>'.
//     Type 'string' is not assignable to type 'Promise<string>'.
