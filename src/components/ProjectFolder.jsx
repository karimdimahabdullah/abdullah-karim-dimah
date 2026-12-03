export default function ProjectFolder({ project, cover, isOpen }) {
  return (
    <a className="folder" href={`#/project/${project.slug}`}>
      <span className="folder-back" aria-hidden="true"><span className="folder-tab">{project.year}</span></span>
      {cover ? (
        <img
          className="folder-paper"
          src={cover.src}
          width={cover.w}
          height={cover.h}
          alt=""
          loading="lazy"
          style={{ viewTransitionName: isOpen ? 'none' : `cover-${project.slug}` }}
        />
      ) : (
        <span className="folder-paper folder-paper--text" aria-hidden="true">{project.org}</span>
      )}
      <span className="folder-front">
        <span className="folder-title">{project.title}</span>
        <span className="folder-role">{project.role}</span>
      </span>
    </a>
  )
}
