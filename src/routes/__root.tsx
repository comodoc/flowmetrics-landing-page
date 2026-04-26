import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";

import appCss from "../styles.css?url";

/* lovabletoseo:import-start */
import { lovabletoseoMeta, lovabletoseoLinks, lovabletoseoScripts } from "@/lovabletoseo/meta";
/* lovabletoseo:nav-import-start */
import { LovabletoseoNav } from "@/lovabletoseo/nav";
/* lovabletoseo:nav-import-end */
/* lovabletoseo:import-end */
function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "flowmetricsorg" },
      { name: "description", content: "FlowMetrics landing page showcases a SaaS analytics tool for B2B marketing teams." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "flowmetricsorg" },
      { property: "og:description", content: "FlowMetrics landing page showcases a SaaS analytics tool for B2B marketing teams." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "flowmetricsorg" },
      { name: "twitter:description", content: "FlowMetrics landing page showcases a SaaS analytics tool for B2B marketing teams." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/51272bfb-f312-4b1b-854a-508ac922ba01/id-preview-69b16e07--512c0d94-c286-4873-91a7-3b1b4b3de484.lovable.app-1777120939908.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/51272bfb-f312-4b1b-854a-508ac922ba01/id-preview-69b16e07--512c0d94-c286-4873-91a7-3b1b4b3de484.lovable.app-1777120939908.png" },
      // lovabletoseo:start
      ...lovabletoseoMeta,
      // lovabletoseo:end
    ],
    links: [
      {
        rel: "stylesheet",
        href: appCss,
      },
      // lovabletoseo:start
      ...lovabletoseoLinks,
      // lovabletoseo:end
    ],
    scripts: [
      // lovabletoseo:start
      ...lovabletoseoScripts,
      // lovabletoseo:end
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        {/* lovabletoseo:nav-start */}
        <LovabletoseoNav />
        {/* lovabletoseo:nav-end */}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  return <Outlet />;
}
