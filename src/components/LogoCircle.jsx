import { ASSETS } from '../data/content'

// The official logo, shown in a perfect circle. The whole artwork stays visible (see .logo-circle in global.css).
export default function LogoCircle({ as: Tag = 'span', className = '', alt = 'K.V. Engineering Solution logo' }) {
  return (
    <Tag className={'logo-circle ' + className}>
      <img src={ASSETS.logo} width="1774" height="887" alt={alt} decoding="async" />
    </Tag>
  )
}
