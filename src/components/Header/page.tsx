import { Link } from 'react-router-dom'

interface HeaderProps {
  title: string
  subtitle: string
  buttonLabel?: string
  buttonTo?: string
}

function Header({ title, subtitle, buttonLabel, buttonTo }: HeaderProps) {
  return (
    <header>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {buttonLabel && buttonTo && (
        <>
          <br />
          <Link to={buttonTo} className="link-button">
            {buttonLabel}
          </Link>
        </>
      )}
    </header>
  )
}

export default Header
