<template>
  <div class="castlers-login">
    <div class="brand-rule" aria-hidden="true"></div>

    <label class="page-lang">
      <svg class="lang-globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"
        stroke-linecap="round" aria-hidden="true">
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18" />
        <path d="M12 3a14.5 14.5 0 0 1 3.6 9 14.5 14.5 0 0 1-3.6 9 14.5 14.5 0 0 1-3.6-9A14.5 14.5 0 0 1 12 3z" />
      </svg>
      <select :value="pageLocale" :aria-label="copy.language" @change="handleLanguageChange">
        <option v-for="option in languageOptions" :key="option.value" :value="option.value">
          {{ option.label }}
        </option>
      </select>
      <svg class="lang-chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"
        stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </label>

    <section class="brand-panel">
      <div class="brand-art" aria-hidden="true">
        <svg viewBox="0 0 720 720" fill="none">
          <circle cx="405" cy="380" r="268" stroke="rgba(255,255,255,0.13)" />
          <circle cx="405" cy="380" r="196" stroke="rgba(255,255,255,0.08)"
            stroke-dasharray="2 10" stroke-linecap="round" />
          <circle cx="405" cy="380" r="112" stroke="rgba(241,141,0,0.32)" />
          <circle cx="405" cy="380" r="5" fill="rgba(241,141,0,0.55)" />
          <path d="M137 380h536" stroke="rgba(255,255,255,0.07)" />
          <path d="M405 112v536" stroke="rgba(255,255,255,0.07)" />
        </svg>
      </div>

      <header class="brand-head">
        <a class="brand-lockup" href="https://www.castlers.net/" target="_blank" rel="noopener noreferrer"
          aria-label="CASTLERS Software Company Limited">
          <img :src="wordmarkUrl" alt="CASTLERS" class="brand-wordmark" />
          <span class="brand-legal">
            Software Company Limited
            <span class="brand-legal-cn">科鑠軟件有限公司</span>
          </span>
        </a>
      </header>

      <div class="brand-copy">
        <p class="brand-eyebrow">
          <span class="eyebrow-rule" aria-hidden="true"></span>
          <span class="eyebrow-text">{{ copy.eyebrow }}</span>
        </p>
        <h1>{{ copy.headlineBefore }}<span class="brand-emphasis">{{ copy.headlineBrand }}</span>{{ copy.headlineAfter }}</h1>
        <p class="brand-lede">{{ copy.lede }}</p>
        <ul class="brand-points">
          <li><span class="point-index">01</span><span>{{ copy.points[0] }}</span></li>
          <li><span class="point-index">02</span><span>{{ copy.points[1] }}</span></li>
          <li><span class="point-index">03</span><span>{{ copy.points[2] }}</span></li>
        </ul>
      </div>

      <footer class="brand-foot">
        <span>{{ copy.brandLocation }}</span>
        <span>© {{ year }} CASTLERS Software Company Limited</span>
      </footer>
    </section>

    <main class="form-panel">
      <div class="form-shell">
        <div class="form-intro">
          <h2>{{ copy.title }}</h2>
          <p class="form-sub">{{ copy.subtitle }}</p>
        </div>

        <form class="login-form" novalidate @submit.prevent="handleSubmit">
          <div class="field" :class="{ 'has-error': fieldErrors.email }">
            <label for="castlers-email">{{ copy.email }}</label>
            <input id="castlers-email" v-model.trim="form.email" type="email" name="email" inputmode="email"
              :placeholder="copy.emailPlaceholder" autocomplete="email" autocapitalize="none"
              spellcheck="false" :disabled="loading" :aria-invalid="!!fieldErrors.email"
              :aria-describedby="fieldErrors.email ? 'castlers-email-error' : undefined"
              @input="fieldErrors.email = ''" />
            <p v-if="fieldErrors.email" id="castlers-email-error" class="field-error">
              {{ fieldErrors.email }}
            </p>
          </div>

          <div class="field" :class="{ 'has-error': fieldErrors.password }">
            <label for="castlers-password">{{ copy.password }}</label>
            <div class="password-field">
              <input id="castlers-password" v-model="form.password" :type="showPassword ? 'text' : 'password'"
                name="password" :placeholder="copy.passwordPlaceholder" autocomplete="current-password"
                :disabled="loading" :aria-invalid="!!fieldErrors.password"
                :aria-describedby="fieldErrors.password ? 'castlers-password-error' : undefined"
                @input="fieldErrors.password = ''" />
              <button type="button" class="password-toggle" :aria-label="showPassword
                ? copy.hidePassword
                : copy.showPassword" :aria-pressed="showPassword"
                @click="showPassword = !showPassword">
                <svg v-if="showPassword" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                  stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M3 3l18 18" />
                  <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
                  <path d="M9.9 5.2A10.5 10.5 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1" />
                  <path d="M6.1 6.1A17.6 17.6 0 0 0 2 12s3.5 7 10 7a10.7 10.7 0 0 0 4.2-.9" />
                </svg>
                <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                  stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="2.6" />
                </svg>
              </button>
            </div>
            <p v-if="fieldErrors.password" id="castlers-password-error" class="field-error">
              {{ fieldErrors.password }}
            </p>
          </div>

          <div v-if="errorMessage" class="form-alert" role="alert" aria-live="polite">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
              stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="9" />
              <path d="M12 7.5v5.2" />
              <path d="M12 16.4h.01" />
            </svg>
            <span>{{ errorMessage }}</span>
          </div>

          <button type="submit" class="submit-button" :disabled="loading">
            <span v-if="loading" class="spinner" aria-hidden="true"></span>
            <span>{{ loading ? copy.loggingIn : copy.title }}</span>
            <svg v-if="!loading" class="submit-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor"
              stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M5 12h14" />
              <path d="M13 6l6 6-6 6" />
            </svg>
          </button>

          <template v-if="oidcEnabled">
            <div class="form-divider">
              <span>{{ copy.orContinueWith }}</span>
            </div>
            <button type="button" class="oidc-button" :disabled="loading || oidcLoading" @click="handleOIDCLogin">
              <span v-if="oidcLoading" class="spinner spinner--ink" aria-hidden="true"></span>
              <span>{{ oidcLoading ? copy.redirectingToOIDC : oidcButtonText }}</span>
            </button>
          </template>
        </form>

        <p v-if="inviteOnly" class="invite-note">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
            stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="4" y="10" width="16" height="11" rx="2" />
            <path d="M8 10V7a4 4 0 0 1 8 0v3" />
          </svg>
          <span>{{ copy.inviteOnly }}</span>
        </p>
      </div>

      <footer class="form-foot">
        <div class="foot-links">
          <a href="https://www.castlers.net/" target="_blank" rel="noopener noreferrer">castlers.net</a>
          <span class="foot-dot" aria-hidden="true">·</span>
          <a href="https://www.gov.hk/en/theme/eprocurement/eppp/" target="_blank" rel="noopener noreferrer">
            {{ copy.eppp }}
          </a>
        </div>
        <p class="foot-copy">
          © {{ year }} CASTLERS Software Company Limited<span class="foot-suffix"> · {{ copy.authorisedOnly }}</span>
        </p>
      </footer>
    </main>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, reactive, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getAuthConfig, getOIDCAuthorizationURL, getOIDCConfig, login, userInfoFromApi } from '@/api/auth'
