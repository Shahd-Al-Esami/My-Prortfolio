
import { useParams } from "react-router-dom";

function ProjectDetails() {
  const { projectId } = useParams();

  return (
    <main className="min-h-screen bg-beige p-8">
      <h1 className="font-display text-5xl text-burgundy-950">
        Project Details
      </h1>

      <p className="mt-4 font-body text-charcoal">
        Project ID: {projectId}
      </p>
    </main>
  );
}

export default ProjectDetails;
