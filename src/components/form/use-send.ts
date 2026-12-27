import { useState, useTransition } from "react";
import type { ActionResult } from "@/types/action-result";

interface Options<Result> {
  /** Runs once, after the shop said yes. */
  then?: (result: Result) => void;
  /** The page is left after a yes, so the button stays busy until the next page is there. */
  leaves?: boolean;
}

/** Sends the answers of a form to the shop, one time for each press. */
export function useSend<Result extends ActionResult, Answers = FormData>(work: (answers: Answers) => Promise<Result | ActionResult>, { then, leaves }: Options<Result | ActionResult> = {}) {
  const [isSending, startSending] = useTransition();
  const [result, setResult] = useState<Result | ActionResult>();
  const busy = isSending || Boolean(leaves && result?.success);
  return {
    busy,
    result,
    send: (answers: Answers) => {
      if (busy) return;
      setResult(undefined);
      startSending(async () => {
        const answer = await work(answers).catch((): ActionResult => ({ success: false, message: "", status: 0 }));
        setResult(answer);
        if (answer.success) then?.(answer);
      });
    },
  };
}

/** The same for a button without a form. */
export const usePress = (work: () => Promise<ActionResult>, options?: Options<ActionResult>) => useSend<ActionResult, unknown>(work, options);
