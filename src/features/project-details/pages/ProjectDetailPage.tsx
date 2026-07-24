import { useEffect } from 'react'
import NotFoundPage from '../../../pages/NotFound'
import { projectDetailMap } from '../data/projectDetails'
import { ProjectDetailView } from '../components/ProjectDetailView'

export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = projectDetailMap.get(slug)
  useEffect(() => {
    if (!project) return
    document.title = `${project.title} | Juraci Morais`
    const meta = document.querySelector('meta[name="description"]')
    meta?.setAttribute('content', project.summary)
  }, [project])
  if (!project) return <NotFoundPage />
  return <ProjectDetailView project={project} />
}
export default ProjectDetailPage
