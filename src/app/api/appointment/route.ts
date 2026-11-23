import { appointmentSchema } from "@/lib/validators";
import { handleSubmission } from "@/lib/handleSubmission";
import { Appointment } from "@/lib/mongodb";

export async function POST(req: Request) {
  return handleSubmission(req, appointmentSchema, (data) => Appointment().create({ ...data, website: undefined }));
}
