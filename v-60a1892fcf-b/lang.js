// The page in two languages. A plain script at the end of the page, so the words are right before the first paint.
// Order of choice: ?lang= in the address, the last choice, then the language of the browser.
(() => {
  const WORDS = {
  vi: {
    title: "Clawd: thú cưng pixel báo việc Claude Code trên Mac",
    about: "Clawd nổi trên màn hình Mac và báo khi Claude Code đang làm, đã xong hoặc cần bạn duyệt. Miễn phí, có 8 con vật để chọn.",
    skip: "Tới phần cần biết",
    navTry: "Dùng thử",
    navFacts: "Cần biết",
    h1: "Mèo canh Claude",
    intro: "Clawd nổi trên màn hình Mac, báo khi Claude Code làm xong, gặp lỗi hoặc cần bạn duyệt. Bạn cứ yên tâm làm việc khác.",
    start: "Xem Clawd làm việc",
    pickAnimal: "Chọn con vật:",
    coat: "Chọn màu lông:",
    work: "Nhìn là biết Claude làm gì",
    workText: "Đọc file thì soi kính lúp, chạy lệnh thì ngồi bên terminal, tra web thì ôm quả địa cầu. Bong bóng ghi rõ tên session và việc đang làm.",
    ask: "Claude cần bạn",
    askText: "{Pet} giơ tay cho tới khi bạn trả lời. Bấm vào {pet} để mở session đang chờ trong app Claude, hoặc mở terminal bạn đang dùng. Thử nhé: cho Claude chạy test không?",
    allow: "Cho phép",
    deny: "Từ chối",
    done: "Xong việc, ăn mừng",
    doneText: "{Pet} nhảy mừng trong 8 giây rồi tự nghỉ. Bạn không phải tắt thông báo nào.",
    fail: "Gặp lỗi, biết sớm",
    failText: "Khi Claude dừng giữa chừng, {pet} khóc để bạn kịp quay lại xử lý.",
    sleep: "Hết việc thì ngủ",
    sleepText: "Vuốt qua vuốt lại để cưng nựng. {Pet} sẽ cười, nhồi chân, thả vài trái tim rồi ngủ tiếp.",
    try: "Thử ngay trên trang",
    tryText: "Mỗi con nhỏ là một session đang chờ, bấm vào để mở. Để yên con trỏ trên {pet} to (hoặc chạm vào) để xem các session đang chạy. Kéo góc dưới bên phải để đổi cỡ. Khi bạn ẩn {pet} to, {pet} nhỏ trên menu bar báo việc thay.",
    hide: "Ẩn {pet} to",
    show: "Hiện {pet} to",
    tune: "Chỉnh theo ý bạn",
    tuneText: "Đây là cửa sổ Cài đặt của Clawd, dùng thử được ngay. Đổi con vật, màu hay kích thước, kết quả hiện luôn trên trang.",
    tuneDark: "Xem giao diện tối",
    tuneLight: "Xem giao diện sáng",
    openMenu: "Mở menu của Clawd",
    menu: "Menu của Clawd",
    navInstall: "Cài",
    get: "Tải cho Mac",
    install: "Cài trên Mac",
    installText: "Miễn phí, chưa tới 1 MB. Cần macOS 14 trở lên và Claude Code. Chạy trên chip Apple và Intel; bản Intel chưa được thử trên máy thật.",
    download: "Tải Clawd.dmg",
    step1: "Kéo vào Applications",
    step1Text: "Mở file Clawd.dmg vừa tải, rồi kéo Clawd vào thư mục Applications.",
    step2: "Cho phép mở app",
    step2Text: "macOS chặn Clawd ở lần mở đầu tiên, vì bản này chưa được Apple xác minh. Vào Cài đặt hệ thống › Quyền riêng tư & Bảo mật, kéo xuống và bấm Vẫn mở.",
    step3: "Bấm Kết nối",
    step3Text: "Clawd xin phép trước khi thêm hook vào ~/.claude/settings.json, và sao lưu file cũ ngay bên cạnh.",
    step4: "Giao việc cho Claude",
    step4Text: "Gửi một yêu cầu trong Claude Code, {pet} sẽ thức dậy. Nếu session mở từ trước chưa có phản hồi, hãy mở lại session đó.",
    remove: "Gỡ cài đặt: tắt “Nghe Claude Code” trong Cài đặt của Clawd, thoát app, rồi xoá Clawd khỏi Applications.",
    facts: "Điều cần biết",
    fact1: "Bạn luôn là người duyệt",
    fact1Text: "Clawd chỉ báo tin. Cho phép hay từ chối vẫn do bạn bấm trong Claude Code.",
    fact2: "Dữ liệu ở lại máy bạn",
    fact2Text: "Clawd đọc hook, trạng thái session và nhật ký của app Claude ngay trên máy, và không kết nối mạng.",
    fact3: "Không lộ lệnh gốc",
    fact3Text: "Câu lệnh có thể chứa mật khẩu, nên bong bóng chỉ hiện phần mô tả.",
    fact4: "8 con vật, 10 màu mèo",
    fact4Text: "Kích thước và độ trong suốt chỉnh riêng cho con vật và bong bóng. Nền bong bóng mờ đi, chữ vẫn rõ.",
    fact5: "Gọn trên màn hình",
    fact5Text: "Bầu trời và thời tiết chỉ có ở trang này. Trên Mac, bạn chỉ thấy {pet} và bong bóng trên nền trong suốt.",
    fact6: "Phiên bản 0.3",
    fact6Text: "Mới: mỗi session đang chờ có một con vật riêng, bấm một lần là mở. Clawd có tiếng Việt và tiếng Anh, và vẫn đang được hoàn thiện.",
    version: "Phiên bản 0.3, 2026",
    own: "Dự án cá nhân, không liên kết với Anthropic",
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
    chats: ["website · Form liên hệ", "shop · Giỏ hàng", "api · Thêm test", "blog · Bài mới"],
    times: ["4 phút", "1 phút", "12 phút", "6 phút"],
    app: {
      sessions: "Các session", needsYou: "Cần bạn", working: "Đang chạy", finished: "Vừa xong", jump: "Tới session đang chờ: ⌃⌥⌘J",
      showBig: "Hiện {pet} to", showBigNote: "Khi ẩn, {pet} nhỏ trên menu bar báo thay.", color: "Màu", catColor: "Màu mèo", openSettings: "Cài đặt…", startAtLogin: "Tự chạy khi mở máy", quit: "Thoát Clawd",
      settingsTitle: "Cài đặt Clawd", languageTitle: "Ngôn ngữ", pet: "{Pet}", animal: "Con vật", outline: "Viền", bubble: "Bong bóng", general: "Chung", size: "Kích thước", transparency: "Độ trong suốt", listen: "Nghe Claude Code", listenNote: "Thêm hook vào ~/.claude/settings.json.", reset: "Về mặc định",
    },
    animals: {"cat": "Mèo", "fox": "Cáo", "redPanda": "Gấu trúc đỏ", "shiba": "Chó Shiba", "raccoon": "Gấu mèo", "rabbit": "Thỏ", "panda": "Gấu trúc", "penguin": "Chim cánh cụt"},
    coats: {"clay": "Cam đất", "honey": "Vàng nắng", "cream": "Kem", "brown": "Nâu", "gray": "Xám", "black": "Đen", "pink": "Hồng", "purple": "Tím", "blue": "Xanh biển", "mint": "Xanh mint"},
  },
  en: {
    title: "Clawd: a pixel pet for Claude Code on your Mac",
    about: "Clawd floats on your Mac screen and tells you when Claude Code is working, done, or waiting for your approval. Free, with 8 animals to choose from.",
    skip: "Skip to the facts",
    navTry: "Try it",
    navFacts: "Facts",
    h1: "Claude’s watchcat",
    intro: "Clawd floats on your Mac screen and tells you when Claude Code finishes, hits an error or needs your approval. You get on with your work.",
    start: "See Clawd at work",
    pickAnimal: "Pick an animal:",
    coat: "Pick a coat:",
    work: "Claude at a glance",
    workText: "A magnifying glass for reading files, a terminal for running commands, a globe for searching the web. The bubble names the session and the task.",
    ask: "Claude needs you",
    askText: "The {pet} waves until you answer. Click it to open the waiting session in the Claude app, or to bring up your terminal. Try it: may Claude run the tests?",
    allow: "Allow",
    deny: "Deny",
    done: "Done, and celebrating",
    doneText: "The {pet} cheers for 8 seconds, then settles down. There is no notification to dismiss.",
    fail: "Know when it fails",
    failText: "When Claude stops halfway, the {pet} cries, so you can step in early.",
    sleep: "No work, nap time",
    sleepText: "Stroke back and forth to pet it. The {pet} smiles, kneads, sends up a few hearts and goes back to sleep.",
    try: "Try it on this page",
    tryText: "Each little animal is a session waiting for you; click one to open it. Rest the pointer on the big {pet}, or tap it, to see the running sessions. Drag the bottom right corner to resize. Hide the big {pet} and the small one in the menu bar reports instead.",
    hide: "Hide the big {pet}",
    show: "Show the big {pet}",
    tune: "Make it yours",
    tuneText: "This is Clawd’s settings window, and you can use it right here. Change the animal, color or size and see the result on the page.",
    tuneDark: "See the dark look",
    tuneLight: "See the light look",
    openMenu: "Open Clawd’s menu",
    menu: "Clawd’s menu",
    navInstall: "Install",
    get: "Get it for Mac",
    install: "Install on your Mac",
    installText: "Free, and under 1 MB. Requires macOS 14 or later and Claude Code. Runs on Apple and Intel chips; the Intel build has not been tested on a real Mac yet.",
    download: "Download Clawd.dmg",
    step1: "Drag it to Applications",
    step1Text: "Open the Clawd.dmg you downloaded, then drag Clawd to the Applications folder.",
    step2: "Allow the app to open",
    step2Text: "macOS blocks Clawd the first time you open it, because Apple has not verified this build. Go to System Settings › Privacy & Security, scroll down and click Open Anyway.",
    step3: "Click Connect",
    step3Text: "Clawd asks for permission before it adds hooks to ~/.claude/settings.json, and backs up the old file next to it.",
    step4: "Give Claude a task",
    step4Text: "Send a request in Claude Code and the {pet} wakes up. If a session that was already open gets no reaction, reopen it.",
    remove: "To uninstall, turn off “Listen to Claude Code” in Clawd’s settings, quit the app, then delete Clawd from Applications.",
    facts: "Good to know",
    fact1: "You stay in charge",
    fact1Text: "Clawd only reports. You still allow or deny every request in Claude Code.",
    fact2: "Your data stays put",
    fact2Text: "Clawd reads hooks, session status and the Claude app’s log on your Mac, and never connects to the network.",
    fact3: "Commands stay private",
    fact3Text: "A command can contain a password, so the bubble shows only its description.",
    fact4: "8 animals, 10 cat coats",
    fact4Text: "Set the size and transparency of the animal and the bubble separately. The bubble’s background fades; its text stays clear.",
    fact5: "Light on your screen",
    fact5Text: "The sky and the weather are for this page only. On your Mac you see just the {pet} and its bubble, on a clear background.",
    fact6: "Version 0.3",
    fact6Text: "New: every waiting session gets its own little animal, and one click opens it. Clawd speaks English and Vietnamese, and is still being improved.",
    version: "Version 0.3, 2026",
    own: "A personal project, not affiliated with Anthropic",
    stroke: "Pet the {pet}",
    works: "Pick a task for Claude",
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
    chats: ["website · Contact form", "shop · Cart", "api · Add tests", "blog · New post"],
    times: ["4 min", "1 min", "12 min", "6 min"],
    app: {
      sessions: "Sessions", needsYou: "Needs you", working: "Working", finished: "Just finished", jump: "Go to the waiting session: ⌃⌥⌘J",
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
