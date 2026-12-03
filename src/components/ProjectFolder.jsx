export default function ProjectFolder({ project, cover, isOpen, copy }) {
  return (
    <a className="folder" href={`#/project/${project.slug}`} tabIndex={copy ? -1 : undefined}>
      <span className="folder-art">
        <span className="folder-back" aria-hidden="true"><span className="folder-tab">{project.year}</span></span>
        {cover ? (
          <img
            className="folder-face"
            src={cover.src}
            width={cover.w}
            height={cover.h}
            alt=""
            loading="lazy"
            style={{ viewTransitionName: isOpen || copy ? 'none' : `cover-${project.slug}` }}
          />
        ) : (
          <span className="folder-face folder-face--text" aria-hidden="true">{project.impact[0] ?? project.org}</span>
        )}
      </span>
      <span className="folder-title">{project.title}</span>
      <span className="folder-role">{project.role}</span>
    </a>
  )
}
