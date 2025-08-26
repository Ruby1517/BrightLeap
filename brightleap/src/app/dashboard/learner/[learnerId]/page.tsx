import { prisma } from "@/lib/prisma";

interface LearnerPageProps {
  params: {
    learnerId: string;
  };
}

export default async function LearnerDashboard({ params }: LearnerPageProps) {
  const learner = await prisma.childProfile.findUnique({
    where: { id: params.learnerId },
    include: {
      xpEvents: true,
      badges: true,
    },
  });

  if (!learner) {
    return <div className="p-6">Learner not found</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold">{learner.displayName}’s Dashboard</h1>
      <p className="text-gray-700">Age: {learner.age} | Grade: {learner.grade}</p>
      
      <h2 className="text-xl mt-4 font-semibold">Badges</h2>
      <ul className="list-disc ml-6">
        {learner.badges.map((badge) => (
          <li key={badge.id}>{badge.name}</li>
        ))}
      </ul>
    </div>
  );
}
