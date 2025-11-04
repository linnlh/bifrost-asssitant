"use client";

import { Copy, Check } from "lucide-react";
import { useState } from "react";
import { Address } from "viem";

import { Button } from "@/components/ui/button";

export default function CopyButton({
  copyText  
}: {
  copyText: Address | string | null;
}) {
  const [isCopied, setIsCopied] = useState(false);

  const copy = async () => {
    await navigator.clipboard.writeText(copyText ? copyText : "");
    setIsCopied(true);

    setTimeout(() => {
      setIsCopied(false);
    }, 1000);
  };

  return (
    <Button className="hover:cursor-pointer" variant="ghost" size="icon" onClick={copy}>
      {isCopied ? <Check className="size-4" /> : <Copy className="size-4" />}
    </Button>
  )
}