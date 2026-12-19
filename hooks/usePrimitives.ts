"use client";

import { useState } from "react";

export function useAvatar() {
    const [failedSrc, setFailedSrc] = useState<string>();
    return { failedSrc, setFailedSrc };
}
