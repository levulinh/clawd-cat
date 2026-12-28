// The page in two languages. A plain script at the end of the page, so the words are right before the first paint.
// Order of choice: ?lang= in the address, the last choice, then the language of the browser.
(() => {
  const WORDS = {
  vi: {
    title: "Clawd: con mèo canh Claude Code trên Mac",
    about: "Con mèo pixel nổi trên màn hình Mac, báo khi Claude Code đang làm, đã xong hoặc cần bạn duyệt.",
    skip: "Tới phần cần biết",
    navTry: "Dùng thử",
    navFacts: "Cần biết",
    h1: "Mèo canh Claude",
    intro: "Clawd là con mèo pixel nổi trên màn hình Mac, trông Claude Code giùm bạn. Không thích mèo thì chọn con khác.",
    start: "Giao việc cho Claude",
    pickAnimal: "Chọn con vật:",
    coat: "Chọn màu mèo:",
    work: "Claude làm gì, nó làm nấy",
    workText: "Đọc file thì soi kính lúp, chạy lệnh thì mở terminal, tra web thì ôm quả địa cầu. Bong bóng ghi tên session và việc đang làm.",
    ask: "Claude cần bạn",
    askText: "{Pet} giơ tay tới khi bạn trả lời. Trên máy, bấm vào {pet} là tới đúng session đang hỏi: cho Claude chạy test không?",
    allow: "Cho phép",
    deny: "Từ chối",
    done: "Xong, bắn pháo hoa",
    doneText: "{Pet} nhảy mừng 8 giây rồi thôi, không đòi bạn bấm tắt.",
    fail: "Lỗi thì trời mưa",
    failText: "Claude dừng giữa chừng, {pet} khóc để bạn biết mà quay lại.",
    sleep: "Hết việc thì ngủ",
    sleepText: "Vuốt qua vuốt lại trên người nó: nó cười, nhồi chân và thả tim, rồi ngủ tiếp.",
    try: "Nuôi thử một con",
    tryText: "Kéo góc dưới bên phải của {pet} để đổi cỡ. Bấm {pet} nhỏ trên menu bar để mở menu; ẩn {pet} to thì con nhỏ làm thay, bóng chat chuyển lên theo.",
    hide: "Ẩn {pet} to",
    show: "Hiện {pet} to",
    tune: "Chỉnh tới khi ưng",
    tuneText: "Đây là cửa sổ Cài đặt của app, bấm và kéo thử được. Con vật và màu đổi ở mọi chỗ trên trang; cỡ, viền và độ trong suốt đổi cả {pet} trên màn hình ở trên.",
    tuneDark: "Xem giao diện tối",
    tuneLight: "Xem giao diện sáng",
    openMenu: "Mở menu của Clawd",
    menu: "Menu của Clawd",
    navInstall: "Cài",
    get: "Tải cho Mac",
    install: "Cài trên Mac",
    installText: "Cần macOS 14 trở lên và Claude Code. App miễn phí, nặng chưa tới 1 MB, chạy cả chip Apple lẫn Intel.",
    download: "Tải Clawd.dmg",
    step1: "Kéo vào Applications",
    step1Text: "Mở file Clawd.dmg vừa tải rồi kéo Clawd sang thư mục Applications.",
    step2: "Cho phép mở lần đầu",
    step2Text: "Bản này chưa được Apple xác minh nên macOS sẽ chặn. Bấm mở Clawd một lần, rồi vào Cài đặt hệ thống › Quyền riêng tư & Bảo mật, kéo xuống và bấm Vẫn mở.",
    step3: "Bấm Kết nối",
    step3Text: "Clawd hỏi trước khi thêm hook vào ~/.claude/settings.json, và sao lưu file cũ ngay bên cạnh.",
    step4: "Giao việc cho Claude",
    step4Text: "Gửi một câu trong Claude Code là {pet} thức dậy. Session mở từ trước mà nó chưa nghe thì mở lại session đó.",
    remove: "Muốn gỡ: tắt “Nghe Claude Code” trong Cài đặt của Clawd, thoát app rồi xoá nó khỏi Applications.",
    facts: "Dưới lớp tuyết",
    fact1: "{Pet} không bấm thay bạn",
    fact1Text: "Cho phép hay từ chối vẫn là bạn bấm trong Claude Code.",
    fact2: "Không gì rời khỏi máy",
    fact2Text: "{Pet} đọc hook, trạng thái session và nhật ký của app Claude ngay trên máy, không dùng mạng.",
    fact3: "Lệnh gốc được giấu",
    fact3Text: "Lệnh có thể chứa mật khẩu, nên bong bóng chỉ ghi phần mô tả.",
    fact4: "Chỉnh theo ý bạn",
    fact4Text: "Có 8 con vật, riêng mèo có 10 màu. Cỡ và độ trong suốt chỉnh riêng cho con vật và cho bong bóng; nền mờ đi, chữ vẫn rõ.",
    fact5: "Trên Mac không có thời tiết",
    fact5Text: "Bầu trời chỉ có ở trang này. Trên máy bạn chỉ có {pet} và bong bóng, nền trong suốt.",
    fact6: "Bản đầu tiên",
    fact6Text: "Đây là bản 0.1, có tiếng Việt và tiếng Anh. Lỗi vặt chắc còn, tính năng cũng còn thêm.",
    version: "Bản 0.1, 2026",
    own: "Dự án cá nhân, không thuộc Anthropic",
    stroke: "Vuốt {pet}",
    works: "Chọn việc cho Claude",
    size: "Cỡ {pet}",
    thinking: ["Nghĩ", "Đang suy nghĩ", "Suy nghĩ…"],
    inspecting: ["Đọc", "Đang đọc form.ts", "Read form.ts"],
    working: ["Sửa", "Đang sửa form.ts", "Edit form.ts"],
    running: ["Chạy lệnh", "Chạy test", "Bash npm test"],
    browsing: ["Tra web", "Đang tra web", "WebSearch"],
    delegating: ["Giao việc", "Đang giao việc cho agent", "Agent"],
    needsYou: "Cần bạn duyệt",
    finished: "Xong rồi",
    failed: "Gặp lỗi",
    finishedLine: "Xong",
    catAwake: "{Pet} đang nhìn quanh",
    catWorking: "{Pet} đang làm việc",
    catNeedsYou: "{Pet} giơ tay gọi bạn",
    catDone: "{Pet} nhảy mừng",
    catFailed: "{Pet} khóc",
    catAsleep: "{Pet} đang ngủ",
    bigCat: "{Pet} to",
    app: {
      showBig: "Hiện {pet} to", showBigNote: "Khi ẩn, {pet} nhỏ trên menu bar báo thay.", color: "Màu", catColor: "Màu mèo", openSettings: "Cài đặt…", startAtLogin: "Tự chạy khi mở máy", quit: "Thoát Clawd",
      settingsTitle: "Cài đặt Clawd", languageTitle: "Ngôn ngữ", pet: "{Pet}", animal: "Con vật", outline: "Viền", bubble: "Bong bóng", general: "Chung", size: "Kích thước", transparency: "Độ trong suốt", listen: "Nghe Claude Code", listenNote: "Thêm hook vào ~/.claude/settings.json.", reset: "Về mặc định",
    },
    animals: {"cat": "Mèo", "fox": "Cáo", "redPanda": "Gấu trúc đỏ", "shiba": "Chó Shiba", "raccoon": "Gấu mèo", "rabbit": "Thỏ", "panda": "Gấu trúc", "penguin": "Chim cánh cụt"},
    coats: {"clay": "Cam đất", "honey": "Vàng nắng", "cream": "Kem", "brown": "Nâu", "gray": "Xám", "black": "Đen", "pink": "Hồng", "purple": "Tím", "blue": "Xanh biển", "mint": "Xanh mint"},
  },
  en: {
    title: "Clawd: a cat that watches Claude Code on your Mac",
    about: "A pixel cat that floats on your Mac screen and tells you when Claude Code is working, done, or waiting for your approval.",
    skip: "Skip to the facts",
    navTry: "Try it",
    navFacts: "Facts",
    h1: "Claude’s watchcat",
    intro: "Clawd is a pixel cat that floats on your Mac screen and keeps an eye on Claude Code. Not a cat person? Pick another animal.",
    start: "Give Claude a job",
    pickAnimal: "Pick an animal:",
    coat: "Pick a coat:",
    work: "Claude works, your pet mimes",
    workText: "Reading a file, it takes out a magnifying glass. Running a command, it opens a terminal. Searching the web, it hugs a globe. The bubble names the session and the job.",
    ask: "Claude needs you",
    askText: "The {pet} waves until you answer. On your Mac, a click on it opens the session that is asking: may Claude run the tests?",
    allow: "Allow",
    deny: "Deny",
    done: "Done, cue fireworks",
    doneText: "The {pet} cheers for 8 seconds, then stops. Nothing to dismiss.",
    fail: "Errors bring rain",
    failText: "When Claude stops halfway, the {pet} cries so you know to come back.",
    sleep: "No work, cat nap",
    sleepText: "Stroke it back and forth to pet it. It smiles, kneads and lets go of a few hearts, then sleeps on.",
    try: "Take one for a spin",
    tryText: "Drag the {pet}’s bottom right corner to resize it. Click the small {pet} in the menu bar for its menu; hide the big {pet} and the small one takes over, chat bubble included.",
    hide: "Hide the big {pet}",
    show: "Show the big {pet}",
    tune: "Tune it to taste",
    tuneText: "This is the app’s settings window, and it works. The animal and its color change all over the page; size, outline and transparency also change the {pet} on the screen above.",
    tuneDark: "See the dark look",
    tuneLight: "See the light look",
    openMenu: "Open Clawd’s menu",
    menu: "Clawd’s menu",
    navInstall: "Install",
    get: "Get it for Mac",
    install: "Install it on your Mac",
    installText: "You need macOS 14 or later and Claude Code. The app is free, under 1 MB, and runs on Apple and Intel chips.",
    download: "Download Clawd.dmg",
    step1: "Drag it to Applications",
    step1Text: "Open the Clawd.dmg you downloaded and drag Clawd to the Applications folder.",
    step2: "Allow the first start",
    step2Text: "Apple has not verified this build, so macOS will block it. Open Clawd once, then go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
    step3: "Click Connect",
    step3Text: "Clawd asks before it adds hooks to ~/.claude/settings.json, and backs up the old file next to it.",
    step4: "Give Claude a job",
    step4Text: "Send a message in Claude Code and the {pet} wakes up. If a session you already had open stays silent, reopen it.",
    remove: "To remove it: turn off “Listen to Claude Code” in Clawd’s settings, quit the app and delete it from Applications.",
    facts: "Under the snow",
    fact1: "It never clicks for you",
    fact1Text: "Allow or deny is still your call, made in Claude Code.",
    fact2: "Nothing leaves your Mac",
    fact2Text: "The {pet} reads hooks, session status and the Claude app’s log on your Mac, and never uses the network.",
    fact3: "Raw commands stay hidden",
    fact3Text: "A command can hold a password, so the bubble only shows its description.",
    fact4: "Set it up your way",
    fact4Text: "There are 8 animals, and the cat has 10 coats. Size and opacity are set separately for the animal and the bubble; the background fades, the text stays clear.",
    fact5: "No weather on your Mac",
    fact5Text: "The sky lives on this page only. On your Mac there is just the {pet} and its bubble, on a clear background.",
    fact6: "An early version",
    fact6Text: "This is version 0.1, in English and Vietnamese. Expect a few rough edges, and more to come.",
    version: "Version 0.1, 2026",
    own: "A personal project, not affiliated with Anthropic",
    stroke: "Pet the {pet}",
    works: "Pick a job for Claude",
    size: "{Pet} size",
    thinking: ["Think", "Thinking", "Thinking…"],
    inspecting: ["Read", "Reading form.ts", "Read form.ts"],
    working: ["Edit", "Editing form.ts", "Edit form.ts"],
    running: ["Run", "Running the tests", "Bash npm test"],
    browsing: ["Search", "Searching the web", "WebSearch"],
    delegating: ["Delegate", "Handing work to an agent", "Agent"],
    needsYou: "Needs your OK",
    finished: "All done",
    failed: "Hit an error",
    finishedLine: "Done",
    catAwake: "The {pet} looks around",
    catWorking: "The {pet} at work",
    catNeedsYou: "The {pet} waves at you",
    catDone: "The {pet} jumps for joy",
    catFailed: "The {pet} cries",
    catAsleep: "The {pet} is asleep",
    bigCat: "Big {pet}",
    app: {
      showBig: "Show the big {pet}", showBigNote: "When hidden, the small one in the menu bar takes over.", color: "Color", catColor: "Cat color", openSettings: "Settings…", startAtLogin: "Start at login", quit: "Quit Clawd",
      settingsTitle: "Clawd Settings", languageTitle: "Language", pet: "{Pet}", animal: "Animal", outline: "Outline", bubble: "Bubble", general: "General", size: "Size", transparency: "Transparency", listen: "Listen to Claude Code", listenNote: "Adds hooks to ~/.claude/settings.json.", reset: "Reset to defaults",
    },
    animals: {"cat": "Cat", "fox": "Fox", "redPanda": "Red panda", "shiba": "Shiba", "raccoon": "Raccoon", "rabbit": "Rabbit", "panda": "Panda", "penguin": "Penguin"},
    coats: {"clay": "Clay", "honey": "Honey", "cream": "Cream", "brown": "Brown", "gray": "Gray", "black": "Black", "pink": "Pink", "purple": "Purple", "blue": "Blue", "mint": "Mint"},
  },
  }
  const KEY = 'clawd-lang'
  const read = () => { try { return localStorage.getItem(KEY) } catch { return null } }
  const wanted = [new URLSearchParams(location.search).get('lang'), read(), (navigator.language || 'vi').startsWith('vi') ? 'vi' : 'en']
  let pet = 'cat'
  /** Puts the name of the chosen animal into a text: {Pet} as it is, {pet} in the middle of a sentence. */
  const fill = (text) => {
    const name = WORDS[now].animals[pet]
    return typeof text === 'string' ? text.replaceAll('{Pet}', name).replaceAll('{pet}', name[0].toLowerCase() + name.slice(1)) : text
  }
  let now = wanted.find((lang) => Object.hasOwn(WORDS, lang))
  const button = document.getElementById('lang')

  function apply() {
    const words = WORDS[now]
    document.documentElement.lang = now
    document.title = words.title
    document.querySelector('meta[name="description"]').content = words.about
    document.querySelectorAll('[data-t]').forEach((item) => { item.textContent = fill(words[item.dataset.t]) })
    document.querySelectorAll('[data-app]').forEach((item) => { item.textContent = fill(words.app[item.dataset.app]) })
    document.querySelectorAll('[data-app-label]').forEach((item) => item.setAttribute('aria-label', item.dataset.appLabel.split(' ').map((key) => fill(words.app[key])).join(', ')))
    document.querySelectorAll('[data-t-label]').forEach((item) => item.setAttribute('aria-label', fill(words[item.dataset.tLabel])))
    button.textContent = now === 'vi' ? 'EN' : 'VI'
    button.lang = now === 'vi' ? 'en' : 'vi'
    button.setAttribute('aria-label', now === 'vi' ? 'Switch to English' : 'Đổi sang tiếng Việt')
  }

  button.addEventListener('click', () => {
    now = now === 'vi' ? 'en' : 'vi'
    try { localStorage.setItem(KEY, now) } catch { /* private window: the choice lasts for this visit */ }
    const address = new URL(location.href)
    address.searchParams.set('lang', now)
    history.replaceState(null, '', address)
    apply()
    dispatchEvent(new Event('languagechosen'))
  })
  window.say = (key) => fill(WORDS[now][key])
  window.setPet = (id) => { pet = id; apply() }
  window.WORDS = WORDS
  apply()
})()
