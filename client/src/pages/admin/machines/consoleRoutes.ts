export type ConsoleRoute = { id: string; path: string; title: string };

// Static paths come before any path with a parameter so that "new" is never read as an id.
export const CONSOLE_ROUTES: readonly ConsoleRoute[] = [
  { id: "machines", path: "", title: "Machines" },
  { id: "machine-new", path: "new", title: "Add machine" },
  { id: "account", path: "account", title: "Account" },
  { id: "alerts", path: "alerts", title: "Alerts" },
  { id: "apps", path: "apps", title: "App updates" },
  { id: "ads", path: "ads", title: "Ads" },
  { id: "ad", path: "ads/:adId", title: "Ad" },
  { id: "assets", path: "assets", title: "Machine assets" },
  { id: "customers", path: "customers", title: "Website customers" },
  { id: "customer", path: "customers/:customerId", title: "Customer" },
  { id: "device-settings", path: "device-settings", title: "Machine settings" },
  { id: "discounts", path: "discounts", title: "Discounts" },
  { id: "discount-new", path: "discounts/new", title: "Add discount" },
  { id: "discount", path: "discounts/:promoId", title: "Discounts" },
  { id: "feedback", path: "feedback", title: "Customer feedback" },
  { id: "goods", path: "goods", title: "Drinks" },
  { id: "good-new", path: "goods/new", title: "New drink" },
  { id: "good", path: "goods/:goodsId", title: "Drink" },
  { id: "inventory", path: "inventory", title: "Stock" },
  { id: "inventory-costs", path: "inventory/costs", title: "Drink costs" },
  { id: "inventory-history", path: "inventory/history", title: "Stock history" },
  { id: "inventory-items", path: "inventory/items", title: "Stock items" },
  { id: "inventory-warehouses", path: "inventory/warehouses", title: "Warehouses" },
  { id: "logs", path: "logs", title: "Machine logs" },
  { id: "materials", path: "materials", title: "Ingredients" },
  { id: "new-products", path: "new-products", title: "New badges" },
  { id: "new-product-new", path: "new-products/new", title: "Add new badge" },
  { id: "new-product", path: "new-products/:promoId", title: "New badges" },
  { id: "operators", path: "operators", title: "Operators" },
  { id: "orders", path: "orders", title: "Machine orders" },
  { id: "order", path: "orders/:orderId", title: "Machine order" },
  { id: "qr", path: "qr", title: "QR and logo" },
  { id: "redeem-codes", path: "redeem-codes", title: "Redeem codes" },
  { id: "redeem-code-new", path: "redeem-codes/new", title: "Add redeem code" },
  { id: "redeem-code", path: "redeem-codes/:code", title: "Redeem code" },
  { id: "shop-orders", path: "shop-orders", title: "Website orders" },
  { id: "shop-order", path: "shop-orders/:orderId", title: "Website order" },
  { id: "statistics", path: "statistics", title: "Reports" },
  { id: "sync", path: "sync", title: "Live on machines" },
  { id: "voices", path: "voices", title: "Voice prompts" },
  { id: "unregistered", path: "unregistered", title: "Unregistered machines" },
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
