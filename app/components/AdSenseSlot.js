"use client";

import { useEffect, useMemo } from "react";

export default function AdSenseSlot({ slot, className }) {
  const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

  const enabled = useMemo(() => {
    return Boolean(client && slot);
  }, [client, slot]);

  useEffect(() => {
    if (!enabled) return;
    try {
      window.adsbygoogle = window.adsbygoogle || [];
      window.adsbygoogle.push({});
    } catch {
    }
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div className={className}>
      <ins
        className="adsbygoogle block"
        style={{ display: "block" }}
        data-ad-client={client}
        data-ad-slot={slot}
        data-ad-format="auto"
        data-full-width-responsive="true"
      />
    </div>
  );
}

