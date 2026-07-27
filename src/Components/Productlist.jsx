import React from "react";
import NewArivals from "./NewArivals";
import TopRated from "./TopRated";

export default function Productlist() {
  return (
    <div className="mb-8 grid grid-cols-1 gap-4 px-4 pt-6 sm:px-6 md:px-10 lg:grid-cols-2 lg:px-[10vw]">
      <TopRated />
      <NewArivals />
    </div>
  );
}
