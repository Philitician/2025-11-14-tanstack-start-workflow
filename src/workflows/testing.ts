async function testingStep(data: string) {
  "use step";
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("testingStep");
  return {
    result: `${data} testingStep`,
  };
}

export async function testingWorkflow(data: string) {
  "use workflow";
  const result = await testingStep(data);
  return {
    workflow: "testingWorkflow",
    result,
  };
}
