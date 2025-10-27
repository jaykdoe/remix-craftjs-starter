import { useEditor } from "@craftjs/core";
import React from "react";

export const ControlPanel = () => {
  const { active, related } = useEditor((state, query) => {
    // TODO: handle multiple selected elements
    const currentlySelectedNodeId = query.getEvent("selected").first();
    return {
      active: currentlySelectedNodeId,
      related:
        currentlySelectedNodeId && state.nodes[currentlySelectedNodeId].related,
    };
  });

  return (
    <div className="w-full bg-background border-l border-border h-full overflow-y-auto">
      <h3 className="py-3 px-4 border-b border-border text-md font-semibold text-foreground bg-muted">
        Control Panel
      </h3>
      {active && related.toolbar && React.createElement(related.toolbar)}
    </div>
  );
};
