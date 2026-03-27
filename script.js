const app = document.querySelector("#app");
const STORAGE_KEY = "pressure-check-mvp-state";
const ACCESS_STORAGE_KEY = "pressure-check-mvp-access";

function icon(name) {
  const icons = {
    lowEnergy: `
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <rect x="3" y="8" width="16" height="8" rx="2"></rect>
        <path d="M21 10v4"></path>
        <path d="M7 12h3"></path>
      </svg>
    `,
    rest: `
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 15c1.2-2.7 3.5-4 6.5-4H20"></path>
        <path d="M4 19h11.5c2.5 0 4.5-2 4.5-4.5S18 10 15.5 10H4"></path>
      </svg>
    `,
    mind: `
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3a5 5 0 0 0-5 5v3.5a3.5 3.5 0 0 0 2 3.2V18a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2v-3.3a3.5 3.5 0 0 0 2-3.2V8a5 5 0 0 0-5-5Z"></path>
        <path d="M9.5 10.5h5"></path>
      </svg>
    `,
    scale: `
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 4v16"></path>
        <path d="M6 7h12"></path>
        <path d="M8 7 5 12h6L8 7Z"></path>
        <path d="M16 7 13 12h6l-3-5Z"></path>
      </svg>
    `,
    inbox: `
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 5h16v10l-2 4H6l-2-4V5Z"></path>
        <path d="M4 14h5l2 3h2l2-3h5"></path>
      </svg>
    `,
    pulse: `
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M3 12h4l2-4 4 8 2-4h6"></path>
      </svg>
    `,
    target: `
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="7"></circle>
        <circle cx="12" cy="12" r="3"></circle>
      </svg>
    `,
    shield: `
      <svg viewBox="0 0 24 24" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 3 5 6v5c0 4.5 3 7.8 7 10 4-2.2 7-5.5 7-10V6l-7-3Z"></path>
      </svg>
    `
  };

  return icons[name] || "";
}