import { useAuthStore } from '@/stores/auth'
import { setI18nLanguage } from '@/i18n'
import { getApiBaseUrl } from '@/utils/api-base'
import wordmarkUrl from '@/assets/img/castlers-wordmark.png'
import {
  LOGIN_COPY,
  LOGIN_LANGUAGE_OPTIONS,
  readStoredLoginLocale,
  resolveLoginLocale,
  writeStoredLoginLocale,
  type LoginLocale,
} from './castlersLoginCopy'

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const router = useRouter()
const route = useRoute()
const authStore = useAuthStore()

// The login page is bilingual by design and starts in English. It keeps its
// own locale so opening /login never changes an existing app preference.
const pageLocale = ref<LoginLocale>(resolveLoginLocale(readStoredLoginLocale()))
const copy = computed(() => LOGIN_COPY[pageLocale.value])
const languageOptions = LOGIN_LANGUAGE_OPTIONS

const year = new Date().getFullYear()
const form = reactive({ email: '', password: '' })
const fieldErrors = reactive({ email: '', password: '' })
const errorMessage = ref('')
const loading = ref(false)
const showPassword = ref(false)
const localeTouched = ref(false)
const oidcEnabled = ref(false)
const oidcProvider = ref('')
const oidcLoading = ref(false)
const inviteOnly = ref(false)
let previousTitle = ''
let previousLang = ''

