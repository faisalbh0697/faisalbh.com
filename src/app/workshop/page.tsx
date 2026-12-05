import { redirect } from "next/navigation";
import { workshopConfig } from "@/lib/workshop";

export default function WorkshopRedirectPage() {
  redirect(workshopConfig.path);
}