const testConfig = {
  access: {
    enabled: true,
    currentCode: "PX-W13-2026",
    helperText: "如果你是通过下单获得测评链接，请输入你收到的本周访问口令。"
  },
  feedback: {
    formUrl: "",
    contactLabel: "微信 / 邮箱",
    contactValue: "请替换成你的真实联系方式"
  },
  options: [
    { label: "非常不符合", value: 1 },
    { label: "比较不符合", value: 2 },
    { label: "一般", value: 3 },
    { label: "比较符合", value: 4 },
    { label: "非常符合", value: 5 }
  ],
  questions: [
    {
      id: 1,
      dimension: "externalPressure",
      text: "最近两周，我常觉得手头的事情一件接一件，很难喘口气。",
      reverse: false
    },
    {
      id: 2,
      dimension: "externalPressure",
      text: "最近两周，我经常因为时间不够而感到着急。",
      reverse: false
    },
    {
      id: 3,
      dimension: "externalPressure",
      text: "最近两周，我觉得自己需要同时顾及太多事情。",
      reverse: false
    },
    {
      id: 4,
      dimension: "externalPressure",
      text: "最近两周，我常因为任务堆积而感到压迫。",
      reverse: false
    },
    {
      id: 5,
      dimension: "innerTension",
      text: "最近两周，即使暂时没事，我也不太容易真正放松。",
      reverse: false
    },
    {
      id: 6,
      dimension: "innerTension",
      text: "最近两周，我常常处在一种“绷着”的状态里。",
      reverse: false
    },
    {
      id: 7,
      dimension: "innerTension",
      text: "最近两周，我的脑子像一直没有停下来过。",
      reverse: false
    },
    {
      id: 8,
      dimension: "innerTension",
      text: "最近两周，我常常觉得自己是在“硬撑”。",
      reverse: false
    },
    {
      id: 9,
      dimension: "selfDemand",
      text: "最近两周，我对自己的要求常常比别人对我的要求更高。",
      reverse: false
    },
    {
      id: 10,
      dimension: "selfDemand",
      text: "最近两周，只要事情没做好，我就很难轻松下来。",
      reverse: false
    },
    {
      id: 11,
      dimension: "selfDemand",
      text: "最近两周，我很难接受自己状态不好或效率下降。",
      reverse: false
    },
    {
      id: 12,
      dimension: "selfDemand",
      text: "最近两周，即使已经很累了，我也会要求自己继续撑住。",
      reverse: false
    },
    {
      id: 13,
      dimension: "recovery",
      text: "最近两周，当我觉得累的时候，我通常能找到办法让自己缓下来。",
      reverse: false
    },
    {
      id: 14,
      dimension: "recovery",
      text: "最近两周，我休息之后通常能慢慢恢复状态。",
      reverse: false
    },
    {
      id: 15,
      dimension: "recovery",
      text: "最近两周，即使休息了，我还是很难恢复过来。",
      reverse: true
    },
    {
      id: 16,
      dimension: "recovery",
      text: "最近两周，我能感受到自己在疲惫之后仍有恢复空间。",
      reverse: false
    }
  ],
  dimensions: {
    externalPressure: {
      label: "外部压力感",
      low: "最近两周，你主观感受到的外部事务压力整体不算强，生活节奏相对可控。",
      medium: "最近两周，你能感受到一定压力，但大多数时候仍在可承受范围内。",
      high: "最近两周，你可能面对着比较明显的任务、责任或节奏压力，容易有“事情很多、一直在赶”的感觉。"
    },
    innerTension: {
      label: "内在紧绷感",
      low: "你近期整体上还比较容易从紧张状态中退出来，心理节奏相对松弛。",
      medium: "你会在一些时刻感到绷着，但这种状态未必持续占据大部分时间。",
      high: "你近期更容易处在持续用力、难以放松的状态里，即使停下来，内心也未必真正停下来。"
    },
    selfDemand: {
      label: "自我要求强度",
      low: "你近期对自己的要求相对温和，比较能接受状态波动和阶段性的不完美。",
      medium: "你对自己有一定标准，也会认真对待事情，但未必总是把自己逼得太紧。",
      high: "你近期可能对自己要求较高，不太容易轻松放过自己，也更难接受状态下滑或做得不够理想。"
    },
    recovery: {
      label: "恢复能力",
      low: "你近期的恢复感可能不太稳定，说明单纯停下来未必就足够，你的恢复方式可能需要调整。",
      medium: "你具备一定恢复空间，但在压力较高的时候，恢复效果可能不够稳定。",
      high: "你整体具备比较好的恢复能力，通常能在疲惫后逐步把自己拉回更稳定的状态。"
    }
  },
  resultTypes: {
    highPressure: {
      title: "高压紧绷型",
      subtitle:
        "从本次作答看，你最近承受的压力感比较明显，而且这种压力不仅来自事情本身，也来自持续绷着、难以真正放松的状态。",
      summary:
        "你现在的感受，可能不是单纯“忙一点”那么简单。你更像是在一个外部任务很多、内部也一直没松下来的阶段。这样的状态下，人很容易出现一直在赶、一直在撑、休息也不彻底的体验。",
      signs: [
        "总觉得事情一件接一件，很难真正喘口气",
        "即使暂时停下来，脑子里也还有很多待处理的东西",
        "容易觉得自己不能松，松了就会掉下来",
        "明明有休息时间，但恢复感不明显",
        "容易烦、累、心里持续有一点绷着"
      ],
      actions: [
        "把今天真正必须做的事缩减到 3 件以内，先减少脑内“全都要处理”的压迫感。",
        "安排一段没有任务目标的暂停时间，不要把休息也做成需要完成的事情。",
        "留意自己是不是总在无意识地硬撑，如果已经明显疲惫，继续加力不一定更有效。"
      ],
      closing: "这个结果更适合被理解为你近期的状态倾向，而不是固定结论。"
    },
    selfDemandDriven: {
      title: "高要求消耗型",
      subtitle:
        "从本次作答看，你最近的消耗感，不一定只是事情太多，也可能和你对自己的要求比较高有关。",
      summary:
        "有些人累，不完全是因为外界压力太大，而是因为自己很难允许自己慢下来、差一点、或者状态差一点。你可能比较容易处在“还可以再撑一下”“应该再做好一点”的模式里。时间久了，这种用力会变成稳定消耗。",
      signs: [
        "即使已经很累，也不太愿意放过自己",
        "一旦事情做得不够理想，就很难轻松下来",
        "会把很多责任先扛到自己身上",
        "对自己状态不好这件事不太能接受",
        "表面上看还能撑，但内在其实一直在消耗"
      ],
      actions: [
        "把“做到很好”调整成“先做到够用”，不是所有事情都需要你拿出满格状态。",
        "给自己的疲惫一点正当性，累并不代表你不够努力。",
        "观察你最常在哪些时刻开始逼自己，先看见模式，才有机会慢慢松开。"
      ],
      closing: "你不是不够能干，更多可能是你习惯了在很多时候不让自己停。"
    },
    hiddenTension: {
      title: "隐性紧绷型",
      subtitle:
        "从本次作答看，你最近不一定处在明显高压环境里，但内心可能一直没有真正松下来。",
      summary:
        "这种状态常见于：事情不一定已经多到爆炸，但人始终处在一种轻微警觉、停不彻底、放松不完全的节奏里。外表看起来可能还行，但内在其实一直在悄悄耗电。",
      signs: [
        "没有特别严重的压力事件，但还是总觉得绷着",
        "明明空下来了，也不太会真正放松",
        "脑子里经常有隐隐的待办感",
        "身体停下来了，心里还在继续转",
        "会觉得自己说不上哪儿不对，但就是不松快"
      ],
      actions: [
        "留意自己是不是在“没事时也紧张”，这类状态常常很隐蔽，但持续久了会更累。",
        "减少高刺激型“假休息”，比如一直刷信息流、切换太快。",
        "试着做一点低要求、低表现感的活动，例如散步、发呆、慢整理。"
      ],
      closing: "你未必是真的太忙，也可能只是很久没有真正松过。"
    },
    balancedPressure: {
      title: "稳中有压型",
      subtitle:
        "从本次作答看，你最近确实承受着一定压力，但整体上还处在一个相对可承受、可恢复的范围内。",
      summary:
        "这并不代表你完全轻松，而是说明你目前对压力的感受、内在用力程度和恢复能力之间，暂时还保持着某种平衡。你可能偶尔会累、会绷，但不至于一直处在强消耗里。",
      signs: [
        "有压力，但多数时候还能跟上节奏",
        "会累，但并非完全恢复不过来",
        "某些时刻会紧张，但还没有一直绷住",
        "对自己有要求，但不至于每件事都压得太死",
        "有时候会需要缓一下，但仍具备调整空间"
      ],
      actions: [
        "继续保留对自己有效的恢复方式，比如散步、独处、规律睡眠、低刺激休息。",
        "在忙的时候提前安排休息，而不是等完全累了再补。",
        "留意自己是否正在慢慢往“高压紧绷”滑过去，如果连续几周都在变累，说明需要更早调整。"
      ],
      closing: "现在的状态还算有空间，关键是别让自己在不知不觉中越绷越紧。"
    }
  }
};

