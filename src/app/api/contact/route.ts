import { contactSchema } from "@/lib/validators";
import { handleSubmission } from "@/lib/handleSubmission";
import { ContactMessage } from "@/lib/mongodb";

export async function POST(req: Request) {
  return handleSubmission(req, contactSchema, (data) => ContactMessage().create({ ...data, website: undefined }));
}
