import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

const TraceabilityModule = buildModule("TraceabilityModule", (m) => {
  const traceability = m.contract("Traceability");

  return { traceability };
});

export default TraceabilityModule;