const state = {
  step: shouldRequireAccess() ? "access" : "intro",
  confirmations: {
    one: false,
    two: false,
    three: false
  },
  currentQuestionIndex: 0,
  answers: {},
  accessCode: "",
  accessGranted: !shouldRequireAccess(),
  feedbackOpen: false,
  feedback: {
    feeling: "",
    text: ""
  }
};

hydrateState();

function render() {
  if (state.step === "access") {
    renderAccessGate();
    return;
  }

  if (state.step === "intro") {
    renderIntro();
    return;
  }

  if (state.step === "confirm") {
    renderConfirm();
    return;
  }

  if (state.step === "question") {
    renderQuestion();
    return;
  }

  if (state.step === "result") {
    renderResult();
  }
}

function renderAccessGate() {
  app.innerHTML = `
    <section class="panel section">
      <div class="section-header">
        <h1 class="section-title">输入访问口令</h1>
      </div>
      <p class="body-copy">
        ${testConfig.access.helperText}
      </p>
      <div class="field-stack">
        <label>
          <span class="field-label">访问口令</span>
          <input class="input-shell" id="accessCodeInput" placeholder="例如：PX-W13-2026" value="${escapeHtml(state.accessCode)}" />
        </label>
      </div>
      <div class="button-row">
        <button class="primary-btn" id="submitAccess">进入测评</button>
      </div>
      <p class="tiny-note">
        当前版本使用“每周一个固定口令”的轻量交付方式。请尽量在收到口令的当周内完成体验。
      </p>
    </section>
  `;

  document.querySelector("#accessCodeInput").addEventListener("input", (event) => {
    state.accessCode = event.target.value.trim();
  });

  document.querySelector("#submitAccess").addEventListener("click", () => {
    const valid = state.accessCode.trim() === testConfig.access.currentCode;
    if (!valid) {
      window.alert("口令不正确，请检查后再试。");
      return;
    }

    state.accessGranted = true;
    state.step = "intro";
    window.localStorage.setItem(ACCESS_STORAGE_KEY, state.accessCode.trim());
    persistState();
    render();
  });
}

