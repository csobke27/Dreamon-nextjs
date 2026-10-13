import { unstable_cache } from "next/cache";
import MeetTheTeamPageClient from "./page-client";
import { client } from "../../sanity/lib/client";

export const metadata = {
  title: "Dreamon | Meet the Team",
};

const TEAM_INTERVIEW_QUERY = `
  *[_type == "teamInterview" && isActive == true] | order(order asc) {
    _id,
    name,
    title,
    profilePicture,
    questions,
    order,
    isActive
  }
`

const options = { next: { revalidate: 60 * 10 } };
const getTeamInterview = unstable_cache(
    async () => client.fetch(TEAM_INTERVIEW_QUERY, {}, options),
    ["team-interview-list"],
    { revalidate: 60 * 5 }
);

export default async function MeetTheTeamPage() {
    const teamInterviewList = await getTeamInterview();
    // const testCopies = teamInterviewList[0]
    //   ? Array.from({length: 5}, (_, index) => ({
    //       ...teamInterviewList[0],
    //       _id: `${teamInterviewList[0]._id}-test-${index + 1}`,
    //     }))
    //   : [];

  return <MeetTheTeamPageClient teamInterviewList={[...teamInterviewList]} />;
}
