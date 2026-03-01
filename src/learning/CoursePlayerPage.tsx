export function CoursePlayerPage({ courseId }: { courseId: string }) {
  return (
    <div className="container py-10">
      <h1 className="text-2xl font-bold">Course Player: {courseId}</h1>
      <div className="mt-8 aspect-video w-full rounded-xl bg-slate-900 flex items-center justify-center text-white">
        Video Player Placeholder
      </div>
      {/* TODO: Add lesson list */}
    </div>
  );
}