function renderIntro() {
  const answeredCount = Object.keys(state.answers).length;
  const hasResult = answeredCount === testConfig.questions.length && state.currentQuestionIndex >= testConfig.questions.length;
  const hasProgress = answeredCount > 0 && !hasResult;

  app.innerHTML = `
    <section class="panel hero">
      <span class="pill">匿名心理体验自测 · 约 5 分钟</span>
      <h1 class="hero-title">你最近是真的事情太多，<br />还是一直在默默硬撑？</h1>
      <p class="hero-subtitle">
        这份测评不会告诉你“你有没有问题”，而是帮你更清楚地看见：你最近为什么总是累、绷、停不下来。
      </p>
      <div class="cta-row">
        <button class="primary-btn" id="startIntro">开始测评</button>
        ${
          hasProgress
            ? `<button class="secondary-btn" id="resumeProgress">继续上次进度</button>`
            : ""
        }
        ${
          hasResult
            ? `<button class="secondary-btn" id="viewResultAgain">查看上次结果</button>`
            : ""
        }
      </div>
      <div class="metric-grid">
        <article class="metric">
          <p class="metric-title">题量</p>
          <p class="metric-value">16</p>
          <p class="metric-text">统一 5 级选项，答题成本低。</p>
        </article>
        <article class="metric">
          <p class="metric-title">时长</p>
          <p class="metric-value">5 分钟</p>
          <p class="metric-text">适合轻量体验和状态复盘。</p>
        </article>
        <article class="metric">
          <p class="metric-title">方式</p>
          <p class="metric-value">匿名</p>
          <p class="metric-text">默认匿名，不强制手机号和实名。</p>
        </article>
        <article class="metric">
          <p class="metric-title">结果</p>
          <p class="metric-value">4 类</p>
          <p class="metric-text">输出趋势解释与具体行动建议。</p>
        </article>
      </div>
    </section>

    <section class="panel section">
      <div class="section-header">
        <h2 class="section-title">适合谁做</h2>
      </div>
      <div class="grid-2">
        <article class="card">
          <div class="card-head">
            <span class="mini-icon">${icon("lowEnergy")}</span>
            <h3>最近总觉得很累</h3>
          </div>
          <p>明明没有发生特别严重的事，但就是一直觉得累、烦、提不起劲。</p>
        </article>
        <article class="card">
          <div class="card-head">
            <span class="mini-icon">${icon("rest")}</span>
            <h3>休息了也没缓过来</h3>
          </div>
          <p>停下来过，但恢复感不明显，休息像只是暂时暂停。</p>
        </article>
        <article class="card">
          <div class="card-head">
            <span class="mini-icon">${icon("mind")}</span>
            <h3>脑子很难停下来</h3>
          </div>
          <p>即使暂时没事，脑子里还是有待办感和隐隐的紧张。</p>
        </article>
        <article class="card">
          <div class="card-head">
            <span class="mini-icon">${icon("scale")}</span>
            <h3>对自己比较严格</h3>
          </div>
          <p>状态不好也不太愿意放过自己，总觉得还可以再撑一下。</p>
        </article>
      </div>
    </section>

    <section class="panel section">
      <div class="section-header">
        <h2 class="section-title">你会看到什么</h2>
      </div>
      <div class="grid-2">
        <article class="card">
          <div class="card-head">
            <span class="mini-icon">${icon("inbox")}</span>
            <h3>外部压力感</h3>
          </div>
          <p>了解你最近感受到的压力更多来自任务节奏、责任还是事情堆积。</p>
        </article>
        <article class="card">
          <div class="card-head">
            <span class="mini-icon">${icon("pulse")}</span>
            <h3>内在紧绷感</h3>
          </div>
          <p>看见你是否长期处在“绷着”“停不下来”的心理状态里。</p>
        </article>
        <article class="card">
          <div class="card-head">
            <span class="mini-icon">${icon("target")}</span>
            <h3>自我要求强度</h3>
          </div>
          <p>理解你是否容易对自己高标准、难以接受状态变差。</p>
        </article>
        <article class="card">
          <div class="card-head">
            <span class="mini-icon">${icon("shield")}</span>
            <h3>恢复能力</h3>
          </div>
          <p>识别你休息后是否真的能恢复，还是只是短暂停一下。</p>
        </article>
      </div>
    </section>

    <section class="panel section">
      <div class="section-header">
        <h2 class="section-title">使用边界</h2>
      </div>
      <div class="statement">
        <h3 class="statement-title"><span class="statement-icon">!</span>请在开始前读一下</h3>
        <p class="statement-text">
          本工具仅供心理状态自我参考与科普体验，不属于医疗服务，不替代精神科、心理科、心理咨询中的专业诊断、评估与治疗建议。
        </p>
        <p class="statement-text">
          如果你正处于明显痛苦、持续失眠、长期绝望或其他危机状态，请优先寻求正规专业支持。
        </p>
      </div>
      <div class="cta-row">
        <button class="primary-btn" id="startIntroBottom">开始测评</button>
      </div>
    </section>

    <section class="panel section">
      <div class="section-header">
        <h2 class="section-title">匿名与本地说明</h2>
      </div>
      <div class="grid-2">
        <article class="card">
          <div class="card-head">
            <span class="mini-icon">${icon("shield")}</span>
            <h3>默认匿名体验</h3>
          </div>
          <p>当前版本不会要求你填写手机号或真实姓名，答题结果仅保存在当前设备浏览器中。</p>
        </article>
        <article class="card">
          <div class="card-head">
            <span class="mini-icon">${icon("rest")}</span>
            <h3>支持继续与删除</h3>
          </div>
          <p>如果中途离开，页面会自动保留本地进度。你也可以在结果页或页面底部清除本地数据。</p>
        </article>
      </div>
      <div class="button-row">
        <button class="secondary-btn" id="clearLocalData">清除本地记录</button>
      </div>
      <p class="tiny-note">
        如果口令无效、打不开页面或中途退出后找不到结果，可以直接联系我补发或协助处理。
      </p>
    </section>
  `;

  document.querySelector("#startIntro").addEventListener("click", () => {
    state.step = "confirm";
    persistState();
    render();
  });
  document.querySelector("#startIntroBottom").addEventListener("click", () => {
    state.step = "confirm";
    persistState();
    render();
  });
  if (hasProgress) {
    document.querySelector("#resumeProgress").addEventListener("click", () => {
      state.step = "question";
      persistState();
      render();
    });
  }
  if (hasResult) {
    document.querySelector("#viewResultAgain").addEventListener("click", () => {
      state.step = "result";
      persistState();
      render();
    });
  }
  document.querySelector("#clearLocalData").addEventListener("click", clearLocalData);
}

