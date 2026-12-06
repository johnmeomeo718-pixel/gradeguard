function BrandName({ className = 'text-xl' }) {
  return (
    <span className={`font-extrabold ${className}`}>
      <span className="text-gg-dark">Grade</span>
      <span className="text-gg-green">Guard</span>
    </span>
  )
}

export default BrandName
