// ============================================================
// 網站上所有的內容都在這個檔案，想改文字、加作品、加友站，改這裡就好
// ============================================================

export const profile = {
  name: 'youcheng',
  nameZh: '宥成',
  birthday: new Date(2007, 5, 17), // 月份從 0 開始，5 = 6月
  intro:
    '臺中科技大學資管科的學生。喜歡料理、唱歌、說故事，也喜歡看動漫，' +
    '沒事就會問 AI 一堆哲學問題。',
  school: { name: '臺中科技大學', url: 'https://www.nutc.edu.tw/' },
  department: { name: '資管科', url: 'https://im.nutc.edu.tw/' },
  zodiac: '雙子座',
  mbti: 'ENFP-T 快樂小狗',
  travel: '去過 0 國，想去日本、土耳其',
}

// 競賽經歷：新的放上面。first: true 會蓋紅色的章
export const awards = [
  {
    title: '全國AI專題展',
    group: '資電領域',
    rank: '第一名',
    first: true,
    year: 2026,
    url: 'https://phpweb4.nutn.edu.tw/ilt/wordpress/?page_id=4308',
  },
  {
    title: '中科大畢業專題成果展',
    group: '數位內容與多媒體應用組',
    rank: '第三名',
    year: 2026,
    url: 'https://cidsexhibition.nutc.edu.tw/2026',
  },
]

// 新增作品：複製一個 { ... } 區塊，改成你的內容即可
// color 是車票的顏色；url 是點下去會開的網址，action 是票根上的字
export const projects = [
  {
    title: '心情漂流瓶',
    role: '後端',
    description:
      '畢業專題。把心情寫成漂流瓶，丟進不同主題的「海域」，可具名或匿名。' +
      '有留言、投票、追蹤與通知，還有小遊戲樂園。',
    tags: ['社群平台', '團隊開發'],
    color: '#2f80ed',
    url: 'https://drift-bottles.xyz/',
    action: '前往網站',
  },
  {
    title: '沿途',
    role: '全端，獨立開發',
    description:
      '把考試練習變成一趟火車旅程。上傳 PDF、PPT、Word 題目檔，交給 Google AI 整理成題庫，' +
      '目前有日文五十音、濁音、拗音路線。',
    tags: ['Google AI', 'Vercel'],
    color: '#ff7a1a',
    url: 'https://along-theway.vercel.app/',
    action: '前往網站',
  },
  {
    title: '疆域骰戰',
    role: '全端，獨立開發',
    description:
      '2 到 4 人連線的回合制擲骰遊戲。選一個國家、定下首都，向四周開墾，遇到對手就擲 d12 決勝負，' +
      '首都被攻陷兩次就滅國。可以安裝到手機主畫面。',
    tags: ['多人連線遊戲', 'Next.js'],
    color: '#d64545',
    url: 'https://jiangyu-dice-war.vercel.app/',
    action: '開始玩',
  },
  {
    title: '喵喵小窩',
    role: '後端',
    description:
      '兩個人專屬的小遊戲合輯加聊天室。可以一起養貓、你畫我猜、玩默契大考驗，' +
      '有情侶、閨蜜、兄弟三種模式。',
    tags: ['共同開發', 'Supabase'],
    color: '#f07fae',
    url: 'https://meow-nest.github.io/',
    action: '前往網站',
  },
  {
    title: 'aboutMeee',
    role: '全端，獨立開發',
    description: '就是你正在看的這個網站，部署在 GitHub Pages。',
    tags: ['React', 'Vite'],
    color: '#17a08c',
    url: 'https://github.com/YouCheng0617/aboutMeee',
    action: '看原始碼',
  },
]

export const skills = [
  {
    title: '後端',
    description: '主力戰場',
    items: ['Node.js', 'TypeScript', 'PostgreSQL', 'Linux', 'Git'],
  },
  {
    title: '前端',
    description: '寫得出來，美感另計',
    items: ['Next.js', 'React', 'JavaScript', 'HTML', 'CSS', 'Vite'],
  },
  {
    title: '語言',
    description: '會說、也愛說',
    items: ['中文', '日文'],
  },
  {
    title: '其他專長',
    description: '寫程式以外的我',
    items: ['社會科', '說故事', '料理', '唱歌'],
  },
]

export const friends = [
  { name: 'Zn', url: 'https://yuzen.dev', color: '#DAA520' },
  { name: '南宮有栖', url: 'https://blog.siewilly.me/', color: '#7b00ff' },
  { name: '匿名用戶9487', url: 'https://qwo877.github.io/me/home.html', color: '#CD7F32' },
  { name: '伊藤蒼太', url: 'https://itousouta15.tw/', color: '#5d7da1' },
  { name: '淳', url: 'https://chuen666666.github.io/', color: '#6b61f8' },
  { name: 'xuanxiao', url: 'https://xxuanxiao.pages.dev/', color: '#fff000' },
]

// 想加 IG、Discord 等，照格式加一行就好
export const socials = [
  { label: 'Email', text: '20070617TimmyAlan@gmail.com', url: 'mailto:20070617TimmyAlan@gmail.com' },
  { label: 'GitHub', text: 'YouCheng0617', url: 'https://github.com/YouCheng0617' },
]