function renderConfirm() {
  app.innerHTML = `
    <section class="panel section">
      <div class="section-header">
        <h1 class="section-title">开始前，请先确认以下内容</h1>
      </div>
      <p class="body-copy">
        这一步主要是帮我们把使用边界说清楚，也让你带着更真实的预期开始作答。
      </p>
      <div class="checkbox-list">
        <label class="checkbox-item">
          <input type="checkbox" data-key="one" ${state.confirmations.one ? "checked" : ""} />
          <span>我已知晓本测评仅供自我参考，不替代专业诊断与治疗建议。</span>
        </label>
        <label class="checkbox-item">
          <input type="checkbox" data-key="two" ${state.confirmations.two ? "checked" : ""} />
          <span>我将根据最近两周的真实状态作答，不追求更好看的答案。</span>
        </label>
        <label class="checkbox-item">
          <input type="checkbox" data-key="three" ${state.confirmations.three ? "checked" : ""} />
          <span>我已知晓本测评默认为匿名体验，且建议 14 周岁及以上用户使用。</span>
        </label>
      </div>
      <div class="button-row">
        <button class="secondary-btn" id="backIntro">返回说明页</button>
        <button class="primary-btn" id="confirmStart" ${canStart() ? "" : "disabled"}>确认并开始</button>
      </div>
    </section>
  `;

  document.querySelectorAll("input[type='checkbox']").forEach((input) => {
    input.addEventListener("change", (event) => {
      state.confirmations[event.target.dataset.key] = event.target.checked;
      render();
    });
  });

  document.querySelector("#backIntro").addEventListener("click", () => {
    state.step = "intro";
    persistState();
    render();
  });

  document.querySelector("#confirmStart").addEventListener("click", () => {
    if (!canStart()) {
      return;
    }
    state.step = "question";
    state.currentQuestionIndex = 0;
    persistState();
    render();
  });
}

