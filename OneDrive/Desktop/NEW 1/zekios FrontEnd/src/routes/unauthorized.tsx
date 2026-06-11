import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/unauthorized")({
  component: () => (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <h1 className="text-3xl font-bold mb-2">Unauthorized</h1>
        <p className="text-muted-foreground mb-4">You don't have access to this section.</p>
        <Link to="/login" className="text-primary hover:underline">Back to login</Link>
      </div>
    </div>
  ),
});
