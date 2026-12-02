"use client";

import type { ToolItem } from "@/lib/tools";
import { AiTools } from "@/components/tools/AiTools";
import { CalcTools } from "@/components/tools/CalcTools";
import { DevTools } from "@/components/tools/DevTools";
import { ImageTools } from "@/components/tools/ImageTools";
import { PdfTools } from "@/components/tools/PdfTools";
import { TextTools } from "@/components/tools/TextTools";
import { UtilityMediaTools } from "@/components/tools/UtilityMediaTools";

export function ToolWorkspace({ tool }: { tool: ToolItem }) {
  switch (tool.engine) {
    case "image":
      return <ImageTools tool={tool} />;
    case "pdf":
      return <PdfTools tool={tool} />;
    case "calc":
      return <CalcTools tool={tool} />;
    case "dev":
      return <DevTools tool={tool} />;
    case "text":
      return <TextTools tool={tool} />;
    case "media":
      return <UtilityMediaTools tool={tool} />;
    case "ai":
      return <AiTools tool={tool} />;
  }
}
