import LogoCircle from './LogoCircle'

export default function LoadingScreen({ ready }) {
  return (
    <div className={'loader' + (ready ? ' done' : '')} aria-hidden={ready}>
      <LogoCircle className="loader-circle" alt="" />
      <div className="loader-bar"><i /></div>
    </div>
  )
}
