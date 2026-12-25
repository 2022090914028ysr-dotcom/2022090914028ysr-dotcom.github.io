import type { LicenseConfig, NavBarConfig, ProfileConfig, SiteConfig } from './types/config'
import { LinkPreset } from './types/config'

const githubRepository = import.meta.env.PUBLIC_GITHUB_REPOSITORY || '2022090914028ysr-dotcom/2022090914028ysr-dotcom.github.io'
const githubUser = githubRepository.split('/')[0]

export const siteConfig: SiteConfig = {
  title: "Ada's Blog",
  subtitle: 'Notes on AI, code and life',
  lang: 'zh_CN',
  themeColor: { hue: 250, fixed: false },
  banner: { enable: true, src: '/images/banner.svg' },
  favicon: [{ src: '/favicon/ada.svg' }],
}

export const navBarConfig: NavBarConfig = {
  links: [LinkPreset.Home, LinkPreset.Archive, LinkPreset.About,
    ...(githubRepository ? [{ name: 'GitHub', url: 'https://github.com/' + githubRepository, external: true }] : [])],
}

export const profileConfig: ProfileConfig = {
  avatar: '/images/小特.jpg',
  name: 'Ada',
  bio: 'Software Engineering graduate from UESTC · AI & Robotics',
  links: githubUser ? [{ name: 'GitHub', icon: 'fa6-brands:github', url: 'https://github.com/' + githubUser }] : [],
}

export const licenseConfig: LicenseConfig = {
  enable: false,
  name: '',
  url: '',
}