const oidcButtonText = computed(() => (
  oidcProvider.value
    ? copy.value.oidcLoginWithProvider(oidcProvider.value)
    : copy.value.oidcLogin
))

function validate(): boolean {
  const email = form.email.trim()
  fieldErrors.email = !email
    ? copy.value.emailRequired
    : EMAIL_PATTERN.test(email)
      ? ''
      : copy.value.emailInvalid
  fieldErrors.password = form.password ? '' : copy.value.passwordRequired
  return !fieldErrors.email && !fieldErrors.password
}

/**
 * Mirrors the session bootstrap used by the classic login page: persist the
 * token, home/active tenant and memberships, then pull /auth/me so the app
 * shell has every capability before it renders.
 */
async function persistSession(response: any) {
  const activeTenant = response.active_tenant || response.tenant
  const homeTenantIdRaw = response.user.tenant_id ?? activeTenant?.id ?? ''

  authStore.setUser(userInfoFromApi(response.user, homeTenantIdRaw))
  authStore.setToken(response.token)
  if (response.refresh_token) {
    authStore.setRefreshToken(response.refresh_token)
  }

  if (activeTenant) {
    authStore.setTenant({
      id: String(activeTenant.id) || '',
      name: activeTenant.name || '',
      owner_id: response.user.id || '',
      created_at: activeTenant.created_at || new Date().toISOString(),
      updated_at: activeTenant.updated_at || new Date().toISOString(),
    })
  } else {
    authStore.setTenant(null)
  }

  if (Array.isArray(response.memberships)) {
    authStore.setMemberships(response.memberships)
  }

  const activeIdNum = Number(activeTenant?.id)
  const homeIdNum = Number(homeTenantIdRaw)
  if (Number.isFinite(activeIdNum) && Number.isFinite(homeIdNum) && activeIdNum !== homeIdNum) {
    authStore.setSelectedTenant(activeIdNum, activeTenant?.name || null)
  } else {
    authStore.setSelectedTenant(null, null)
  }

  // Token and tenant are already stored; a transient /auth/me failure must
  // not strand the user on the login page with a valid session.
  try {
    await authStore.refreshFromAuthMe()
  } catch {
    // The app shell will retry the hydration on its next request.
  }
}

async function handleSubmit() {
  if (loading.value) return

  errorMessage.value = ''
  if (!validate()) {
    await nextTick()
    const firstInvalid = fieldErrors.email ? 'castlers-email' : 'castlers-password'
    document.getElementById(firstInvalid)?.focus()
    return
  }

  loading.value = true
  try {
    const response = await login({
      email: form.email.trim(),
      password: form.password,
    })

    if (!response.success) {
      errorMessage.value = response.message || copy.value.loginError
      return
    }
    if (!response.user || !response.token) {
      errorMessage.value = copy.value.loginErrorRetry
      return
    }

    await persistSession(response)

    // Only an explicit choice on the login page changes the app language;
    // the English default is presentation-only, so existing users keep the
    // language they configured in Settings.
    if (localeTouched.value) {
      try {
        await setI18nLanguage(pageLocale.value)
      } catch {
        // Do not block entry if the locale bundle fails to load.
      }
    }

    await router.replace(authStore.hasValidTenant ? '/platform/knowledge-bases' : '/onboarding/workspace')
  } catch (error: any) {
    errorMessage.value = error?.message || copy.value.loginErrorRetry
  } finally {
    loading.value = false
  }
}

function getBackendOIDCRedirectURI() {
  return `${window.location.origin}${getApiBaseUrl()}/api/v1/auth/oidc/callback`
}