function renderQuestion() {
  const question = testConfig.questions[state.currentQuestionIndex];
  const progress = ((state.currentQuestionIndex + 1) / testConfig.questions.length) * 100;
  const selected = state.answers[question.id];

  app.innerHTML = `
    <section class="panel question-card">
      <div class="progress-shell">
        <div class="progress-meta">
          <span>第 ${state.currentQuestionIndex + 1} 题 / 共 ${testConfig.questions.length} 题</span>
          <span>预计还需 ${Math.max(1, Math.ceil((testConfig.questions.length - state.currentQuestionIndex - 1) / 3))} 分钟</span>
        </div>
        <div class="progress-track">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
      </div>

      <p class="pill">请根据最近两周的真实状态选择最贴近的一项</p>
      <h1 class="question-title">${question.text}</h1>

      <div class="option-list">
        ${testConfig.options
          .map(
            (option) => `
              <button class="option-btn ${selected === option.value ? "is-selected" : ""}" data-value="${option.value}">
                ${option.label}
              </button>
            `
          )
          .join("")}
      </div>

      <div class="nav-row">
        <button class="secondary-btn" id="prevQuestion" ${state.currentQuestionIndex === 0 ? "disabled" : ""}>上一题</button>
        <button class="primary-btn" id="nextQuestion">${state.currentQuestionIndex === testConfig.questions.length - 1 ? "查看结果" : "下一题"}</button>
      </div>

      <p class="tiny-note">本测评仅供自我参考，请按真实体验作答。</p>
    </section>
  `;

  document.querySelectorAll(".option-btn").forEach((button) => {
    button.addEventListener("click", (event) => {
      state.answers[question.id] = Number(event.currentTarget.dataset.value);
      persistState();
      render();
    });
  });

  document.querySelector("#prevQuestion").addEventListener("click", () => {
    if (state.currentQuestionIndex > 0) {
      state.currentQuestionIndex -= 1;
      persistState();
      render();
    }
  });

  document.querySelector("#nextQuestion").addEventListener("click", () => {
    if (state.answers[question.id] == null) {
      window.alert("先选一个最贴近你的答案，再继续。");
      return;
    }

    if (state.currentQuestionIndex === testConfig.questions.length - 1) {
      state.step = "result";
      state.currentQuestionIndex = testConfig.questions.length;
      persistState();
      render();
      return;
    }

    state.currentQuestionIndex += 1;
    persistState();
    render();
  });
}

