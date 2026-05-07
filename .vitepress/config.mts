import { defineConfig } from 'vitepress'

export default defineConfig({
  title: "上大软工专硕考研分享",
  description: "2026 上海大学软件工程专硕考研 14个月备考实录",
  themeConfig: {
    // 网站顶部的导航栏
    nav: [
      { text: '首页', link: '/' },
      { text: '开始分享', link: '/overview/' }
    ],

    // 网站左侧的侧边栏大纲
    sidebar: [
      {
        text: '一、总体概览',
        items: [
          { text: '背景与考情', link: '/overview/' },
          { text: '备考全景时间轴', link: '/overview/timeline' }
        ]
      },
      {
        text: '二、公共课策略',
        items: [
          { text: '数学', link: '/public/math' },
          { text: '英语', link: '/public/english' },
          { text: '政治', link: '/public/politics' }
        ]
      },
      {
        text: '三、408 备考',
        items: [
          { text: '数据结构与OS', link: '/408/base' },
          { text: '计组与网络', link: '/408/advanced' }
        ]
      },
      {
        text: '四、复试与导师',
        items: [
          { text: '复试', link: '/interview/portfolio' },
          { text: '导师沟通指南', link: '/interview/mentor' }
        ]
      },
      {
        text: '五、避坑与资料库',
        items: [
          { text: '走过的弯路', link: '/resources/pitfalls' },
          { text: '资料分享', link: '/resources/downloads' }
        ]
      }
    ],

    // 右上角的社交链接（可以换成你的 GitHub 主页）
    socialLinks: [
      { icon: 'github', link: 'https://github.com/JncmdWZJ' }
    ]
  }
})