function MaterialIcon({ icon, className = "" }) {
  return (
    <span className={`material-symbols-outlined ${className}`.trim()}>{icon}</span>
  )
}

export default MaterialIcon
