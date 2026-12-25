import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
export function formResolver(contact: boolean) {
  return zodResolver(
    z.object({
      email: z.string().trim().email("Please enter a valid email."),
      message: contact
        ? z.string().trim().min(10, "Write at least ten characters.")
        : z.string(),
    }),
  );
}
