/**
 * The CASTLERS login page is intentionally bilingual only (English and
 * Simplified Chinese) and always starts in English. Keeping these strings
 * local, instead of the app-wide i18n bundles, means opening /login never
 * changes the language preference of the signed-in application.
 */
export const SUPPORTED_LOGIN_LOCALES = ['en-US', 'zh-CN'] as const

export type LoginLocale = (typeof SUPPORTED_LOGIN_LOCALES)[number]

export const DEFAULT_LOGIN_LOCALE: LoginLocale = 'en-US'
export const LOGIN_LOCALE_STORAGE_KEY = 'castlers_login_locale'

export interface CastlersLoginCopy {
  pageTitle: string
  eyebrow: string
  headlineBefore: string
  headlineBrand: string
  headlineAfter: string
  lede: string
  points: readonly [string, string, string]
  brandLocation: string
  title: string
  subtitle: string
  email: string
  emailPlaceholder: string
  password: string
  passwordPlaceholder: string
  showPassword: string
  hidePassword: string
  loggingIn: string
  emailRequired: string
  emailInvalid: string
  passwordRequired: string
  loginError: string
  loginErrorRetry: string
  orContinueWith: string
  oidcLogin: string
  oidcLoginWithProvider: (provider: string) => string
  redirectingToOIDC: string
  oidcLoginFailed: string
  inviteOnly: string
  language: string
  eppp: string
  authorisedOnly: string
}

export const LOGIN_COPY: Record<LoginLocale, CastlersLoginCopy> = {
  'en-US': {
    pageTitle: 'Sign in · CASTLERS Workspace',
    eyebrow: 'HKSAR e-Procurement · IT Professional Services',
    headlineBefore: 'Secure access to the ',
    headlineBrand: 'CASTLERS',
    headlineAfter: ' workspace.',
    lede: 'A private workspace for tender intelligence, proposal knowledge and delivery collaboration across Hong Kong Government IT professional services engagements.',
    points: [
      'Tender & proposal knowledge',
      'Role-based team collaboration',
      'HKSAR e-Procurement delivery',
    ],
    brandLocation: 'Hong Kong · Established 2007',
    title: 'Sign in',
    subtitle: 'Use your CASTLERS account to continue.',
    email: 'Email',
    emailPlaceholder: 'Enter email address',
    password: 'Password',
    passwordPlaceholder: 'Enter password',
    showPassword: 'Show password',
    hidePassword: 'Hide password',
    loggingIn: 'Logging in...',
    emailRequired: 'Enter email address',
    emailInvalid: 'Enter correct email format',
    passwordRequired: 'Enter password',
    loginError: 'Login error, please check email or password',
    loginErrorRetry: 'Login error, please try again later',
    orContinueWith: 'Or continue with',
    oidcLogin: 'Sign in with OIDC',
    oidcLoginWithProvider: (provider) => `Sign in with ${provider}`,
    redirectingToOIDC: 'Redirecting to identity provider...',
    oidcLoginFailed: 'OIDC login failed',
    inviteOnly: 'Access is by invitation. Contact your CASTLERS administrator to request an account.',
    language: 'Language',
    eppp: 'HKSAR e-Procurement (EPPP)',
    authorisedOnly: 'Authorised users only',
  },
  'zh-CN': {
    pageTitle: '登录 · CASTLERS 工作空间',
    eyebrow: '香港政府电子采购 · IT 专业服务',
    headlineBefore: '安全访问 ',
    headlineBrand: 'CASTLERS',
    headlineAfter: ' 工作空间。',
    lede: '面向香港政府 IT 专业服务项目的专属工作空间，集中管理投标情报、方案知识与交付协作。',
    points: [
      '投标与方案知识',
      '基于角色的团队协作',
      '香港政府电子采购交付',
    ],
    brandLocation: '香港 · 成立于 2007 年',
    title: '登录',
    subtitle: '使用您的 CASTLERS 账户继续。',
    email: '邮箱',
    emailPlaceholder: '输入邮箱地址',
    password: '密码',
    passwordPlaceholder: '输入密码',
    showPassword: '显示密码',
    hidePassword: '隐藏密码',
    loggingIn: '登录中…',
    emailRequired: '请输入邮箱地址',
    emailInvalid: '请输入正确的邮箱格式',
    passwordRequired: '请输入密码',
    loginError: '登录错误，请检查邮箱或密码',
    loginErrorRetry: '登录错误，请稍后重试',
    orContinueWith: '或使用以下方式继续',
    oidcLogin: '使用 OIDC 登录',
    oidcLoginWithProvider: (provider) => `使用 ${provider} 登录`,
    redirectingToOIDC: '正在跳转至身份提供商…',
    oidcLoginFailed: 'OIDC 登录失败',
    inviteOnly: '仅限受邀用户访问。如需账户，请联系 CASTLERS 管理员。',
    language: '语言',
    eppp: '香港政府电子采购 (EPPP)',
    authorisedOnly: '仅限授权用户',
  },
}

export const LOGIN_LANGUAGE_OPTIONS = [
  { value: 'en-US', label: 'English' },
  { value: 'zh-CN', label: '简体中文' },
] as const

export function resolveLoginLocale(raw?: string | null): LoginLocale {
  const normalized = typeof raw === 'string' ? raw.trim().toLowerCase() : ''
  if (normalized === 'zh-cn' || normalized === 'zh') return 'zh-CN'
  if (normalized === 'en-us' || normalized === 'en') return 'en-US'
  return DEFAULT_LOGIN_LOCALE
}

export function readStoredLoginLocale(): string | null {
  try {
    if (typeof localStorage !== 'undefined' && typeof localStorage.getItem === 'function') {
      return localStorage.getItem(LOGIN_LOCALE_STORAGE_KEY)
    }
  } catch {
    // Restricted/private contexts may deny storage access.
  }
  return null
}

export function writeStoredLoginLocale(locale: LoginLocale): void {
  try {
    if (typeof localStorage !== 'undefined' && typeof localStorage.setItem === 'function') {
      localStorage.setItem(LOGIN_LOCALE_STORAGE_KEY, locale)
    }
  } catch {
    // Ignore storage quota/security errors.
  }
}
