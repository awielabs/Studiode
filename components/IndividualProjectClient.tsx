'use client';

import { Project } from '@/data/projects';
import ProjectDetailFinal from '@/components/final/ProjectDetailFinal';

export default function IndividualProjectClient({ project }: { project: Project }) {
  return <ProjectDetailFinal project={project} />;
}
