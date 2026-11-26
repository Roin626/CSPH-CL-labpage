# 杨正林院士团队实验室网站

面向 GitHub Pages 的静态实验室主页，包含团队介绍、研究方向、工程技术岗位和应聘方式。

## 本地预览

在项目目录运行：

```powershell
python -m http.server 8080
```

浏览器访问 `http://localhost:8080`。

## 发布到 GitHub Pages

1. 在 GitHub 新建空仓库，将本目录中的全部文件推送到 `main` 分支。
2. 打开仓库 `Settings` → `Pages`。
3. 在 `Build and deployment` 中，将 `Source` 设为 `GitHub Actions`。
4. 推送后，`.github/workflows/pages.yml` 会自动完成部署。

站点为纯 HTML、CSS 和 JavaScript，无需安装依赖或执行构建命令。
