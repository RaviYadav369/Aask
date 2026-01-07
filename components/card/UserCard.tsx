import { GetTopInteractedTags } from "@/lib/actions/tag.action";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Badge } from "../ui/badge";
import Tags from "../shared/Tags";

interface Props {
  user: {
    _id: string;
    clerkId: string;
    picture: string;
    name: string;
    username: string;
  };
}

const UserCard = async ({ user }: Props) => {
  const interactedTags = await GetTopInteractedTags({ userId: user._id });
  return (
    <Link
      href={`profile/${user.clerkId}`}
      className=" shadow-light100_darknone max-xs:min-w-full xs:w-[260px] w-full"
    >
      <article className="background-light900_dark200 light-border flex sm:flex-col flex-row items-center sm:justify-center justify-around rounded-2xl border sm:p-8 p-3 ">
        <Image
          src={user.picture}
          alt="user profile picture"
          width={100}
          height={100}
          className="rounded-full"
        />
        <div>

        <div className="mt-4 sm:h3-bold body-regular text-center text-dark500_light500">
          {user.name}
          <p className="sm:h3-bold small-regular text-dark500_light500 sm:mt-2 mt-1">@{user.username}</p>
        </div>
        <div className="sm:mt-5 mt-3 ">
          {interactedTags.length > 0 ? (
            <div className="flex items-center gap-2">
              {interactedTags.map((tag) => (
                <Tags key={tag._id} _id={tag._id} name={tag.name} />
              ))}
            </div>
          ) : (
            <Badge>No Tags Yet</Badge>
          )}
        </div>
        </div>
      </article>
    </Link>
  );
};

export default UserCard;
