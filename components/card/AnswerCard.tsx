import React from "react";
import Metric from "../shared/Metric";
import { getTimeStamp } from "@/lib/utils";

import ParsedHtml from "../shared/ParsedHtml";
import EditDeleteIcons from "../shared/EditDeleteIcons";
import { SignedIn } from "@clerk/nextjs";

interface Props {
  _id: string;
  clerkId?: string | null;
  content: string;
  upvotes: string[];
  downvotes: number;
  author: {
    _id: string;
    name: string;
    clerkId: string;
    picture: string;
  };
  createdAt: Date;
}

const AnswerCard = ({
  _id,
  content,
  clerkId,
  upvotes,
  downvotes,
  author,
  createdAt,
}: Props) => {
  const showEditDelete = clerkId && clerkId === author.clerkId
  return (
    <>
      <div className="card-wrapper rounded-[10px] p-2">
        <div className="sm:flex relative sm:items-start sm:justify-between sm:gap-3 gap-1 sm:flex-row">
          <div className="flex-between sm:mt-3 mt-3 w-full flex-wrap ">
            <Metric
              imgUrl={author.picture}
              alt="user"
              value={author.name}
              title={`- replied ${getTimeStamp(createdAt)}`}
              href={`/profile/${clerkId}`}
              isAuthor
              textStyle="body-medium text-dark400_light700"
            />
            <span className="subtle-regular text-dark400_light700 line-clamp-1 flex sm:hidden">
              {getTimeStamp(createdAt)}
            </span>
          </div>
          <div className="absolute top-8 right-1 sm:hidden">
            <SignedIn>
              {showEditDelete && (

                <EditDeleteIcons
                  type="answer"
                  itemId={JSON.stringify(_id)}
                />
              )}
            </SignedIn>
          </div>
          <div className="hidden sm:block">
            <SignedIn>
              {showEditDelete && (

                <EditDeleteIcons
                  type="answer"
                  itemId={JSON.stringify(_id)}
                />
              )}
            </SignedIn>
          </div>
        </div>

        <div className=" sm:mt-4 mt-3 max-w-fit flex-wrap ">
          <ParsedHtml data={content} />
        </div>
      </div>
    </>
  );
};

export default AnswerCard;
