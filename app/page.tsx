import FillPrimaryButton from "@/components/Helper/FillPrimaryButton";
import FillWhiteButton from "@/components/Helper/FillWhiteButton";
import PrimaryBorderButton from "@/components/Helper/PrimaryBorderButton";
import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="overflow-hidden h-full w-[800px] mx-auto pt-20 pb-20">
      <div className="mb-10">
        <div className="text-center">
          <h1 className="text-2xl mb-3">Button 1</h1>
          <FillPrimaryButton>This is Button 1</FillPrimaryButton>
        </div>
        <div className="text-center mt-8">
          <h1 className="text-2xl mb-3">Button 1 with Link</h1>
          <Link href="#" className="no-underline">
            <FillPrimaryButton>This is Button 1</FillPrimaryButton>
          </Link>
        </div>
      </div>

      <div className="mb-10">
        <div className="text-center">
          <h1 className="text-2xl mb-3">Button 2</h1>
          <FillWhiteButton>This is Button 2</FillWhiteButton>
        </div>
        <div className="text-center mt-8">
          <h1 className="text-2xl mb-3">Button 2 with Link</h1>
          <Link href="#" className="no-underline">
            <FillWhiteButton>This is Button 2</FillWhiteButton>
          </Link>
        </div>
      </div>

      <div className="mb-10">
        <div className="text-center">
          <h1 className="text-2xl mb-3">Button 3</h1>
          <PrimaryBorderButton>This is Button 3</PrimaryBorderButton>
        </div>
        <div className="text-center mt-8">
          <h1 className="text-2xl mb-3">Button 3 with Link</h1>
          <Link href="#" className="no-underline">
            <PrimaryBorderButton>This is Button 3</PrimaryBorderButton>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default page;
