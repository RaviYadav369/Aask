import Link from "next/link";
import React from "react";
import { Badge } from "../ui/badge";

interface props {
  _id:string;
  name: string;
  totalQuestions?: number;
  showCount?: boolean;
}

const Tags = ({ _id, name, totalQuestions, showCount }: props) => {
  return (
    <Link href={`/tags/${_id}`} className="flex justify-between gap-2">
    <Badge className="sm:subtle-medium base-regular background-light800_dark300 text-light400_light500 rounded-md border-none sm:px-4 sm:py-2 px-2 py-1 uppercase">
      {name}
    </Badge>
      {showCount && (<p className="small-medium text-dark500_light700">{totalQuestions}</p> )}
    </Link>
  )
};

export default Tags;
