"use client";

import { useAuth } from "@/app/context/AuthContext";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

//GET TOOLS READY
//read auth state

const MyBookingsPage = () => {
  const { session, isReady } = useAuth();

  //ctrl navigation
  const router = useRouter();

  //Redirect only after auth is ready
  useEffect(() => {
    if (isReady && !session) {
      router.push("/login?next=/my-bookings");
    }
  }, [isReady, session, router]); //Run this effect after the component renders, and run it again if isReady, session, or router changes.

  //restoring still
  if (!isReady) {
    return <div>Loading...</div>;
  }

  // Avoid briefly rendering private content before redirect
  if (!session) {
    return null;
  }

  // user is allowed
  return (
    <main>
      <h1>My Bookings</h1>
      <p>Hello, {session.content.user.name}</p>
    </main>
  );
};

export default MyBookingsPage;
