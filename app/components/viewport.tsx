"use client";

import { Drawer, DrawerContent, DrawerTrigger } from "~/components/ui/drawer";
import { Button } from "./ui/button";
import { CodeView } from "./code-view";
import { useEditor } from "@craftjs/core";
import { useState } from "react";
import { getOutputCode } from "~/lib/code-gen";

export const Viewport = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="viewport flex-1 overflow-y-auto overflow-x-hidden">
      <div className={"craftjs-renderer w-full h-full"}>{children}</div>
    </div>
  );
};
