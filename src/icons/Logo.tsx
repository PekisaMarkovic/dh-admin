export interface LogoProps extends React.SVGProps<SVGSVGElement> {
  type: 'WHITE' | 'DARK'
}

const Logo = ({ type, ...rest }: LogoProps) => {
  const color = type === 'WHITE' ? '#fff' : 'rgb(var(--ink))'

  return (
    <svg width="150" height="48" viewBox="0 0 150 48" fill="none" xmlns="http://www.w3.org/2000/svg" {...rest}>
      <text x="0" y="36" style={{ fill: color }} fontFamily="Poppins, Helvetica, Arial, sans-serif" fontSize="34" fontWeight="800">
        Stockly
        <tspan style={{ fill: type === 'WHITE' ? '#fff' : 'rgb(var(--accent))' }}>.</tspan>
      </text>
    </svg>
  )
}

export default Logo
