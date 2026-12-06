"use client";

import { useEffect, useState } from "react";

const SHOW_AFTER_MS = 5000;

/** Explains a long wait: the free API server sleeps when idle. */
export default function SlowServerNotice() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setVisible(true), SHOW_AFTER_MS);
    return () => clearTimeout(id);
  }, []);

  if (!visible) return null;

  return (
    <p role="status" className="px-4 py-3 text-center text-sm text-gray-500">
      Waking up the server. This can take up to a minute.
    </p>
  );
}
