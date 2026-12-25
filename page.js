// 中文、英文两个页面共用。isDark、applyTheme 在每个页面的 <head> 里

// 视频：看得见才放。系统里开了“减弱动态效果”的话先停着，点了再放
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches

const updates = [...document.querySelectorAll('video')].map(video => {
  const button = document.querySelector('template').content.firstElementChild.cloneNode(true)
  let isOn = !calm, isVisible = false

  function update() {
    // 换过日间 / 夜间，视频也要换成那一份。没看到的先不换，免得白下载
    if (isVisible && video.currentSrc && !video.currentSrc.includes(isDark() ? '-dark' : '-light')) video.load()
    button.classList.toggle('paused', !isOn)
    button.setAttribute('aria-label', isOn ? button.dataset.pause : button.dataset.play)
    if (!isOn || !isVisible) return video.pause()
    video.play().catch(error => {
      if (error.name !== 'NotAllowedError') return
      isOn = false  // 省电模式下不让自动播放，等人来点
      update()
    })
  }

  button.onclick = () => { isOn = !isOn; update() }
  const threshold = video.autoplay ? .1 : .5  // 最上面的露出一点就放，下面两段要露出一半
  new IntersectionObserver(entries => {
    isVisible = entries.at(-1).intersectionRatio >= threshold
    update()
  }, { threshold }).observe(video)
  video.controls = false
  video.closest('.demo, .clip').append(button)
  return update
})

// 换语言：选了哪个就打开哪一页。按“返回”回来时，显示的还是这一页的语言
const language = document.querySelector('.lang select')
language.onchange = () => { location.href = language.value }
addEventListener('pageshow', () => { for (const option of language.options) option.selected = option.defaultSelected })
language.parentElement.hidden = false

// 日间 / 夜间的开关
const themeSwitch = document.querySelector('.theme')

function showTheme() {
  applyTheme()
  themeSwitch.setAttribute('aria-checked', isDark())
  for (const update of updates) update()
}

themeSwitch.onclick = () => {
  const dark = !isDark()
  // 换回和系统一样的就不用再记，以后接着跟系统走
  chosen = dark === system.matches ? '' : dark ? 'dark' : 'light'
  try { localStorage.setItem('daymark-theme', chosen) } catch {}
  showTheme()
}
system.onchange = showTheme
themeSwitch.hidden = false
showTheme()
