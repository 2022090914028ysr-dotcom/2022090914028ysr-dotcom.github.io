# Ada's Blog

Personal blog based on the MIT-licensed [Fuwari](https://github.com/saicaca/fuwari) theme, using Astro and Tailwind CSS. Original theme copyright and license are retained in LICENSE. The reference blog's personal articles, photos and identity have not been reused.

## 本地运行

建议 Node.js 20 + pnpm 9。

```bash
npm install -g pnpm@9
pnpm install --frozen-lockfile
pnpm dev
```

## 自定义

- `src/config.ts`：站名、主题色、个人简介、头像、社交链接和导航栏。
- `src/content/spec/about.md`：关于我。
- `src/content/posts/`：Markdown 博客文章。
- `public/images/`：头像和横幅，可替换为个人图片。
- `astro.config.mjs`：站点配置。

## 新建文章

```bash
pnpm new-post my-first-post
```

再编辑 `src/content/posts/my-first-post.md`，提交即可。

## GitHub Pages 免费部署

1. 创建新的 GitHub 仓库，名称设为 `你的GitHub用户名.github.io`，公开仓库。
2. 将本源码文件（包含隐藏的 `.github` 文件夹）提交到 main 分支。
3. 在仓库 Settings → Pages → Build and deployment → Source 选择 GitHub Actions。
4. 在 Actions 中运行 Deploy to GitHub Pages。后续每次推送 main 将自动更新。
5. 网站地址为 `https://你的GitHub用户名.github.io/`。工作流自动配置站点 origin 和 base path。

如果希望为本地开发设置 GitHub URL，可设环境变量 SITE_URL；仓库级站点可设 SITE_BASE。

主题：Fuwari（MIT）。头像、横幅和两篇示例文章为本项目初始化素材，可自由替换。
