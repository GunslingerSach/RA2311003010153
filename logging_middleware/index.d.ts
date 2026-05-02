type Stack = "backend" | "frontend";
type Level = "debug" | "info" | "warn" | "error" | "fatal";
type BackendPackage = "cache" | "controller" | "cron_job" | "db" | "domain" | "handler" | "repository" | "route" | "service";
type FrontendPackage = "api" | "component" | "hook" | "page" | "state" | "style";
type CommonPackage = "auth" | "config" | "middleware" | "utils";
type Package = BackendPackage | FrontendPackage | CommonPackage;
/**
 * Reusable Logging Middleware for Affordmed Test Server
 * @param stack - Stack type ("backend" or "frontend")
 * @param level - Log severity level
 * @param pkg - The package/module the log originated from
 * @param message - The log message describing the event
 */
export declare function Log(stack: Stack, level: Level, pkg: Package, message: string): Promise<any>;
export {};
//# sourceMappingURL=index.d.ts.map