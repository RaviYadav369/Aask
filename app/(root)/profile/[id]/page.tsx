import { Button } from "@/components/ui/button";
import { getUserInfo } from "@/lib/actions/user.action";
import { URLProps } from "@/types";
import { SignedIn, auth } from "@clerk/nextjs";
import Image from "next/image";
import Link from "next/link";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { getMonthAndYear, removeProtocol } from "@/lib/utils";
import { ProfileLink } from "@/components/shared/ProfileLink";
import QuestionTab from "@/components/shared/QuestionTab";
import AnswerTab from "@/components/shared/AnswerTab";
import Stats from "@/components/shared/Stats";

const page = async ({ params, searchParams }: URLProps) => {
  const { userId: clerkId } = auth();
  const userInfo = await getUserInfo({ userId: params.id });
  return (
    <>
      <div className="sm:flex relative flex-col-reverse items-start justify-between sm:flex-row">
        <div className="flex flex-col items-start sm:gap-4 gap-2 lg:flex-row">
          <Image
            src={userInfo?.user.picture}
            alt="profile image"
            width={140}
            height={140}
            className="rounded-full object-cover w-20 h-20"
          />
          <div className="sm:mt-3 mt-1">
            <h2 className="sm:h2-bold body-regular  text-dark100_light900">
              {userInfo.user.name}
            </h2>
          <p className="sm:paragraph-regular small-regular text-dark200_light800">
              @{userInfo.user.username}
            </p>
            <div className="flex sm:mt-5 mt-2 flex-wrap items-center justify-start sm:gap-5 gap-2 ">
              {userInfo.user?.portfoliowebsite && (
                <ProfileLink
                  imgUrl="/assets/icons/link.svg"
                  href={userInfo.user.portfoliowebsite}
                  title={removeProtocol(userInfo.user.portfoliowebsite)}
                />
              )}
              {userInfo.user?.location && (
                <ProfileLink
                  imgUrl="/assets/icons/location.svg"
                  title={userInfo.user.location}
                />
              )}
              <ProfileLink
                imgUrl="/assets/icons/calendar.svg"
                title={`Joined ${getMonthAndYear(userInfo.user.joinedAt)}`}

              />
            </div>
            {userInfo.user?.bio && (
              <p className="sm:paragraph-regular small-regular text-dark400_light800 sm:mt-5 mt-2">
                {userInfo.user.bio}
              </p>
            )}
          </div>
        </div>
        <div className="absolute top-3 right-3 sm:hidden">
          <SignedIn>
            {clerkId === userInfo.user.clerkId && (
              <Link href={`/profile/edit/${clerkId}`}>
                <Image  
                src="/assets/icons/edit.svg"
                alt="star"
                width={20}
                height={20}
                className="object-contain" />
              </Link>
            )}
          </SignedIn>
        </div>
        <div className="sm:flex hidden justify-end sm:mb-5 max-sm:w-full sm:mt-3">
          <SignedIn>
            {clerkId === userInfo.user.clerkId && (
              <Link href={`/profile/edit/${clerkId}`}>
                <Button className="sm:paragraph-regular small-regular btn-secondary text-dark300_light900 sm:min-h-[46px] sm:min-w-[175px] sm:px-4 px-2 py-1 sm:py-3">
                  Edit Profile
                </Button>
              </Link>
            )}
          </SignedIn>
        </div>
      </div>
      <div className="mt-5">
        <Stats
          totalquestions={userInfo.totalQuestion}
          totalAnswers={userInfo.totalAnswer}
          reputation={userInfo.user.reputation}
        />
      </div>
      <div className="sm:mt-8 mt-5 flex sm:gap-10 gap-5">
        <Tabs defaultValue="top-posts" className="flex-1">
          <TabsList className="inline-flex sm:h-9 h-4 items-center justify-center rounded-lg bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400 background-light800_dark400 min-h-[42px] p-1">
            <TabsTrigger value="top-posts" className="tab">
              Top Posts 
            </TabsTrigger>
            <TabsTrigger value="answers" className="tab">
              Answers
            </TabsTrigger>
          </TabsList>
          <TabsContent value="top-posts">
            <div className="sm:mt-8 mt-5 flex w-full flex-col gap-2">
              <QuestionTab
                searchParams={searchParams}
                userId={userInfo.user._id}
                clerkId={clerkId}
              />
            </div>
          </TabsContent>
          <TabsContent value="answers">
            <div className="sm:mt-8 mt-5 flex w-full flex-col gap-2">
              <AnswerTab
                searchParams={searchParams}
                userId={userInfo.user._id}
                clerkId={clerkId}
              />
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </>
  );
};

export default page;
