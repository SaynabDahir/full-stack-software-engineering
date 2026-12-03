
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Saynab Dahir Mohamed",
  location: "Hagadera, Kenya",
  goals: [
    "Become a skilled software engineer",
    "Improve my programming skills",
    "Build useful software applications"
  ],
  githubUrl: "https://github.com/SaynabDahir"
  };
function introduce(member: CohortMember): string {
  return `My name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