function renderResult() {
  const scores = calculateScores();
  const resultKey = decideResult(scores);
  const result = testConfig.resultTypes[resultKey];

  app.innerHTML = `
    <section class="panel result-hero">
      <span class="result-badge">你的测评结果</span>
      <h1 class="result-title">${result.title}</h1>
      <p class="result-subtitle">${result.subtitle}</p>
    </section>

    <section class="panel section">
      <div class="section-header">
        <h2 class="section-title">一句话看结果</h2>
      </div>
      <p class="result-copy">${result.summary}</p>
    </section>

    <section class="panel section">
      <div class="section-header">
        <h2 class="section-title">四个方面的状态</h2>
      </div>
      <div class="result-grid">
        ${renderDimensionCards(scores)}
      </div>
    </section>

    <section class="panel section">
      <div class="section-header">
        <h2 class="section-title">你最近可能会有的表现</h2>
      </div>
      <ul class="list">
        ${result.signs.map((item) => `<li>${item}</li>`).join("")}
      </ul>
    </section>

    <section class="panel section">
      <div class="section-header">
        <h2 class="section-title">你可以先从这几件小事开始</h2>
      </div>
      <ul class="list">
        ${result.actions.map((item) => `<li>${item}</li>`).join("")}
      </ul>
      <p class="body-copy">${result.closing}</p>
    </section>

    <section class="panel section">
      <div class="feedback-panel">
        <div>
          <h2 class="section-title">特别提示</h2>
          <p class="body-copy">
            本结果仅用于自我了解与科普参考，不构成任何医学、诊断或治疗建议。结果更适合被理解为你本次作答下的状态倾向，而不是固定结论。
          </p>
          <p class="body-copy">
            如果你正处于持续明显痛苦、长期失眠、强烈绝望或其他危机状态，请及时寻求正规专业支持。
          </p>
        </div>
        <div class="button-row">
          <button class="secondary-btn" id="restart">重新测一次</button>
          <button class="secondary-btn" id="deleteData">删除本地记录</button>
          <button class="primary-btn" id="contactBtn">${state.feedbackOpen ? "收起反馈面板" : "反馈结果感受"}</button>
        </div>
      </div>
    </section>
    ${
      state.feedbackOpen
        ? `
      <section class="panel section">
        <div class="section-header">
          <h2 class="section-title">结果反馈</h2>
        </div>
        <div class="feedback-form">
          <label>
            <span class="field-label">你对这次结果的第一感受</span>
            <select class="select-shell" id="feedbackFeeling">
              <option value="">请选择</option>
              <option value="很像我" ${state.feedback.feeling === "很像我" ? "selected" : ""}>很像我</option>
              <option value="部分像我" ${state.feedback.feeling === "部分像我" ? "selected" : ""}>部分像我</option>
              <option value="不太像我" ${state.feedback.feeling === "不太像我" ? "selected" : ""}>不太像我</option>
            </select>
          </label>
          <label>
            <span class="field-label">你愿意补充一点感受吗</span>
            <textarea class="textarea-shell" id="feedbackText" placeholder="例如：哪一段最像你、哪一段太空、你还想看到什么建议">${escapeHtml(state.feedback.text)}</textarea>
          </label>
          <div class="feedback-actions">
            <button class="primary-btn" id="copyFeedback">复制反馈内容</button>
            ${
              testConfig.feedback.formUrl
                ? `<a class="button-like secondary-btn" href="${testConfig.feedback.formUrl}" target="_blank" rel="noreferrer">打开反馈表单</a>`
                : ""
            }
          </div>
          <p class="tiny-note">
            你可以把复制出来的内容发到 ${testConfig.feedback.contactLabel}：${testConfig.feedback.contactValue}
          </p>
        </div>
      </section>
    `
        : ""
    }
  `;

  document.querySelector("#restart").addEventListener("click", resetTest);
  document.querySelector("#deleteData").addEventListener("click", clearLocalData);
  document.querySelector("#contactBtn").addEventListener("click", () => {
    state.feedbackOpen = !state.feedbackOpen;
    persistState();
    render();
  });

  if (state.feedbackOpen) {
    document.querySelector("#feedbackFeeling").addEventListener("change", (event) => {
      state.feedback.feeling = event.target.value;
      persistState();
    });

    document.querySelector("#feedbackText").addEventListener("input", (event) => {
      state.feedback.text = event.target.value;
      persistState();
    });

    document.querySelector("#copyFeedback").addEventListener("click", async () => {
      const content = buildFeedbackContent();
      try {
        await navigator.clipboard.writeText(content);
        window.alert("反馈内容已复制，你可以直接发给我。");
      } catch (error) {
        window.alert("复制失败了，你可以手动复制文本框里的内容。");
      }
    });
  }
}

function renderDimensionCards(scores) {
  return Object.entries(scores)
    .map(([key, value]) => {
      const dimension = testConfig.dimensions[key];
      const level = getLevel(key, value);
      const barWidth = `${Math.round((value / 5) * 100)}%`;

      return `
        <article class="dimension-card">
          <div class="dimension-head">
            <span class="dimension-name">${dimension.label}</span>
            <span class="dimension-level">${level.label}</span>
          </div>
          <div class="dimension-bar">
            <div class="dimension-bar-fill" style="width: ${barWidth}"></div>
          </div>
          <p class="dimension-caption">${level.copy}</p>
        </article>
      `;
    })
    .join("");
}

