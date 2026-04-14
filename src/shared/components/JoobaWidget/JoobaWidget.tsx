"use client";
import { FC } from "react";
import { useJooba } from "@/shared/hooks/use-jooba/use-jooba.hook";
import useAuthStore from "@/shared/stores/auth.store";

const JoobaWidget: FC<{ gameId?: number }> = ({ gameId }) => {
  const user = useAuthStore((s) => s.user);
  const { containerRef, isAvailable } = useJooba({
    playerId: user?.id ? String(user.id) : null,
    gameId,
  });

  return (
    <div
      ref={containerRef}
      id="jooba-container-root"
      className="w-full"
      style={{ display: isAvailable ? "block" : "none" }}
    />
  );
};

export default JoobaWidget;
