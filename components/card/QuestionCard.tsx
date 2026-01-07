import React from "react";
import Link from "next/link";
import Tags from "../shared/Tags";
import Metric from "../shared/Metric";
import { formatNumber, getTimeStamp } from "@/lib/utils";
import { SignedIn } from "@clerk/nextjs";
import EditDeleteIcons from "../shared/EditDeleteIcons";

interface Props {
  _id: string;
  title: string;
  tags: {
    _id: string;
    name: string;
  }[];
  author: {
    _id: string;
    clerkId: string;
    name: string;
    picture: string;
  };
  clerkId?: string | null;
  upvotes: string[];
  views: number;
  answers: Array<object>;
  createdAt: Date;
}

const QuestionCard = ({
  _id,
  clerkId,
  title,
  tags,
  author,
  views,
  answers,
  upvotes,
  createdAt,
}: Props) => {

  const showEditDelete = clerkId &&  clerkId=== author.clerkId
  return (
    <div className="card-wrapper rounded-[10px] sm:p-4 p-2">
      <div className="sm:flex relative sm:items-start sm:justify-between sm:gap-3 gap-1 sm:flex-row">
        <div className="w-full flex justify-between flex-col-reverse">
          <span className="subtle-regular text-dark400_light700 line-clamp-1 flex sm:hidden">
            {getTimeStamp(createdAt)}
          </span>
          <Link href={`/question/${_id}`}>
            <h3 className="sm:h3-semibold paragraph-semibold text-dark200_light900 line-clamp-1 flex-1">
              {title}
            </h3>
          </Link>
        </div>
        <div className="absolute top-8 right-1 sm:hidden">
          <SignedIn>
          {showEditDelete && (

            <EditDeleteIcons
            type="question"
            itemId = {JSON.stringify(_id)}            
            />
          )}
        </SignedIn>
        </div>
        <div className="hidden sm:block">

   
        <SignedIn>
          {showEditDelete && (

            <EditDeleteIcons
            type="question"
            itemId = {JSON.stringify(_id)}            
            />
          )}
        </SignedIn>
           </div>
      </div>
      <div className="sm:mt-3.5 mt-2 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <Tags key={tag._id} _id={tag._id} name={tag.name} />
        ))}
      </div>
      <div className="flex-between sm:mt-6 mt-3 w-full flex-wrap ">
        <Metric
          imgUrl={author.picture}
          alt="user"
          value={author.name}
          title={`- asked ${getTimeStamp(createdAt)}`}
          href={`/profile/${author.clerkId}`}
          isAuthor
          textStyle="sm:body-medium body-regular text-dark400_light700"
        />
        <div className="flex-between gap-3">
          <Metric
            imgUrl="/assets/icons/like.svg"
            alt="upvotes"
            value={formatNumber(upvotes.length)}
            title=" Votes"
            textStyle="small-medium text-dark400_light800"
          />
          <Metric
            imgUrl="/assets/icons/message.svg"
            alt="message"
            value={formatNumber(answers.length)}
            title=" Answers"
            textStyle="small-medium text-dark400_light800"
          />
          <Metric
            imgUrl="/assets/icons/eye.svg"
            alt="views"
            value={formatNumber(views)}
            title=" Views"
            textStyle="small-medium text-dark400_light800"
          />
        </div>
      </div>
    </div>
  );
};

export default QuestionCard;