async function handleOIDCLogin() {
  if (oidcLoading.value) return
  errorMessage.value = ''
  try {
    oidcLoading.value = true
    const response = await getOIDCAuthorizationURL(getBackendOIDCRedirectURI())
    if (!response.success || !response.authorization_url) {
      errorMessage.value = response.message || copy.value.oidcLoginFailed
      return
    }
    window.location.href = response.authorization_url
  } catch (error: any) {
    errorMessage.value = error?.message || copy.value.oidcLoginFailed
  } finally {
    oidcLoading.value = false
  }
}

function handleLanguageChange(event: Event) {
  const select = event.target as HTMLSelectElement
  const next = resolveLoginLocale(select.value)
  pageLocale.value = next
  localeTouched.value = true
  writeStoredLoginLocale(next)
  select.value = next
  errorMessage.value = ''
  fieldErrors.email = ''
  fieldErrors.password = ''
}

async function loadAuthOptions() {
  try {
    const oidc = await getOIDCConfig()
    oidcEnabled.value = !!oidc.success && !!oidc.enabled
    oidcProvider.value = oidc.provider_display_name || ''
  } catch {
    oidcEnabled.value = false
  }

  try {
    const config = await getAuthConfig()
    inviteOnly.value = !!config.success && config.registration_mode === 'invite_only'
  } catch {
    inviteOnly.value = false
  }
}

function applyPageMeta() {
  document.title = copy.value.pageTitle
  document.documentElement.lang = pageLocale.value
}

watch(pageLocale, applyPageMeta)

onMounted(() => {
  // Invitation links are owned by /register (the classic page). Keep that
  // flow intact even if someone arrives through /login?token=...
  const inviteToken = String(route.query.token || '').trim()
  if (inviteToken) {
    router.replace({ path: '/register', query: { token: inviteToken } })
    return
  }

  previousTitle = document.title
  previousLang = document.documentElement.lang
  applyPageMeta()
  void loadAuthOptions()
})

onBeforeUnmount(() => {
  if (previousTitle) {
    document.title = previousTitle
  }
  if (previousLang) {
    document.documentElement.lang = previousLang
  }
})
</script>

<style lang="less" scoped>
@font-face {
  font-family: 'Castlers Display';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url('../../assets/fonts/urbanist-600.woff2') format('woff2');
}

@font-face {
  font-family: 'Castlers Display';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url('../../assets/fonts/urbanist-700.woff2') format('woff2');
}

