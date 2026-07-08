import { z } from "zod";

export const transactionSchema = z.object({
  type: z.enum(["income", "expense"], {
    message: "Transaction type is required.",
  }),
  amount: z
    .number({
      message: "Amount must be a valid number.",
    })
    .positive("Amount must be greater than zero.")
    .multipleOf(0.01, "Amount can have at most 2 decimal places.")
    .max(999999999.99, "Amount is too large."),
  source: z.enum(["Bank", "E-Wallet", "Cash"], {
    message: "Account source is required.",
  }),
  category_id: z
    .number({
      message: "Category must be selected.",
    })
    .int("Category must be a valid selection.")
    .positive("Category must be selected."),
  transaction_date: z
    .string({
      message: "Date is required.",
    })
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Please enter a valid date.",
    }),
  notes: z
    .string()
    .max(500, "Notes must be 500 characters or fewer.")
    .optional()
    .or(z.literal("")),
});

export type TransactionFormData = z.infer<typeof transactionSchema>;
