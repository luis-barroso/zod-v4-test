import { z } from "zod";

const partOfDayGuard = (
  value: string
): value is "AFTERNOON" | "EVENING" | "MORNING" | "NIGHT" => {
  return (
    value === "AFTERNOON" ||
    value === "EVENING" ||
    value === "MORNING" ||
    value === "NIGHT"
  );
};

const partOfDaySchema = z.string().transform((value, context) => {
  if (partOfDayGuard(value)) {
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
