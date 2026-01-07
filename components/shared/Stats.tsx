import Image from "next/image";
import React from "react";

interface reputationProps {
  totalquestions: number;
  totalAnswers: number;
  reputation: number;
}
const Stats = ({
  totalquestions,
  totalAnswers,
  reputation,
}: reputationProps) => {
  return (
    <div className="grid sm:grid-cols-6 gap-2">
      <div className="sm:col-span-2 grid grid-cols-2 row-span-1 text-dark100_light900 background-light800_dark300 paragraph-regular sm:px-4 sm:py-2 p-2">
        <div className="text-sm text-center sm:pt-2 mx-1 col-span-1">{totalquestions} Questions </div>
        <div className="text-sm text-center sm:pt-2 mx-1 col-span-1">{totalAnswers} Answers</div>
      </div>
      <div className="sm:col-span-4 grid grid-cols-3 row-span-1 ">
        <div className=" col-span-1 text-sm flex gap-2 text-dark100_light900 background-light800_dark300 paragraph-regular sm:px-4 sm:py-2 px-2 py-1">
          <Image
            src="/assets/icons/gold-medal.svg"
            width={30}
            height={30}
            alt="gold"
          />
          <div>
            {Math.floor(reputation / 500)}
            <div className="text-xs">Gold Badges</div>
          </div>
        </div>
        <div className="col-span-1 text-sm flex gap-2 text-dark100_light900 background-light800_dark300 paragraph-regular sm:px-4 sm:py-2 px-2 py-1">
          <Image
            src="/assets/icons/silver-medal.svg"
            width={30}
            height={30}
            alt="gold"
          />
          <div>
            {Math.floor(reputation / 100)}
            <div className="text-xs">Silver Badges</div>
          </div>
        </div>
        <div className="col-span-1 text-sm flex gap-2 text-dark100_light900 background-light800_dark300 paragraph-regular sm:px-4 sm:py-2 px-1 py-1">
          <Image
            src="/assets/icons/bronze-medal.svg"
            width={30}
            height={30}
            alt="gold"
          />
          <div>
            {Math.floor(reputation / 10)}
            <div className="text-xs">Bronze Badges</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;
