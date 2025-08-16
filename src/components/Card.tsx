import React from "react";
export default function CommunityCard({ name, members }: { name: string; members: number }) {
  return (
    <div className="community-card">
      <h3>{name}</h3>
      <span>{members} membros</span>
    </div>
  );
}