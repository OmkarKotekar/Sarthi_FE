"use client";

import { useState } from "react";

export function useComponentLibraryShowcase() {
    const [marketingEnabled, setMarketingEnabled] = useState(true);
    const [selectedPlan, setSelectedPlan] = useState("team");
    const [selectedDate, setSelectedDate] = useState<Date | null>(null);
    const [activeWorkspace, setActiveWorkspace] = useState("studio");
    const [selectedTab, setSelectedTab] = useState("overview");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [toastMessage, setToastMessage] = useState("");
    const [isUnread, setIsUnread] = useState(true);
    const [lastComment, setLastComment] = useState("");

    return {
        marketingEnabled,
        setMarketingEnabled,
        selectedPlan,
        setSelectedPlan,
        selectedDate,
        setSelectedDate,
        activeWorkspace,
        setActiveWorkspace,
        selectedTab,
        setSelectedTab,
        isModalOpen,
        setIsModalOpen,
        isDrawerOpen,
        setIsDrawerOpen,
        toastMessage,
        setToastMessage,
        isUnread,
        setIsUnread,
        lastComment,
        setLastComment,
    };
}
