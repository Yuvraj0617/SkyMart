import React from "react";
import NewArivals from "./NewArivals";
import TopRated from "./TopRated";

export default function Productlist() {
  return (
    <div className="px-[10vw] pt-[1.5vw] mb-8  grid grid-cols-1 lg:grid-cols-2 gap-3">
      <TopRated />
      <NewArivals />
    </div>
  );
}
