import QuestionCard from "@/components/card/QuestionCard";
import HomeFilter from "@/components/home/HomeFilter";
import Filter from "@/components/shared/Filter";
import NoResult from "@/components/shared/NoResult";
import Pagination from "@/components/shared/Pagination";
import LocalSearch from "@/components/shared/search/LocalSearch";
import { Button } from "@/components/ui/button";
import { HomePageFilters } from "@/constants/filters";
import { getAllQuestions } from "@/lib/actions/question.action";
import { SearchParamsProps } from "@/types";
import Link from "next/link";

// const questions = [
//   {
//     _id: "1",
//     title: 'Sample Title 1',
//     tags: [
//       { _id: '101', name: 'Tag 1' },
//       { _id: '102', name: 'Tag 2' },
//     ],
//     author: {
//       _id: 'abc123',
//       name: 'John Doe',
//       picture: 'https://example.com/picture1.jpg',
//     },
//     upvotes: 150052,
//     viewed: 1003500,
//     answers: [],
//     createdAt:new Date('2023-01-15T10:30:00Z'),
//   },
//   {
//     _id: '2',
//     title: 'Another Title',
//     tags: [
//       { _id: '103', name: 'Tag 3' },
//       { _id: '104', name: 'Tag 4' },
//     ],
//     author: {
//       _id: 'def456',
//       name: 'Jane Smith',
//       picture: 'https://example.com/picture2.jpg',
//     },
//     upvotes: 1080000,
//     viewed: 7000005,
//     answers: [

//     ],
//     createdAt:new Date('2022-03-20T15:45:00Z'),
//   },
// ];
export default async function Home({ searchParams }: SearchParamsProps) {
  const result = await getAllQuestions({
    searchQuery: searchParams.q,
    filter: searchParams.filter,
    page: searchParams.page ? +searchParams.page : 1,
  });

  return (
    <>
      <div className="flex w-full flex-col-reverse justify-between gap-4 sm:flex-row sm:items-center">
        <h1 className="sm:h1-bold h3-bold text-dark100_light900">ALL QUESTION</h1>
        <Link href="/ask-question" className="flex justify-end max-sm:w-full">
          <Button className="primary-gradient min-h-[46px] px-4 py-3 max-sm:w-full">
            Ask a Question
          </Button>
        </Link>
      </div>
      <div className="sm:mt-8 mt-2 flex justify-between max-sm:flex-col sm:items-center gap-3 sm:gap-5">
        <LocalSearch
          route="/"
          iconPosition="left"
          imgSrc="/assets/icons/search.svg"
          placeholder="Search For Questions"
          otherClasses="flex-1"
        />
        <Filter
          filters={HomePageFilters}
          otherClasses="sm:min-h-[56px] min-h-[40px] sm:min-w-[170px]"
          containerClasses="hidden max-md:flex"
        />
      </div>
      <HomeFilter />
      <div className="sm:mt-8 mt-5 flex w-full flex-col gap-6">
        {result?.questions?.length ? (
          result?.questions.map((question) => (
            <QuestionCard
              key={question._id}
              _id={question._id}
              title={question.title}
              tags={question.tags}
              author={question.author}
              upvotes={question.upvotes}
              views={question.views}
              answers={question.answers}
              createdAt={question.createdAt}
            />
          ))
        ) : (
          <NoResult
            title="There is no question to show"
            description="Be the first to break the silence! 🚀 Ask a Question and kickstart the
          discussion. our query could be the next big thing others learn from. Get
          involved! 💡"
            link="/ask-question"
            linkTitle="Ask a Question"
          />
        )}
      </div>
      <div className="sm:mt-5 mt-3 ">
        <Pagination
          pageNumber={searchParams?.page ? +searchParams.page : 1}
          isNext={result!?.isNext}
        />
      </div>
    </>
  );
}