.castlers-login {
  --c-navy: #003b5a;
  --c-navy-deep: #002b42;
  --c-ink: #0c2a3d;
  --c-orange: #f18d00;
  --c-orange-dark: #d97c00;
  --c-paper: #f5f7fa;
  --c-line: #e3e7ec;
  --c-muted: #5f6b76;
  --display-font: 'Castlers Display', 'PingFang HK', 'PingFang SC', 'Microsoft JhengHei',
    'Microsoft YaHei', sans-serif;
  --login-title-size: 2.375rem;
  --login-title-compact: 2.125rem;
  --login-title-mobile: 1.9375rem;
  --login-headline-compact: 2.5rem;

  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.08fr) minmax(430px, 0.92fr);
  min-height: 100vh;
  min-height: 100dvh;
  background: #fff;
  color: var(--c-ink);
  font-family: var(--app-font-family, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif);

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  .brand-rule {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    z-index: 10;
    height: 3px;
    background: var(--c-orange);
  }

  /* Language switch */
  .page-lang {
    position: absolute;
    top: 24px;
    right: 30px;
    z-index: 20;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    height: 36px;
    padding: 0 10px 0 11px;
    border: 1px solid transparent;
    border-radius: var(--app-radius-md);
    color: var(--c-muted);
    cursor: pointer;
    transition: background var(--app-motion-fast) ease, border-color var(--app-motion-fast) ease;

    &:hover {
      border-color: var(--c-line);
      background: var(--c-paper);
    }

    &:focus-within {
      border-color: var(--c-line);
      box-shadow: 0 0 0 3px rgba(241, 141, 0, 0.16);
    }

    .lang-globe {
      width: 15px;
      height: 15px;
      flex: none;
      opacity: 0.75;
    }

    select {
      appearance: none;
      -webkit-appearance: none;
      max-width: 112px;
      padding: 0 18px 0 0;
      border: 0;
      outline: 0;
      background: transparent;
      color: var(--c-ink);
      font: inherit;
      font-size: var(--app-text-md);
      font-weight: 500;
      cursor: pointer;
    }

    select option {
      color: #0c2a3d;
      background: #fff;
    }

    .lang-chevron {
      position: absolute;
      right: 11px;
      width: 10px;
      height: 10px;
      pointer-events: none;
      opacity: 0.65;
    }
  }

  /* Left brand panel */
  .brand-panel {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    padding: 54px clamp(38px, 5.2vw, 88px) 36px;
    overflow: hidden;
    color: #fff;
    background:
      radial-gradient(110% 75% at 100% 0%, rgba(241, 141, 0, 0.1) 0%, transparent 46%),
      linear-gradient(158deg, #075072 0%, var(--c-navy) 42%, var(--c-navy-deep) 100%);

    &::before {
      content: '';
      position: absolute;
      inset: 0;
      pointer-events: none;
      background-image:
        linear-gradient(rgba(255, 255, 255, 0.032) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, 0.032) 1px, transparent 1px);
      background-size: 76px 76px;
      mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.55), transparent 72%);
      -webkit-mask-image: linear-gradient(to bottom, rgba(0, 0, 0, 0.55), transparent 72%);
    }
  }

  .brand-art {
    position: absolute;
    right: -150px;
    bottom: -185px;
    width: 620px;
    height: 620px;
    pointer-events: none;

    svg {
      width: 100%;
      height: 100%;
    }
  }

  .brand-head,
  .brand-copy,
  .brand-foot {
    position: relative;
    z-index: 2;
  }

  .brand-lockup {
    display: inline-flex;
    flex-direction: column;
    gap: 11px;
    width: max-content;
    max-width: 100%;
    color: inherit;
    text-decoration: none;
  }

  .brand-wordmark {
    display: block;
    width: 176px;
    max-width: 100%;
    height: auto;
  }

  .brand-legal {
    display: flex;
    flex-direction: column;
    gap: 2px;
    font-size: var(--app-text-xs);
    font-weight: 500;
    line-height: 1.6;
    letter-spacing: 0.075em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.56);
  }

  .brand-legal-cn {
    font-size: var(--app-text-sm);
    letter-spacing: 0.1em;
  }

  .brand-copy {
    width: 100%;
    max-width: 560px;
    margin: auto 0;
    padding: 48px 0 52px;
  }

  .brand-eyebrow {
    display: flex;
    align-items: center;
    gap: 12px;
    margin: 0 0 24px;
    font-size: var(--app-text-xs);
    font-weight: 600;
    line-height: 1.5;
    letter-spacing: 0.18em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.6);
  }

  .eyebrow-rule {
    flex: none;
    width: 30px;
    height: 2px;
    background: var(--c-orange);
  }

  .eyebrow-text {
    line-height: 1.5;
    text-wrap: balance;
  }

  h1 {
    margin: 0 0 24px;
    font-family: var(--display-font);
    font-size: clamp(38px, 3.45vw, 56px);
    font-weight: 600;
    line-height: 1.08;
    letter-spacing: -0.026em;
    color: #fff;
    text-wrap: balance;
  }

  .brand-emphasis {
    color: #ffb44a;
  }

  .brand-lede {
    max-width: 470px;
    margin: 0 0 38px;
    font-size: var(--app-text-xl);
    line-height: 1.72;
    color: rgba(255, 255, 255, 0.68);
  }

  .brand-points {
    max-width: 470px;
    margin: 0;
    padding: 0;
    list-style: none;
    border-top: 1px solid rgba(255, 255, 255, 0.14);

    li {
      display: flex;
      align-items: baseline;
      gap: 17px;
      padding: 14px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
      font-size: var(--app-text-base);
      line-height: 1.5;
      letter-spacing: 0.01em;
      color: rgba(255, 255, 255, 0.84);
    }
  }

  .point-index {
    flex: none;
    font-family: var(--display-font);
    font-size: var(--app-text-xs);
    font-weight: 600;
    letter-spacing: 0.12em;
    color: var(--c-orange);
  }

  .brand-foot {
    display: flex;
    justify-content: space-between;
    gap: 24px;
    padding-top: 18px;
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    font-size: var(--app-text-xs);
    line-height: 1.6;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: rgba(255, 255, 255, 0.46);
  }

  /* Right form panel */
  .form-panel {
    position: relative;
    display: flex;
    flex-direction: column;
    min-width: 0;
    min-height: 100vh;
    min-height: 100dvh;
    padding: 40px clamp(28px, 4.6vw, 68px) 26px;
    background: linear-gradient(180deg, #ffffff 0%, #fcfdfe 100%);
  }

  .form-shell {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: center;
    width: 100%;
    max-width: 388px;
    margin: 0 auto;
    padding: 52px 0 34px;
  }

  .form-intro h2 {
    margin: 0 0 11px;
    font-family: var(--display-font);
    font-size: var(--login-title-size);
    font-weight: 600;
    line-height: 1.1;
    letter-spacing: -0.022em;
    color: var(--c-ink);
  }

  .form-sub {
    margin: 0 0 32px;
    font-size: var(--app-text-base);
    line-height: 1.6;
    color: var(--c-muted);
  }

  .login-form {
    width: 100%;
  }

  .field {
    margin-bottom: 18px;

    label {
      display: block;
      margin-bottom: 8px;
      font-size: var(--app-text-md);
      font-weight: 600;
      line-height: 1.4;
      letter-spacing: 0.015em;
      color: var(--c-ink);
    }

    input {
      display: block;
      width: 100%;
      height: 50px;
      padding: 0 15px;
      border: 1px solid #d8e0e6;
      border-radius: var(--app-radius-md);
      outline: none;
      background: #fff;
      color: var(--c-ink);
      font: inherit;
      font-size: var(--app-text-xl);
      line-height: 1.4;
      transition: border-color var(--app-motion-base) ease, box-shadow var(--app-motion-base) ease, background var(--app-motion-base) ease;
    }

    input::placeholder {
      color: #8b98a2;
    }

    input:hover:not(:disabled) {
      border-color: #b9c4cd;
    }

    input:focus {
      border-color: var(--c-navy);
      box-shadow: 0 0 0 3px rgba(0, 59, 90, 0.1);
    }

    input:disabled {
      background: #f7f9fa;
      color: #8c98a2;
      cursor: not-allowed;
    }

    input:-webkit-autofill,
    input:-webkit-autofill:hover,
    input:-webkit-autofill:focus {
      -webkit-text-fill-color: var(--c-ink);
      -webkit-box-shadow: 0 0 0 1000px #fff inset;
      transition: background-color 9999s ease-out;
    }
  }

  .field.has-error {
    input {
      border-color: #cf4a3f;
    }

    input:focus {
      border-color: #cf4a3f;
      box-shadow: 0 0 0 3px rgba(207, 74, 63, 0.12);
    }
  }

  .field-error {
    margin: 7px 0 0;
    font-size: var(--app-text-md);
    line-height: 1.45;
    color: #b3261e;
  }

  .password-field {
    position: relative;

    input {
      padding-right: 50px;
    }
  }

  .password-toggle {
    position: absolute;
    top: 5px;
    right: 5px;
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    padding: 0;
    border: 0;
    border-radius: var(--app-radius-sm);
    background: transparent;
    color: #8a97a2;
    cursor: pointer;
    transition: color var(--app-motion-fast) ease, background var(--app-motion-fast) ease;

    svg {
      width: 18px;
      height: 18px;
    }

    &:hover {
      background: var(--c-paper);
      color: var(--c-ink);
    }

    &:focus-visible {
      outline: 2px solid var(--c-orange);
      outline-offset: 1px;
    }
  }

  .form-alert {
    display: flex;
    align-items: flex-start;
    gap: 9px;
    margin: 2px 0 16px;
    padding: 11px 12px;
    border: 1px solid #f3cdc7;
    border-radius: var(--app-radius-md);
    background: #fdf3f1;
    font-size: var(--app-text-md);
    line-height: 1.55;
    color: #982d20;
    animation: alert-in 0.18s ease-out;

    svg {
      flex: none;
      width: 16px;
      height: 16px;
      margin-top: 1px;
    }
  }

  @keyframes alert-in {
    from {
      opacity: 0;
      transform: translateY(-3px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .submit-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    height: 52px;
    margin-top: 7px;
    padding: 0 18px;
    border: 0;
    border-radius: var(--app-radius-md);
    background: var(--c-orange);
    color: #08283a;
    font-family: inherit;
    font-size: var(--app-text-base);
    font-weight: 700;
    letter-spacing: 0.02em;
    cursor: pointer;
    transition: background var(--app-motion-base) ease, box-shadow var(--app-motion-base) ease, transform var(--app-motion-base) ease;

    svg {
      width: 17px;
      height: 17px;
    }

    .submit-arrow {
      transition: transform var(--app-motion-fast) ease;
    }

    &:hover:not(:disabled) {
      background: var(--c-orange-dark);
      box-shadow: 0 9px 24px rgba(241, 141, 0, 0.24);
      transform: translateY(-1px);

      .submit-arrow {
        transform: translateX(3px);
      }
    }

    &:active:not(:disabled) {
      transform: translateY(0);
      box-shadow: none;
    }

    &:disabled {
      cursor: progress;
      opacity: 0.82;
    }

    &:focus-visible {
      outline: 2px solid var(--c-navy);
      outline-offset: 2px;
    }
  }

  .spinner {
    width: 16px;
    height: 16px;
    border: 2px solid rgba(8, 40, 58, 0.24);
    border-top-color: #08283a;
    border-radius: 50%;
    animation: spin 0.7s linear infinite;
  }

  .spinner--ink {
    border-color: rgba(12, 42, 61, 0.18);
    border-top-color: var(--c-ink);
  }

  @keyframes spin {
    to {
      transform: rotate(360deg);
    }
  }

  .form-divider {
    display: flex;
    align-items: center;
    gap: 13px;
    margin: 24px 0 15px;
    font-size: var(--app-text-xs);
    font-weight: 500;
    letter-spacing: 0.13em;
    text-transform: uppercase;
    color: #76838d;

    &::before,
    &::after {
      content: '';
      flex: 1;
      height: 1px;
      background: var(--c-line);
    }
  }

  .oidc-button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    width: 100%;
    height: 48px;
    padding: 0 16px;
    border: 1px solid #d8e0e6;
    border-radius: var(--app-radius-md);
    background: #fff;
    color: var(--c-ink);
    font: inherit;
    font-size: var(--app-text-base);
    font-weight: 600;
    cursor: pointer;
    transition: border-color var(--app-motion-fast) ease, background var(--app-motion-fast) ease;

    &:hover:not(:disabled) {
      border-color: #b9c4cd;
      background: var(--c-paper);
    }

    &:disabled {
      cursor: progress;
      opacity: 0.7;
    }

    &:focus-visible {
      outline: 2px solid var(--c-orange);
      outline-offset: 2px;
    }
  }

  .invite-note {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    margin: 26px 0 0;
    padding-top: 18px;
    border-top: 1px solid var(--c-line);
    font-size: var(--app-text-md);
    line-height: 1.6;
    color: #6f7c86;

    svg {
      flex: none;
      width: 14px;
      height: 14px;
      margin-top: 1px;
      color: #8d99a3;
    }
  }

  .form-foot {
    padding-top: 20px;
    border-top: 1px solid #eef1f4;
    text-align: center;
  }

  .foot-links {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 8px;
    margin-bottom: 7px;
    font-size: var(--app-text-sm);
    line-height: 1.5;
    color: #8b97a1;

    a {
      color: #5f6b76;
      text-decoration: none;
      border-bottom: 1px solid transparent;
      transition: color var(--app-motion-fast) ease, border-color var(--app-motion-fast) ease;
    }

    a:hover {
      color: var(--c-navy);
      border-bottom-color: var(--c-orange);
    }

    a:focus-visible {
      outline: 2px solid var(--c-orange);
      outline-offset: 2px;
      border-radius: var(--app-radius-xs);
    }
  }

  .foot-dot {
    color: #c2cad1;
  }

  .foot-copy {
    margin: 0;
    font-size: var(--app-text-xs);
    line-height: 1.55;
    letter-spacing: 0.045em;
    color: #7d8993;
  }

  @media (max-width: 1120px) {
    grid-template-columns: minmax(0, 1fr) minmax(408px, 0.9fr);

    .brand-panel {
      padding-right: 44px;
      padding-left: 44px;
    }

    h1 {
      font-size: var(--login-headline-compact);
    }

    .brand-eyebrow {
      letter-spacing: 0.14em;
    }

    .brand-points {
      display: none;
    }

    .brand-foot {
      flex-direction: column;
      gap: 6px;
    }

    .foot-suffix {
      display: none;
    }
  }

  /* Keep the split layout usable on short laptop viewports. */
  @media (max-height: 780px) and (min-width: 901px) {
    .brand-panel {
      padding-top: 40px;
      padding-bottom: 24px;
    }

    .brand-copy {
      padding-top: 24px;
      padding-bottom: 24px;
    }

    .brand-points {
      display: none;
    }

    .brand-lede {
      font-size: var(--app-text-lg);
      line-height: 1.6;
      margin-bottom: 0;
    }

    .brand-foot {
      padding-top: 12px;
    }

    .form-panel {
      padding-top: 28px;
      padding-bottom: 18px;
    }

    .form-shell {
      padding-top: 24px;
      padding-bottom: 18px;
    }

    .form-intro h2 {
      font-size: var(--login-title-compact);
    }

    .form-sub {
      margin-bottom: 22px;
    }

    .field {
      margin-bottom: 14px;
    }

    .submit-button {
      height: 50px;
    }

    .form-foot {
      padding-top: 12px;
    }
  }

  @media (max-width: 900px) {
    display: block;
    min-height: 100vh;
    min-height: 100dvh;
    overflow-x: hidden;
    .page-lang {
      top: 22px;
      right: 18px;
      color: rgba(255, 255, 255, 0.8);

      &:hover {
        border-color: rgba(255, 255, 255, 0.16);
        background: rgba(255, 255, 255, 0.08);
      }

      select {
        color: #fff;
        font-size: var(--app-text-xl);
      }

      .lang-chevron {
        color: rgba(255, 255, 255, 0.72);
      }
    }

    .brand-panel {
      min-height: 0;
      padding: 28px 22px 34px;
    }

    .brand-head {
      padding-right: 118px;
    }

    .brand-wordmark {
      width: 142px;
    }

    .brand-legal {
      display: none;
    }

    .brand-copy {
      max-width: 560px;
      margin: 0;
      padding: 34px 0 0;
    }

    .brand-eyebrow {
      margin-bottom: 16px;
      font-size: calc(var(--app-text-2xs) - 1px);
      letter-spacing: 0.15em;
    }

    h1 {
      max-width: 520px;
      margin-bottom: 0;
      font-size: clamp(29px, 7vw, 38px);
      line-height: 1.1;
    }

    .brand-lede {
      display: none;
    }

    .brand-points,
    .brand-foot {
      display: none;
    }

    .brand-art {
      right: -210px;
      bottom: -280px;
      width: 560px;
      height: 560px;
      opacity: 0.8;
    }

    .form-panel {
      min-height: 0;
      padding: 32px 22px 22px;
    }

    .form-shell {
      max-width: 100%;
      padding: 6px 0 28px;
    }

    .form-intro h2 {
      font-size: var(--login-title-mobile);
    }

    .form-intro {
      max-width: 388px;
      margin: 0 auto;
      width: 100%;
    }

    .login-form,
    .invite-note {
      width: 100%;
      max-width: 388px;
      margin-left: auto;
      margin-right: auto;
    }

    .invite-note {
      margin-top: 24px;
    }

    .form-foot {
      padding-top: 16px;
    }
  }

  @media (max-width: 380px) {
    .brand-wordmark {
      width: 125px;
    }

    .brand-head {
      padding-right: 108px;
    }

    .page-lang {
      gap: 6px;
      padding-right: 8px;
      padding-left: 8px;

      select {
        max-width: 92px;
        font-size: var(--app-text-sm);
      }
    }

    .form-panel {
      padding-right: 18px;
      padding-left: 18px;
    }
  }
}
</style>