function calculateScores() {
  const grouped = {
    externalPressure: [],
    innerTension: [],
    selfDemand: [],
    recovery: []
  };

  testConfig.questions.forEach((question) => {
    const raw = state.answers[question.id];
    const value = question.reverse ? 6 - raw : raw;
    grouped[question.dimension].push(value);
  });

  return Object.fromEntries(
    Object.entries(grouped).map(([key, values]) => [
      key,
      values.reduce((sum, item) => sum + item, 0) / values.length
    ])
  );
}

function decideResult(scores) {
  const externalHigh = scores.externalPressure >= 3.7;
  const externalLow = scores.externalPressure < 2.5;
  const tensionHigh = scores.innerTension >= 3.7;
  const demandHigh = scores.selfDemand >= 3.7;
  const recoveryHigh = scores.recovery >= 3.7;

  if (externalHigh && tensionHigh && !recoveryHigh) {
    return "highPressure";
  }

  if (demandHigh && scores.innerTension >= 3.1 && scores.recovery < 3.7) {
    return "selfDemandDriven";
  }

  if (!externalHigh && externalLow && tensionHigh) {
    return "hiddenTension";
  }

  return "balancedPressure";
}

function getLevel(dimensionKey, score) {
  const dimension = testConfig.dimensions[dimensionKey];

  if (score <= 2.4) {
    return { label: "较低", copy: dimension.low };
  }

  if (score <= 3.6) {
    return { label: "中等", copy: dimension.medium };
  }

  return { label: "较高", copy: dimension.high };
}

function canStart() {
  return Object.values(state.confirmations).every(Boolean);
}

function resetTest() {
  state.step = state.accessGranted ? "intro" : "access";
  state.currentQuestionIndex = 0;
  state.answers = {};
  state.confirmations = { one: false, two: false, three: false };
  state.feedbackOpen = false;
  state.feedback = { feeling: "", text: "" };
  persistState();
  render();
}

function persistState() {
  const snapshot = {
    step: state.step,
    confirmations: state.confirmations,
    currentQuestionIndex: state.currentQuestionIndex,
    answers: state.answers,
    accessCode: state.accessCode,
    accessGranted: state.accessGranted,
    feedbackOpen: state.feedbackOpen,
    feedback: state.feedback
  };
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(snapshot));
}

function hydrateState() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const parsed = JSON.parse(raw);
    state.step = parsed.step || "intro";
    state.confirmations = parsed.confirmations || state.confirmations;
    state.currentQuestionIndex = Number(parsed.currentQuestionIndex || 0);
    state.answers = parsed.answers || {};
    state.accessCode = parsed.accessCode || "";
    state.accessGranted = Boolean(parsed.accessGranted) || hasStoredAccess();
    state.feedbackOpen = Boolean(parsed.feedbackOpen);
    state.feedback = parsed.feedback || state.feedback;

    if (shouldRequireAccess() && !state.accessGranted) {
      state.step = "access";
    }
  } catch (error) {
    window.localStorage.removeItem(STORAGE_KEY);
  }
}

function clearLocalData() {
  const shouldClear = window.confirm("确定要清除当前设备上的答题进度和结果吗？清除后将无法恢复。");
  if (!shouldClear) return;
  window.localStorage.removeItem(STORAGE_KEY);
  state.step = hasStoredAccess() ? "intro" : shouldRequireAccess() ? "access" : "intro";
  state.currentQuestionIndex = 0;
  state.answers = {};
  state.confirmations = { one: false, two: false, three: false };
  state.feedbackOpen = false;
  state.feedback = { feeling: "", text: "" };
  render();
}

function shouldRequireAccess() {
  return testConfig.access.enabled;
}

function hasStoredAccess() {
  const stored = window.localStorage.getItem(ACCESS_STORAGE_KEY);
  return Boolean(stored && stored === testConfig.access.currentCode);
}

function buildFeedbackContent() {
  const scores = calculateScores();
  const resultKey = decideResult(scores);
  const result = testConfig.resultTypes[resultKey];
  return [
    "【测评反馈】",
    `结果类型：${result.title}`,
    `第一感受：${state.feedback.feeling || "未填写"}`,
    `补充反馈：${state.feedback.text || "未填写"}`
  ].join("\n");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

render();
