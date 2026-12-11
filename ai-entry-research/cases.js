window.atlasCases = [
  {
    id: 'figma', product: 'Figma Design', feature: 'Agents', surface: 'selection',
    cue: '选中图层旁的蓝色星芒', route: '选中图层 → Agents → 描述需求', use: '面向选中图层发起设计修改',
    visual: '蓝底白色星芒贴着图层选区，悬停时才出现 Agents 名称。图标在彩色画布上有清楚轮廓，静止时提供的功能信息较少。',
    interaction: '先选择图层，再从浮动入口唤起 Agent。选区提供对象上下文，输入框接收用户对设计的要求。',
    perception: '贴近选区可能让用户以为只会影响当前图层。Figma 社区有用户提到浮钮与画布操作位置相邻时容易误点，这是个案反馈。',
    test: '请参与者尝试在选区边缘调整对象，并在发起 Agent 前预测它会处理哪些图层。',
    evidence: '社区截图 · Figma 官方功能文档', alt: 'Figma 选区旁蓝色 Agents 图标与黑色提示标签',
    links: [['官方功能文档', 'https://help.figma.com/hc/en-us/articles/37998629035799-Work-with-the-Figma-agent-in-design-files'], ['社区截图与反馈', 'https://forum.figma.com/share-your-feedback-26/the-icon-for-the-new-figma-agent-is-in-the-worst-spot-54260']]
  },
  {
    id: 'word', product: 'Microsoft Word', feature: 'Explain', surface: 'selection',
    cue: '浮钮里的灯泡和 Explain', route: '阅读模式划选文本 → Explain', use: '解释选中的词句与段落',
    visual: '小型白色浮钮紧贴选区。通用灯泡提示「解释或提示」，Explain 直接给出动作。',
    interaction: '阅读模式下选中文字后点按 Explain，调用 Copilot 解释选中的内容。入口围绕理解当前文档这一个任务。',
    perception: '动词和选区一起，有机会让首次使用者在点按前判断「会解释这段文字」。单看灯泡或 Explain，用户未必知道由 Copilot 提供。',
    test: '分别询问「点了会发生什么」与「你觉得谁在提供这个功能」，观察动作理解与 AI 归属是否一致。',
    evidence: 'Microsoft 官方帮助截图', alt: 'Word 选中文字旁的灯泡及 Explain 按钮',
    links: [['官方功能文档与截图', 'https://support.microsoft.com/en-us/word/explain-function-in-word-viewing-mode']]
  },
  {
    id: 'apple', product: 'Apple Intelligence', feature: 'Writing Tools', surface: 'selection',
    cue: '选区边缘的蓝色系统图标', route: '选中文字 → 写作工具 → 校对／改写／总结', use: '在系统支持的应用内处理选中的文字',
    visual: '官方演示里，小型蓝色图标落在选区起点附近，与上方传统格式工具相邻。系统标识和选区的关联靠位置建立。',
    interaction: '在支持的文本环境选择文字后调用 Writing Tools，再选择校对、改写或总结。布局随应用与系统环境变化。',
    perception: '用户可能先认出「系统在帮我处理这段文字」。图标独立出现时，对首次使用且有明确任务的人来说，动作仍要通过菜单确认。',
    test: '给出「把选中的段落总结成一句话」任务，观察用户会先找选区附近还是格式工具条。',
    evidence: 'Apple 官方演示 · 2024', alt: '蓝色写作工具图标贴着选区左侧，上方有文字格式条',
    links: [['官方演示与功能介绍', 'https://www.apple.com/newsroom/2024/10/apple-intelligence-is-available-today-on-iphone-ipad-and-mac/']]
  },
  {
    id: 'miro', product: 'Miro Docs', feature: 'Miro AI', surface: 'selection',
    cue: '格式工具条末端的紫色星芒', route: '选择文本 → 星芒按钮 → 建议动作或自定提示', use: '改写、缩短、翻译或调整语气',
    visual: '紫色渐变星芒按钮处于一排单色的格式图标末端。颜色和形状把生成能力从已有工具中突出出来。',
    interaction: '选中文本后可从格式工具条打开 AI 菜单。用户可以选择预设操作，也可以自定要求。',
    perception: '视觉差异可能帮助用户找到「额外的智能操作」，同时图标本身并未指明哪些任务被支持。菜单把探索范围变得具体。',
    test: '先给「缩短这段」任务，观察首次点击和展开菜单后能否找到匹配动作。',
    evidence: 'Miro 官方帮助截图', alt: 'Miro Docs 工具条末端的紫色星芒及展开的文本处理菜单',
    links: [['官方功能文档与截图', 'https://help.miro.com/hc/en-us/articles/20164660410898-Docs-in-Miro']]
  },
  {
    id: 'powerpoint', product: 'PowerPoint', feature: 'Copilot 改写', surface: 'selection',
    cue: '带星芒的笔和 Auto-rewrite', route: '选中文字 → 改写笔 → 选择处理方式', use: '改写、压缩或重组幻灯片文字',
    visual: '笔把智能能力锚定到「写作」，星芒把它和常规编辑区分开。菜单中的 Auto-rewrite、Condense 给出具体结果。',
    interaction: '选中幻灯片里的文字后，点击改写笔并挑选预设。图中能看到自动改写、压缩和列表化等选项。',
    perception: '动作词有助于用户预测功能。若措辞里有 Auto，用户还需要知道选中预设后会直接覆盖，还是先出现建议供确认。',
    test: '进入改写菜单后先暂停，请参与者预测下一步会改变哪一部分，以及是否会有确认机会。',
    evidence: 'Microsoft 官方帮助截图', alt: 'PowerPoint 的 Copilot 改写笔和 Auto-rewrite 等菜单项',
    links: [['官方功能文档与截图', 'https://support.microsoft.com/en-us/powerpoint/copilot/elevate-your-presentation-game-with-copilot-s-text-rewrite-feature-in-powerpoint']]
  },
  {
    id: 'google', product: 'Google Docs', feature: 'Gemini · Help me write', surface: 'workspace',
    cue: '页底 Gemini 提示和输入条', route: '页底打开写作辅助 → 输入要求 → 获得编辑建议', use: '用自然语言生成或修改文档内容',
    visual: '官方 Beta 图把 Gemini 写作入口放在页面底部，使用宽输入区和提示文字，保留一个从空白页也能发起的起点。',
    interaction: '悬停页面底部星芒后可进入写作辅助。Google 说明可以先划选文本聚焦修改，图中的输入状态也能承接开放指令。',
    perception: '可键入文字提示了较开放的修改能力。入口和选区距离较远时，用户可能需要额外线索确认指令会应用到哪段。',
    test: '使用同一句改写指令，分别在有选区和无选区时询问参与者预期的作用范围。',
    evidence: 'Google Workspace 官方 Beta 演示 · 2026', alt: 'Google Docs 页面底部带 Gemini 标识的自然语言输入条',
    links: [['官方演示', 'https://workspace.google.com/blog/product-announcements/reimagining-content-creation'], ['功能与发布说明', 'https://workspaceupdates.googleblog.com/2026/04/new-gemini-capabilities-in-google-docs-help-you-go-from-blank-page-to-brilliance.html']]
  },
  {
    id: 'grammarly', product: 'Grammarly', feature: '生成式写作', surface: 'workspace',
    cue: '品牌 G 旁的绿色星芒灯泡', route: '写作浮窗 → 星芒灯泡 → 预设或自定义要求', use: '从宿主页面发起写作辅助',
    visual: 'G 和绿色灯泡并列，灯泡内部再嵌一个白色星芒。品牌归属和生成入口由两个不同符号承担。',
    interaction: '在支持浏览器扩展的文本环境中，点击浮窗的绿色灯泡，打开生成式写作操作，可选建议或输入要求。',
    perception: '认识 G 的用户可能更容易把入口归到扩展。陌生用户能感知浮窗内的主次差别，但仍可能把灯泡猜成普通建议。',
    test: '在关闭提示文案的条件下让参与者区分「查看已有建议」和「生成一段新的文字」。',
    evidence: 'Grammarly 官方扩展帮助截图', alt: '绿色星芒灯泡与 Grammarly G 标志并列',
    links: [['官方扩展使用指南', 'https://support.grammarly.com/hc/en-us/articles/115000091592-Grammarly-s-browser-extension-user-guide']]
  },
  {
    id: 'chatgpt', product: 'ChatGPT Images', feature: 'Comment', surface: 'area',
    cue: '编号标记和贴着对象的输入框', route: '打开图片 → Comment → 点击定位 → 写修改要求', use: '把编辑指令关联到图中的位置',
    visual: '点击图片后，画面上出现编号，输入框靠近指向位置。小型标记承担对象指向，输入框承担表达意图。',
    interaction: '先打开 Comment，再点击图上要说明的位置，写下希望修改的内容。位置标记为指令提供上下文。',
    perception: '用户可能把这种交互理解为「告诉它改这里」。如把标记理解为硬边界，则对生成结果的预期可能过于严格。',
    test: '给出同时涉及局部对象和整体光线的要求，请参与者先指出希望保持不变的区域，再核对结果。',
    evidence: 'OpenAI 官方帮助动图截帧', alt: 'ChatGPT 图片编辑器里编号标记和靠近对象的修改输入框',
    links: [['官方图片编辑说明与动图', 'https://help.openai.com/en/articles/11084440-images-in-chatgpt']]
  },
  {
    id: 'canva', product: 'Canva', feature: 'Magic Edit', surface: 'area',
    cue: '紫色区域蒙层和描述输入区', route: '选图 → Magic Edit → 涂抹或点选 → 描述修改', use: '添加或替换图片的局部内容',
    visual: '图像内的紫色涂抹实时显示所指区域，侧面板上的 Magic Edit 和输入区说明接下来要定义编辑内容。',
    interaction: '打开图片编辑面板后，可以用 Brush 或 Click 圈定区域，再用自然语言描述添加或替换的内容。',
    perception: '选区可见让「指哪儿」更明确。两步式动作适合需要控制范围的任务，也要求用户知道选区与最终生成之间的关系。',
    test: '给出「替换左侧物品」任务，记录用户是在描述前勾选区域，以及对边缘被改动的预期。',
    evidence: 'Canva 官方功能演示', alt: 'Canva Magic Edit 工具面板和图像上的紫色区域蒙层',
    links: [['官方使用说明', 'https://www.canva.com/help/using-magic-edit/'], ['官方可见界面', 'https://www.canva.com/features/screenshot-editor/']]
  },
  {
    id: 'gamma', product: 'Gamma', feature: 'Agent', surface: 'workspace',
    cue: '顶栏星芒加 Agent', route: '顶栏 Agent 或对象级 Edit with Agent', use: '对演示内容或指定图片发起编辑',
    visual: '历史截图里星芒和 Agent 并列，处于顶栏工具中。标签表达助手角色，入口层级比画布对象更高。',
    interaction: '图中是历史顶栏入口。Gamma 现行文档另外说明，选择图片后可点其工具条里的 Edit with Agent，进入对象级编辑。',
    perception: '顶栏可能形成整份演示文稿级别的预期。图片工具条上的具体动词有机会降低首轮指令的范围歧义。',
    test: '分别给出「改第 3 页图片」和「统一整个文稿风格」，观察用户选择在哪个层级进入。',
    evidence: '公开历史界面 · 2025；对象入口来自官方文档', alt: 'Gamma 旧版画布顶栏中带星芒的 Agent 按钮',
    links: [['2025 界面截图，第 69 页', 'https://www.wearecom.fr/wp-content/uploads/2025/09/We-Are-COM_Fil-rouge-IA_Septembre-2025.pdf#page=69'], ['现行对象编辑说明', 'https://help.gamma.app/en/articles/11100214-how-do-i-edit-my-ai-generated-images']]
  },
  {
    id: 'slack', product: 'Slack', feature: 'Summarize', surface: 'workspace',
    cue: '星芒入口和摘要范围菜单', route: '对话或频道 → Summarize → 选择摘要范围', use: '提炼未读消息与指定时段讨论',
    visual: '早期演示显示星芒入口，菜单内用 Summarize 和 Unreads 等词呈现明确目标和范围。',
    interaction: '早期频道演示支持选择未读或时间范围。当前帮助也记录了线程顶部的 Summarize，以及频道或私聊的更多菜单入口。',
    perception: '对补看讨论的用户，结果词比助手名称更直观。「未读」与时间区间能减少对哪些消息会被处理的猜测。',
    test: '分别给出「补看今天的频道」和「理解这条线程」，请参与者指出他们会从哪里进入并选择什么范围。',
    evidence: 'Slack 官方发布演示 · 2024；现行帮助文档', alt: 'Slack 频道中星芒和已打开的摘要范围菜单',
    links: [['官方早期演示', 'https://slack.com/blog/news/slack-ai-has-arrived'], ['现行功能指南', 'https://slack.com/help/articles/25076892548883-Guide-to-AI-features-in-Slack']]
  },
  {
    id: 'zoom', product: 'Zoom', feature: '会议 AI', surface: 'workspace',
    cue: '灰色或彩色的会议星芒', route: '会议内 AI 控件 → 会议问答', use: '询问漏听内容或会议待办',
    visual: '历史官方图标用灰色和彩色区分两种状态，星芒轮廓保持一致。面板截图也来自较早界面。Zoom 自 2026 年 6 月的发布说明中停用 AI Companion 名称，现行帮助称为会议 AI。',
    interaction: '用会议内 AI 控件访问问答，可询问漏听的内容或会议待办。可用性会受会议设置与账户能力影响。',
    perception: '颜色可以提示状态，但用户仍可能把彩色理解为「可用」或「正在处理」。多人会议中，理解它何时启用尤其重要。',
    test: '展示灰色与彩色状态，先问「现在 AI 正在做什么」，再观察用户会从哪里确认会议级状态。',
    evidence: '历史官方图标；UCOP 公开会议使用指南', alt: 'Zoom 会议 AI Companion 的问答面板',
    links: [['官方会议 AI 帮助', 'https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0057748'], ['Zoom Workplace 版本说明', 'https://support.zoom.com/hc/en/article?id=zm_kb&sysparm_article=KB0061222'], ['会议界面截图，第 4 页', 'https://www.ucop.edu/information-technology-services/_files/zoom-ai-guidance.pdf#page=4'], ['官方未启用图标', 'https://assets.zoom.us/generic-images/common-buttons-and-icons/filled/ai-companion-icon.png'], ['官方已启用图标', 'https://assets.zoom.us/generic-images/common-buttons-and-icons/filled/ai-companion-in-use.png']]
  }
];
