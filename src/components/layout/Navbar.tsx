"use client";

import React from "react";
import { useRouter } from "next/navigation";
import AnnouncementTicker from "../editorial/AnnouncementTicker";
import EditorialNavbar from "../editorial/EditorialNavbar";

interface NavbarProps {
  onOpenPostListing?: () => void;
  onOpenVerify?: () => void;
  onOpenInbox?: () => void;
  unreadMessagesCount?: number;
}

export default function Navbar({
  onOpenPostListing,
  onOpenVerify,
  onOpenInbox,
  unreadMessagesCount = 2,
}: NavbarProps) {
  const router = useRouter();

  return (
    <>
      <AnnouncementTicker />
      <EditorialNavbar
        onOpenPostListing={onOpenPostListing || (() => router.push("/my-listings/create"))}
        onOpenVerify={onOpenVerify || (() => router.push("/verify-work"))}
        onOpenInbox={onOpenInbox || (() => router.push("/requests"))}
        unreadMessagesCount={unreadMessagesCount}
      />
    </>
  );
}
