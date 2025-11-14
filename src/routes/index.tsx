import { testingWorkflow } from "@/workflows/testing";
import { createFileRoute } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { start } from "workflow/api";

const testWorkflowFunction = createServerFn({ method: "POST" })
  .inputValidator((d: string) => d)
  .handler(async ({ data }) => {
    const result = await start(testingWorkflow, [data]);
    console.log(result.runId);
    return { runId: result.runId };
  });

export const Route = createFileRoute("/")({ component: App });

function App() {
  return (
    <div>
      <h1>Home</h1>
      <button
        onClick={async () => {
          const result = await testWorkflowFunction({ data: "test" });
          console.log(result);
        }}
      >
        Testing
      </button>
    </div>
  );
}
