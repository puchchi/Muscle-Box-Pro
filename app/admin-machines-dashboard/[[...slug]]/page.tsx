import { consoleRoute } from "@/pages/admin/machines/consoleServer";

const route = consoleRoute("admin");

export const generateMetadata = route.generateMetadata;
export default route.Page;
