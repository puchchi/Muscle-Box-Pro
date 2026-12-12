import { consoleRoute } from "@/pages/admin/machines/consoleServer";

const route = consoleRoute("partner");

export const generateMetadata = route.generateMetadata;
export default route.Page;
