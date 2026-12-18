"use client";

import { KeyRound } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { KeyDialog } from "@/components/studio/key-dialog";
import { useStudio } from "@/components/studio/app-context";
import { isCloud } from "@/lib/mode";
import { APP_NAME } from "./nav";

const link = "text-np-accent-text underline underline-offset-2 rounded-np-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-np-accent";

function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className={link} href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}

/** "Get started" dialog: how to get a Kie.ai key, then connect it. Mounted only while no key is set. */
export function GetStartedDialog() {
  const { getStartedOpen, setGetStartedOpen } = useStudio();
  const [keyOpen, setKeyOpen] = useState(false);
  return (
    <>
      <Dialog open={getStartedOpen} onOpenChange={setGetStartedOpen}>
        <DialogContent className="max-h-[90dvh] gap-6 overflow-y-auto sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Get started with {APP_NAME}</DialogTitle>
            <DialogDescription>
              {APP_NAME} generates images, video and audio through your own Kie.ai account. Kie.ai charges per
              generation: $5 buys 1,000 credits, and credits do not expire.{" "}
              {isCloud() ? "Your key stays in this browser." : "Your key stays on this computer."}
            </DialogDescription>
          </DialogHeader>
          <ol className="grid gap-3 text-[15px]">
            <li>
              <span className="font-medium">1. Sign up.</span> Create a free account at <Ext href="https://kie.ai">kie.ai</Ext>.
            </li>
            <li>
              <span className="font-medium">2. Add credits.</span> Top up from $5 on the{" "}
              <Ext href="https://kie.ai/pricing">pricing page</Ext>.
            </li>
            <li>
              <span className="font-medium">3. Create an API key.</span> Open{" "}
              <Ext href="https://kie.ai/api-key">kie.ai/api-key</Ext> and copy your key.
            </li>
            <li>
              <span className="font-medium">4. Paste it here.</span> Studio checks your balance and you can start creating.
            </li>
          </ol>
          <Button
            size="lg"
            onClick={() => {
              setGetStartedOpen(false);
              setKeyOpen(true);
            }}
          >
            <KeyRound /> Connect API key
          </Button>
        </DialogContent>
      </Dialog>
      <KeyDialog open={keyOpen} onOpenChange={setKeyOpen} />
    </>
  );
}
