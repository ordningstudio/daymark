# DayMark 网页

DayMark 的介绍页：名字、一句话、演示视频、四张截图、测试链接。只有网页和图片，不用编译，双击 `index.html` 就能看。

## 换上测试链接

打开 `index.html`，把 `href="#soon"` 里的 `#soon` 换成测试链接，只有这一处。

没换之前，点「加入测试」会显示「测试还没开始，过几天再来看看。」

## 放到 GitHub Pages

1. 在 GitHub 新建一个公开仓库，名字用 `daymark`，别的都不勾。
2. 在这个文件夹里运行（`<用户名>` 换成自己的）：

   ```bash
   git init -b main
   git config user.email "<GitHub 的 noreply 邮箱>"
   git add .
   git commit -m "DayMark 网页"
   git remote add origin git@github.com:<用户名>/daymark.git
   git push -u origin main
   ```

   提交里会带上邮箱，公开仓库里谁都能看到，所以这里换成 noreply 邮箱，地址在 GitHub 的 Settings → Emails 里。

3. 打开仓库的 Settings → Pages，Source 选 Deploy from a branch，分支选 `main`，文件夹选 `/ (root)`，点 Save。
4. 过一两分钟打开 `https://<用户名>.github.io/daymark/`。

以后改了什么，提交再推送一次，网页就会更新。

## 换截图和视频

都在 `assets` 里，每样两份：`-light` 是浅色，`-dark` 是深色。用同样的文件名盖掉就行。

- 截图：780 × 1696，WebP
- 视频：600 × 1304，MP4（H.264），没有声音
- `demo-light.webp`、`demo-dark.webp`：视频的第一帧，视频还没放出来时先显示它，换视频时一起换
