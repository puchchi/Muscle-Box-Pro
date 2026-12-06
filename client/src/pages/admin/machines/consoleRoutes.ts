export type ConsoleRoute = { id: string; path: string; title: string };

// Static paths come before any path with a parameter so that "new" is never read as an id.
export const CONSOLE_ROUTES: readonly ConsoleRoute[] = [
  { id: "machines", path: "", title: "Machines" },
  { id: "machine-new", path: "new", title: "Add machine" },
  { id: "apps", path: "apps", title: "App versions" },
  { id: "ads", path: "ads", title: "Ads" },
  { id: "ad", path: "ads/:adId", title: "Ad" },
  { id: "assets", path: "assets", title: "Machine assets" },
  { id: "customers", path: "customers", title: "Customers" },
  { id: "customer", path: "customers/:customerId", title: "Customer" },
  { id: "discounts", path: "discounts", title: "Discounts" },
  { id: "discount-new", path: "discounts/new", title: "Add discount" },
  { id: "discount", path: "discounts/:promoId", title: "Discounts" },
  { id: "feedback", path: "feedback", title: "Feedback" },
  { id: "goods", path: "goods", title: "Goods library" },
  { id: "good-new", path: "goods/new", title: "New goods" },
  { id: "good", path: "goods/:goodsId", title: "Goods" },
  { id: "inventory", path: "inventory", title: "Stock" },
  { id: "inventory-costs", path: "inventory/costs", title: "Cost of drinks" },
  { id: "inventory-history", path: "inventory/history", title: "Stock history" },
  { id: "inventory-items", path: "inventory/items", title: "Stock items" },
  { id: "inventory-warehouses", path: "inventory/warehouses", title: "Warehouses" },
  { id: "logs", path: "logs", title: "Machine logs" },
  { id: "materials", path: "materials", title: "Materials" },
  { id: "new-products", path: "new-products", title: "New products" },
  { id: "new-product-new", path: "new-products/new", title: "Add new-product promotion" },
  { id: "new-product", path: "new-products/:promoId", title: "New products" },
  { id: "operators", path: "operators", title: "Operators" },
  { id: "orders", path: "orders", title: "Machine orders" },
  { id: "order", path: "orders/:orderId", title: "Machine order" },
  { id: "powders", path: "powders", title: "Powders" },
  { id: "qr", path: "qr", title: "QR and logo" },
  { id: "redeem-codes", path: "redeem-codes", title: "Redeem codes" },
  { id: "redeem-code-new", path: "redeem-codes/new", title: "Add redeem code" },
  { id: "redeem-code", path: "redeem-codes/:code", title: "Redeem code" },
  { id: "shop-orders", path: "shop-orders", title: "Shop orders" },
  { id: "shop-order", path: "shop-orders/:orderId", title: "Shop order" },
  { id: "statistics", path: "statistics", title: "Statistics" },
  { id: "voices", path: "voices", title: "Voice prompts" },
  { id: "machine", path: ":sn", title: "Machine" },
  { id: "machine-files", path: ":sn/files", title: "Machine files" },
];

export type MatchedRoute = { route: ConsoleRoute; params: Record<string, string> };

export function matchConsoleRoute(slug: string[] | undefined): MatchedRoute | null {
  const segments = slug ?? [];
  for (const route of CONSOLE_ROUTES) {
    const parts = route.path === "" ? [] : route.path.split("/");
    if (parts.length !== segments.length) continue;
    const params: Record<string, string> = {};
    const fits = parts.every((part, i) => {
      if (!part.startsWith(":")) return part === segments[i];
      params[part.slice(1)] = decodeURIComponent(segments[i]!);
      return true;
    });
    if (fits) return { route, params };
  }
  return null;
}
