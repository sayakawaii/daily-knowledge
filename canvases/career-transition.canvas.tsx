import {
  BarChart,
  Callout,
  Card,
  CardBody,
  CardHeader,
  CollapsibleSection,
  Divider,
  H1,
  H2,
  H3,
  Pill,
  Row,
  Stack,
  Stat,
  Table,
  Text,
  useCanvasState,
  useHostTheme,
} from "cursor/canvas";

function Formula({ children }: { children: string }) {
  const theme = useHostTheme();
  return (
    <div
      style={{
        background: theme.fill.tertiary,
        borderRadius: 6,
        padding: "16px 20px",
        fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
        fontSize: 16,
        letterSpacing: "0.02em",
        color: theme.text.primary,
        textAlign: "center",
      }}
    >
      {children}
    </div>
  );
}

function KeyPoint({ n, title, body }: { n: number; title: string; body: string }) {
  const theme = useHostTheme();
  return (
    <Row gap={14} align="start">
      <div
        style={{
          color: theme.accent.primary,
          fontSize: 18,
          fontWeight: 590,
          lineHeight: "22px",
          minWidth: 16,
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {n}
      </div>
      <Stack gap={2} style={{ minWidth: 0 }}>
        <Text weight="semibold">{title}</Text>
        <Text tone="secondary">{body}</Text>
      </Stack>
    </Row>
  );
}

function Quiz({ n, question, answer }: { n: number; question: string; answer: string }) {
  return (
    <Stack gap={2}>
      <Text weight="semibold">
        {n}. {question}
      </Text>
      <CollapsibleSection title="查看答案">
        <Text tone="secondary">{answer}</Text>
      </CollapsibleSection>
    </Stack>
  );
}

function arrowHead(x1: number, y1: number, x2: number, y2: number, size = 7) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p1 = [x2 - size * Math.cos(a - 0.45), y2 - size * Math.sin(a - 0.45)];
  const p2 = [x2 - size * Math.cos(a + 0.45), y2 - size * Math.sin(a + 0.45)];
  return `${x2},${y2} ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`;
}

function ExitPaths() {
  const theme = useHostTheme();
  const rows: [string, string, string, string, string, string, boolean][] = [
    ["你主动辞职", "公司有过错逼你走的除外（第 38 条可拿 N）", "第 37 条", "没有补偿", "✗ 不能领", "", false],
    ["公司提出、双方协商一致", "裁员时最常见的方式", "第 36 条", "至少 N，可以谈到 N+X", "✓ 可以领", "协议须写明公司提出", true],
    ["公司单方辞退", "不胜任、医疗期满、客观情况重大变化", "第 40 条", "N + 1 个月代通知金", "✓ 可以领", "", false],
    ["经济性裁员 / 公司解散", "裁员须提前 30 天说明并报告", "第 41、44 条", "N", "✓ 可以领", "", false],
    ["违法解除", "理由或程序不合法", "第 48、87 条", "2N，或要求恢复工作", "✓ 可以领", "", false],
  ];
  const cols = [14, 274, 364, 534];
  return (
    <svg viewBox="0 0 640 296" style={{ width: "100%", maxWidth: 680, display: "block" }}>
      {["怎么结束", "法条", "你能拿到", "失业金"].map((h, i) => (
        <text key={h} x={cols[i] + 8} y={18} fontSize={11} fontWeight={600} fill={theme.text.tertiary}>{h}</text>
      ))}
      {rows.map(([main, sub, law, pay, ui, uiSub, hi], i) => {
        const y = 28 + i * 53;
        return (
          <g key={main}>
            <rect x={10} y={y} width={620} height={46} rx={8} fill={hi ? theme.fill.secondary : theme.fill.tertiary} stroke={hi ? theme.accent.primary : theme.stroke.tertiary} />
            <text x={cols[0] + 8} y={y + 20} fontSize={12} fontWeight={600} fill={theme.text.primary}>{main}</text>
            <text x={cols[0] + 8} y={y + 36} fontSize={10} fill={theme.text.secondary}>{sub}</text>
            <text x={cols[1] + 8} y={y + 27} fontSize={11} fill={theme.text.secondary}>{law}</text>
            <text x={cols[2] + 8} y={y + 27} fontSize={12} fontWeight={600} fill={hi ? theme.accent.primary : theme.text.primary}>{pay}</text>
            <text x={cols[3] + 8} y={uiSub ? y + 20 : y + 27} fontSize={12} fill={ui.startsWith("✗") ? theme.text.tertiary : theme.text.primary}>{ui}</text>
            {uiSub ? <text x={cols[3] + 8} y={y + 36} fontSize={10} fill={theme.accent.primary}>{uiSub}</text> : null}
          </g>
        );
      })}
    </svg>
  );
}

function NFormula() {
  const theme = useHostTheme();
  const box = (x: number, y: number, w: number, h: number, lines: string[], hi?: boolean) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={hi ? theme.fill.secondary : theme.fill.tertiary} stroke={hi ? theme.accent.primary : theme.stroke.secondary} />
      {lines.map((t, i) => (
        <text key={i} x={x + 10} y={y + 18 + i * 15} fontSize={i === 0 ? 12 : 10.5} fontWeight={i === 0 ? 600 : 400} fill={i === 0 ? (hi ? theme.accent.primary : theme.text.primary) : theme.text.secondary}>{t}</text>
      ))}
    </g>
  );
  const arrow = (x1: number, y1: number, x2: number, y2: number, label?: string, lx?: number, ly?: number) => (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={theme.text.tertiary} strokeWidth={1.3} />
      <polygon points={arrowHead(x1, y1, x2, y2, 6)} fill={theme.text.tertiary} />
      {label ? <text x={lx} y={ly} fontSize={10} fill={theme.text.tertiary}>{label}</text> : null}
    </g>
  );
  return (
    <svg viewBox="0 0 640 236" style={{ width: "100%", maxWidth: 680, display: "block" }}>
      {box(10, 14, 210, 82, ["① 算月工资", "解除前 12 个月应得工资的平均数", "包括奖金、津贴、补贴", "（年终奖要摊进去）"])}
      <polygon points="300,24 368,55 300,86 232,55" fill={theme.fill.tertiary} stroke={theme.text.secondary} />
      <text x={300} y={52} textAnchor="middle" fontSize={11} fontWeight={600} fill={theme.text.primary}>② 高于</text>
      <text x={300} y={67} textAnchor="middle" fontSize={10.5} fill={theme.text.secondary}>37,731 元？</text>
      {arrow(220, 55, 230, 55)}
      {box(404, 8, 226, 44, ["是：按 37,731 元算", "年限最多算 12 年"])}
      {box(404, 62, 226, 44, ["否：按实际月工资算", "年限不封顶，干 20 年就算 20 个月"])}
      {arrow(340, 42, 402, 30, "是", 364, 28)}
      {arrow(340, 68, 402, 84, "否", 364, 90)}
      {box(10, 140, 380, 82, ["③ 算年限（在本单位的工作年限）", "每满 1 年 = 1 个月", "剩下的零头满 6 个月 = 1 个月，不满 6 个月 = 半个月", "例：9 年 7 个月 = 10 个月；9 年 3 个月 = 9.5 个月"])}
      {box(410, 140, 220, 82, ["N = 月工资 × 年限", "N+1：再加 1 个月工资", "2N：N 的两倍（替代 N，不是再加）"], true)}
      {arrow(517, 106, 517, 138)}
      {arrow(390, 181, 408, 181)}
      <text x={10} y={124} fontSize={10} fill={theme.text.tertiary}>37,731 元 = 上海 2025 年度全口径社平月工资 12,577 元 × 3，是按官方数字推算的封顶线</text>
    </svg>
  );
}

function Lesson1() {
  const theme = useHostTheme();

  return (
    <Stack gap={28}>
      <Stack gap={10}>
        <Row gap={6} align="center" wrap>
          <Pill size="sm">2026-11-10</Pill>
          <Pill size="sm">职业 · 劳动法 · 决策</Pill>
          <Pill size="sm">深入模式</Pill>
        </Row>
        <H1>离开公司之前要算清的账：N、N+1、2N，个税、失业金和竞业限制</H1>
        <Text tone="secondary">
          这一课只讲会直接影响你签字前决定的东西：你能拿多少、这个数怎么算、哪些话写进协议会让你少拿钱、什么情况下值得争。
          所有数字都是上海 2026 年的现行标准，已逐条核对官方来源。这不是法律意见，个案（特别是金额大、有争议时）请找劳动法律师。
        </Text>
      </Stack>

      <Row gap={24} wrap>
        <Stat value="37,731 元" label="补偿月工资封顶（按官方数字推算）" tone="info" />
        <Stat value="约 45.3 万" label="补偿金免个税额度（上海）" />
        <Stat value="2,340 元/月" label="失业金，最长 24 个月" />
        <Stat value="1 年" label="劳动仲裁时效" />
      </Row>

      <Divider />

      <Stack gap={12}>
        <H2>零、先补基础：几个必须分清的词</H2>
        <Table
          headers={["词", "意思", "为什么重要"]}
          rows={[
            ["劳动合同法", "2008 年施行的法律，规定劳动合同怎么订、怎么解除、解除时给多少钱", "下面所有「第 X 条」都指这部法"],
            ["解除 vs 终止", "解除是合同没到期就提前结束；终止是到期、公司解散、退休等原因自然结束", "两者给不给钱、税怎么交，规则不一样"],
            ["经济补偿（N）", "公司合法结束劳动关系时给你的钱，按工作年限算，每年 1 个月工资", "这是法律的最低线"],
            ["代通知金（+1）", "公司以第 40 条辞退你，但没有提前 30 天书面通知，就要多付 1 个月工资", "N+1 里的「1」就是它，按上一个月工资算"],
            ["赔偿金（2N）", "公司违法解除时付的钱，是 N 的两倍。它替代 N，不是在 N 上再加", "只有公司做错了才有"],
            ["应得工资", "税前、扣社保之前的工资，包括奖金、津贴、补贴", "N 的基数用的是它，不是到手工资，也不是基本工资"],
            ["社平工资", "全市职工的平均工资，每年公布一次。上海 2025 年度是 12,577 元/月", "补偿封顶、个税免税、社保基数都以它为基准"],
            ["劳动仲裁", "劳动纠纷必须先去劳动人事争议仲裁委员会，不服再去法院。申请不收费", "时效是 1 年，从你知道权利被侵害之日算起"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
        <Text>
          还有一个谈判里最有用的概念：**最佳替代方案**。它指的是"如果谈不拢，我能得到的最好结果是什么"。你在谈判桌上的底气，完全取决于这个替代方案有多好。
          对离职谈判来说，你的替代方案就是"公司如果不跟你谈、直接走法定程序，法律保证你拿到的数"。后面每一节都在帮你把这个数算清楚。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>一、劳动关系有五种结束方式，钱差别很大</H2>
        <Stack gap={6}>
          <ExitPaths />
          <Text tone="tertiary" size="small">依据《劳动合同法》第 36–48、87 条，以及人社部关于「非因本人意愿中断就业」的规定 · 合同到期公司不续签，一般也要付 N</Text>
        </Stack>
        <Text>几个容易误会的地方：</Text>
        <Stack gap={14}>
          <KeyPoint n={1} title="「N+1」不是法定的裁员标准" body="法律只在第 40 条的情形下规定了「+1」（代通知金），而且公司如果提前 30 天书面通知，连这个 1 也不用付。经济性裁员和公司解散，法定标准都是 N。你听到的 N+1、N+2、N+3，大多是公司为了让人尽快签字、避免走复杂的法定程序而主动加的。" />
          <KeyPoint n={2} title="2N 只在公司做错时才有" body="比如裁员没有提前 30 天向工会或全体职工说明、没有向劳动部门报告，或者辞退理由不成立。公司请了律师、按程序走，你就拿不到 2N。" />
          <KeyPoint n={3} title="有些人不能被单方辞退或裁员" body="第 42 条规定，女职工在孕期、产期、哺乳期，在医疗期内，或者在本单位连续工作满 15 年且距法定退休年龄不足 5 年的，公司不能以第 40、41 条辞退。这些人在谈判里底气更足。注意法定退休年龄从 2025 年起在逐步推迟，「不足 5 年」要按新的退休年龄算。" />
        </Stack>
      </Stack>

      <Stack gap={12}>
        <H2>二、N 到底怎么算</H2>
        <Stack gap={6}>
          <NFormula />
          <Text tone="tertiary" size="small">示意图 · 依据《劳动合同法》第 47 条、实施条例第 27 条、上海市人社局 2026-08-18 公告 · 封顶线官方没有就经济补偿单独公布，个案以仲裁委或法院口径为准</Text>
        </Stack>
        <Text>
          用两个虚构的例子看看数字。**例一**：工作 10 年，前 12 个月月均应得工资 3 万元，没超过封顶线，N = 3 万 × 10 = 30 万。
        </Text>
        <Stack gap={6}>
          <Text weight="semibold" size="small">例一：工作 10 年、月均 3 万，不同方案能拿多少</Text>
          <BarChart
            categories={["N", "N+1", "N+2", "N+3", "2N（违法解除）"]}
            series={[{ name: "补偿总额", data: [30, 33, 36, 39, 60], tone: "info" }]}
            valueSuffix=" 万"
            height={220}
            showValues
            referenceLines={[{ value: 45.3, label: "免个税额度约 45.3 万", tone: "info" }]}
          />
          <Text tone="tertiary" size="small">本地计算 · N+X 里的「X」按 3 万/月计 · 前四种都低于免税额度，一分税不交；2N 的 60 万超出部分约交 1.25 万个税</Text>
        </Stack>
        <Text>
          **例二**：工作 15 年，月均 5 万元，超过了封顶线。法定 N 按 37,731 元 × 12 年 = **45.3 万**算，而不是 5 万 × 15 = 75 万。差了约 30 万。
          所以对高收入、长工龄的人来说，公司给的方案是"按封顶算"还是"按实际工资算"，比 N+几更重要。
        </Text>
        <Callout tone="warning" title="三个最常见的少算陷阱">
          **基数只算基本工资**：法律规定基数是应得工资，包括奖金、津贴、补贴。比如基本工资 2.5 万、年终奖 6 万，月均应该是 3 万；10 年工龄，按基本工资算会少 5 万。
          **2008 年以前的工龄**：《劳动合同法》2008 年施行，之前的工龄按当时的规定分段计算，通常不受 3 倍封顶限制，对高收入者更有利。如果你 2008 年以前就入职，最好找律师核对。
          **工龄被"切断"**：如果你曾被公司安排到关联公司重新签合同，只要是非因本人原因、原单位当时没付过补偿，前后的工龄应当合并计算（实施条例第 10 条）。单纯的公司改名、股东变化，不影响工龄。
        </Callout>
      </Stack>

      <Stack gap={12}>
        <H2>三、诺基亚这类撤出，通常会怎么走，你的底牌是什么</H2>
        <Text>
          根据 2026 年 8 月的公开报道，诺基亚在关闭杭州研发中心、分批收缩其他城市的站点，已离职员工说拿到了 N+2 或 N+3。公司在这种情况下可选的路有三条：
          走第 41 条经济性裁员（法定 N，但程序繁琐，要提前 30 天说明并报告）、等站点解散按第 44 条终止（法定 N），或者和员工逐个协商（N+X，签字就结束，不用走程序）。
          报道里的 N+2、N+3 已经**高于法定最低线**，多出来的部分是公司为了"快、稳、不打官司"付的价钱。
        </Text>
        <Text>要不要接受，可以用期望值算一下。还是例一，公司给 N+3 = 39 万。如果拒绝、去仲裁争 2N：</Text>
        <Formula>拒绝的期望 = 胜诉概率 × 60 万 + (1 − 胜诉概率) × 30 万</Formula>
        <Text>
          令它等于 39 万，解出胜诉概率 = 30%。也就是说，只有你有证据认为公司程序违法、而且胜诉概率**明显高于 30%**，拒绝才划算。还要考虑仲裁加诉讼可能拖几个月到一年以上，
          这期间你要找工作、可能请律师，2N 超过免税额度的部分还要交税。对大多数人，如果公司程序合规，N+2 或 N+3 已经是很好的结果；真正值得花力气争的是**基数算对**和**协议写对**。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>四、补偿金要交多少税</H2>
        <Text>
          依据财税〔2018〕164 号文：解除劳动关系取得的一次性补偿，在**当地上年职工平均工资 3 倍**以内的部分免个税；超过的部分单独计税，不并入当年工资，不用年度汇算。
          按上海 2025 年度社平年工资约 15.09 万计算，免税额度约 **45.3 万元**（以税务系统的提示为准）。
        </Text>
        <Table
          headers={["情况", "怎么交税"]}
          rows={[
            ["补偿 ≤ 约 45.3 万", "全部免税"],
            ["补偿 60 万", "超出的约 14.7 万单独计税，约交 1.25 万"],
            ["补偿 90 万", "超出的约 44.7 万单独计税，约交 8.1 万"],
            ["未休年假折算工资、拖欠的工资和奖金", "属于工资，正常交税，不能享受免税额度，应该和补偿金分开列"],
            ["合同到期终止拿到的补偿", "税务口径一般认为不属于「解除」，不能享受这个优惠，按工资交税"],
          ]}
          columnAlign={["left", "left"]}
        />
        <Text>
          有一个有意思的巧合：法定 N 的最大值（37,731 元 × 12 年 = 452,772 元）正好等于免税额度。也就是说，只要按法定封顶标准算，N 本身永远不用交税，只有谈出来的额外部分才可能交税。
          如果公司按 20% 的固定税率代扣补偿金，那是扣错了，可以要求更正。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>五、失业金和医保：一句话写错就领不到</H2>
        <Text>领取失业金要同时满足三个条件：失业前累计缴失业保险满 1 年；**非因本人意愿**中断就业；办了失业登记并有求职要求。上海 2026 年的标准是：</Text>
        <Table
          headers={["项目", "标准"]}
          rows={[
            ["第 1–12 个月", "2,340 元/月"],
            ["第 13–24 个月", "1,872 元/月"],
            ["能领几个月", "缴费满 1 年领 2 个月，每多 1 年多 2 个月，最长 24 个月（缴满 12 年就到顶）"],
            ["领满 24 个月合计", "约 5.05 万元"],
            ["领取期间的医保", "由失业保险基金代缴职工医保，你不用交钱，待遇和在职时一样"],
          ]}
          columnAlign={["left", "left"]}
        />
        <Callout tone="danger" title="最关键的一句话：协议里写的离职原因">
          人社部的规定是："用人单位**提出**解除劳动合同并与劳动者协商一致"才算非因本人意愿。如果协议写成"员工个人原因离职""自愿离职"，或者看起来是你提出的，
          就**领不到失业金**，医保代缴也没有了。《上海法治报》2025 年就登过一个案例：员工因为补偿高，签了"自愿离职"协议，结果不能领失业金。签字前一定要看这一句。
        </Callout>
        <Text>
          要不要领？如果你很快就入职新工作，领一两个月意义不大。注意领取期限是按缴费年限核定的，核定过的年限会被扣除；按国家《失业保险条例》，没领完的月数可以和下次失业合并计算（最长 24 个月），
          具体以 12333 的答复为准。如果你不是上海户籍，还要注意社保连续缴纳的月数会影响购房资格、居转户和子女入学，换工作的空档最好控制在当月之内，或者先查清自己适用的政策。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>六、竞业限制：先确认你到底有没有</H2>
        <Text>竞业限制是指离职后一段时间内，不能去竞争对手工作或自己做竞争业务。它有严格的条件：</Text>
        <Stack gap={14}>
          <KeyPoint n={1} title="只能约束三类人，最长 2 年" body="高级管理人员、高级技术人员和其他负有保密义务的人员（第 23、24 条）。2025 年 9 月起施行的最高法司法解释（二）第 13 条进一步规定：如果你实际上没有知悉、接触过公司的商业秘密，竞业限制条款对你不生效；范围、地域、期限超出你接触的秘密的，超出部分无效。" />
          <KeyPoint n={2} title="公司必须按月给钱" body="没约定金额的，按你离职前 12 个月平均工资的 30% 按月支付，不低于当地最低工资（司法解释（一）第 36 条）。因公司原因 3 个月没付，你可以要求解除竞业限制（第 38 条）。" />
          <KeyPoint n={3} title="公司可以随时放弃，但要多付 3 个月" body="在竞业限制期内，公司可以解除协议，但你可以要求额外支付 3 个月的竞业限制补偿（第 39 条）。所以最好在离职协议里一次写清：启用还是不启用，启用的话补偿多少、范围是哪些公司。" />
        </Stack>
        <Text>
          对你的转型来说：诺基亚的直接竞争对手是华为、中兴、爱立信这类通信设备商。如果你要去这些公司，竞业限制就是真问题；如果去英伟达的机器人团队、芯片公司或机器人创业公司，
          一般不属于同类业务，但仍要看你签的条款怎么写"竞争对手"。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>七、签字前逐条核对</H2>
        <Table
          headers={["核对项", "应该是什么样", "为什么"]}
          rows={[
            ["解除原因", "「用人单位提出，双方协商一致解除（第 36 条）」", "决定能不能领失业金和医保代缴"],
            ["补偿基数", "前 12 个月应得工资平均数，含奖金津贴；写明是否按封顶", "最容易少算的一项"],
            ["工作年限", "从最早入职日算起；曾被公司安排到关联公司转签的，前后年限合并计算", "关系到 N 的大小"],
            ["N+X 的拆分", "经济补偿和其他款项分开列", "补偿部分才能享受免税额度"],
            ["未休年假", "单列，按日工资的 200% 额外支付（离职时按当年已过天数折算）", "这是法定的另一笔钱"],
            ["年终奖、绩效", "写明当年是否按比例发放", "法律没有统一规定，看公司制度和协议"],
            ["竞业限制", "明确写「不启用」，或者写清补偿金额和范围", "避免离职后被突然启用"],
            ["社保、公积金", "写明缴到哪个月", "影响空档期"],
            ["股票、期权", "写明未归属部分怎么处理", "很多计划对「被裁员」和「主动离职」处理不同"],
            ["付款时间、离职证明", "写明付款日期；公司必须出具离职证明并在 15 天内办理档案和社保转移", "第 50 条的法定义务"],
            ["「双方再无其他争议」条款", "看清它放弃了什么", "签了之后，除非有欺诈、胁迫、重大误解或显失公平，很难推翻"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
      </Stack>

      <Stack gap={12}>
        <H2>八、这会怎样改变你的决策</H2>
        <Table
          headers={["场景", "不知道的时候", "知道之后"]}
          rows={[
            ["HR 递来的协议写着「个人原因离职」", "看补偿数对就签了", "要求改成「用人单位提出、协商一致」，否则丢掉最多约 5 万元失业金和免费医保"],
            ["HR 说补偿按「基本工资」算", "以为公司说了算", "要求按前 12 个月应得工资（含年终奖）算，并自己算出差额"],
            ["觉得 N+3 不够，想去仲裁要 2N", "凭感觉觉得能多拿", "先判断公司程序有没有漏洞；按例一，胜诉概率要明显高于 30% 才划算，还要算上时间成本"],
            ["新工作在华为、中兴、爱立信", "以为竞业限制只是一纸空文", "查清自己有没有签、属不属于知悉秘密的人；在离职协议里让公司写明是否启用"],
            ["补偿超过 45 万", "到手少了也不知道为什么", "核对公司是否把年假工资、奖金和补偿分开，补偿部分是否单独计税、有没有按 20% 错扣"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
        <Callout tone="neutral" title="这些知识不适用的情况">
          劳务派遣、外包员工的雇主是派遣或外包公司，补偿找签合同的那家公司。外籍员工、高管的合同常有特殊约定。上海以外的城市，封顶线、免税额度、失业金标准都不同。
          金额大或公司明显违法时，请咨询劳动法律师，也可以拨打 12348 公共法律服务热线或 12333 人社热线。
        </Callout>
      </Stack>

      <Divider />

      <Stack gap={16}>
        <H2>记住这三句就够了</H2>
        <KeyPoint
          n={1}
          title="法定底线是 N，N+X 是谈出来的"
          body="N = 前 12 个月应得工资的平均数（含奖金）× 工作年限，月工资超过 37,731 元的按 37,731 元算、年限最多 12 年。只有第 40 条且没提前通知才法定 +1，只有公司违法才有 2N。"
        />
        <KeyPoint
          n={2}
          title="协议里最值钱的不是数字，是措辞"
          body="解除原因必须写成用人单位提出、协商一致，否则领不到失业金和医保代缴；补偿和工资要分开列，补偿才能享受约 45.3 万的免税额度；竞业限制要写明是否启用。"
        />
        <KeyPoint
          n={3}
          title="要不要争，用期望值算"
          body="把公司的方案当作确定收入，把仲裁结果按胜诉概率加权，再扣掉时间和费用。公司程序合规时，争 2N 往往不划算；把基数和年限算对，通常比多要一个月更值钱。"
        />
      </Stack>

      <Card>
        <CardHeader trailing={<Text size="small" tone="tertiary">5 题</Text>}>
          自测：想好了再展开答案
        </CardHeader>
        <CardBody>
          <Stack gap={12}>
            <Quiz
              n={1}
              question="工作了 6 年 8 个月，前 12 个月应得工资平均 2.8 万元（含年终奖），公司协商解除，法定 N 是多少？N+2 呢？"
              answer="零头 8 个月满 6 个月，按 1 年算，年限是 7 个月。2.8 万没有超过 37,731 元，不封顶。N = 2.8 万 × 7 = 19.6 万；N+2 = 2.8 万 × 9 = 25.2 万。两者都低于约 45.3 万的免税额度，不用交个税。"
            />
            <Divider />
            <Quiz
              n={2}
              question="经济性裁员时，公司是否必须付 N+1？什么情况下才有法定的「+1」？"
              answer="不必须。经济性裁员（第 41 条）的法定标准是 N。法定的「+1」只出现在第 40 条无过失性辞退（不胜任、医疗期满、客观情况重大变化）且公司没有提前 30 天书面通知时，按上一个月工资支付。"
            />
            <Divider />
            <Quiz
              n={3}
              question="同事拿到了很高的补偿，协议上写的是「因个人原因离职」。他能领失业金吗？为什么？"
              answer="一般不能。领失业金要求非因本人意愿中断就业，人社部规定协商解除必须是用人单位提出的才算。写成个人原因离职，就等于是本人意愿，领不到失业金，领取期间的医保代缴也没有了。"
            />
            <Divider />
            <Quiz
              n={4}
              question="公司给 N+3 = 39 万，如果去仲裁，胜诉拿 2N = 60 万，败诉拿 N = 30 万。胜诉概率多少时拒绝才划算？还有什么没算进去？"
              answer="令 p × 60 + (1 − p) × 30 = 39，得 p = 30%。胜诉概率明显高于 30% 才划算。没算进去的有：仲裁加诉讼可能拖几个月到一年以上的时间成本、律师费、精力，以及 2N 超过免税额度部分的个税（约 1.25 万）。"
            />
            <Divider />
            <Quiz
              n={5}
              question="你签过竞业限制协议，但实际工作从没接触过公司的商业秘密。离职后公司要求你履行，你可以怎么主张？如果公司要求履行却连续 3 个月没付补偿呢？"
              answer="依据 2025 年 9 月施行的最高法劳动争议司法解释（二）第 13 条，没有知悉、接触商业秘密的，可以请求确认竞业限制条款不生效。如果条款有效、公司要求履行，却因公司原因 3 个月没付补偿，依据司法解释（一）第 38 条，你可以请求解除竞业限制约定。"
            />
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H3>想继续深挖的话</H3>
        <Text tone="secondary">
          最值得自己读一遍的是《劳动合同法》第 36–50 条和第 87 条，一共不到三千字。竞业限制看最高法劳动争议司法解释（一）第 36–40 条和（二）第 13–15 条。
          上海的失业金规则见《上海市失业保险金申领发放实施办法》（沪人社规〔2026〕18 号）。拿到协议后，可以带着它去咨询劳动法律师，一次咨询的费用通常远小于协议里一个措辞的价值。
        </Text>
        <Text size="small" style={{ color: theme.text.quaternary }}>
          本课事实于 2026-11-10 通过网络检索核对，来源包括《劳动合同法》及实施条例、最高人民法院劳动争议司法解释（一）（二）、财税〔2018〕164 号、上海市人社局 2026 年社保基数公告与失业保险金标准、
          沪人社规〔2026〕18 号、上海医保失业人员参保通知、《上海法治报》、南华早报与虎嗅关于诺基亚的报道；例题金额为本地计算。本课不构成法律意见。
        </Text>
      </Stack>
    </Stack>
  );
}

function QuantGrid() {
  const theme = useHostTheme();
  const x0 = 70;
  const x1 = 590;
  const px = (v: number) => x0 + ((v + 2.5) / 6) * (x1 - x0);
  const ticks = (s: number) => {
    const out: number[] = [];
    for (let k = -127; k <= 127; k++) {
      const v = s * k;
      if (v >= -2.5 && v <= 3.5) out.push(v);
    }
    return out;
  };
  const rows = [
    { y: 62, s: 3.5 / 127, title: "A：校准时看到的最大绝对值是 3.5", note: "步长 0.0276，最大误差 0.014，这段用上了 219 个格子", hi: true },
    { y: 152, s: 30 / 127, title: "B：校准数据里混进一个 30 的离群值", note: "步长 0.236，最大误差 0.118（粗了 8.6 倍），这段只剩 27 个格子", hi: false },
  ];
  return (
    <svg viewBox="0 0 640 214" style={{ width: "100%", maxWidth: 680, display: "block" }}>
      {rows.map((r) => (
        <g key={r.title}>
          <text x={x0} y={r.y - 30} fontSize={12} fontWeight={600} fill={r.hi ? theme.accent.primary : theme.text.primary}>{r.title}</text>
          <rect x={x0} y={r.y - 18} width={x1 - x0} height={22} rx={3} fill={theme.fill.tertiary} />
          {ticks(r.s).map((v, i) => (
            <line key={i} x1={px(v)} y1={r.y - 16} x2={px(v)} y2={r.y + 2} stroke={r.hi ? theme.accent.primary : theme.text.secondary} strokeWidth={r.hi ? 0.6 : 1.2} />
          ))}
          <line x1={x0} y1={r.y + 4} x2={x1} y2={r.y + 4} stroke={theme.text.tertiary} />
          {[-2.5, 0, 3.5].map((v) => (
            <text key={v} x={px(v)} y={r.y + 18} textAnchor="middle" fontSize={10} fill={theme.text.tertiary}>{v}</text>
          ))}
          <text x={x0} y={r.y + 34} fontSize={10.5} fill={theme.text.secondary}>{r.note}</text>
          {r.hi ? null : (
            <g>
              <line x1={x1 + 4} y1={r.y - 7} x2={x1 + 34} y2={r.y - 7} stroke={theme.text.tertiary} strokeDasharray="3 3" />
              <polygon points={arrowHead(x1 + 4, r.y - 7, x1 + 38, r.y - 7, 5)} fill={theme.text.tertiary} />
              <text x={x1 + 2} y={r.y + 18} fontSize={9.5} fill={theme.text.tertiary}>到 30</text>
            </g>
          )}
        </g>
      ))}
      <text x={10} y={64} fontSize={10} fill={theme.text.tertiary}>浮点值</text>
      <text x={10} y={154} fontSize={10} fill={theme.text.tertiary}>浮点值</text>
    </svg>
  );
}

function JetsonPipeline() {
  const theme = useHostTheme();
  const box = (x: number, y: number, w: number, lines: string[], kind: "sw" | "hw" | "cpu" | "gpu") => {
    const hi = kind === "hw" || kind === "gpu";
    return (
      <g>
        <rect x={x} y={y} width={w} height={62} rx={8} fill={hi ? theme.fill.secondary : theme.fill.tertiary} stroke={kind === "gpu" ? theme.accent.primary : hi ? theme.text.secondary : theme.stroke.secondary} strokeWidth={kind === "gpu" ? 1.6 : 1} />
        {lines.map((t, i) => (
          <text key={i} x={x + 8} y={y + 18 + i * 14} fontSize={i === 0 ? 11.5 : 10} fontWeight={i === 0 ? 600 : 400} fill={i === 0 ? (kind === "gpu" ? theme.accent.primary : theme.text.primary) : theme.text.secondary}>{t}</text>
        ))}
      </g>
    );
  };
  const arrow = (xa: number, ya: number, xb: number, yb: number) => (
    <g>
      <line x1={xa} y1={ya} x2={xb} y2={yb} stroke={theme.text.tertiary} strokeWidth={1.2} />
      <polygon points={arrowHead(xa, ya, xb, yb, 5)} fill={theme.text.tertiary} />
    </g>
  );
  return (
    <svg viewBox="0 0 640 262" style={{ width: "100%", maxWidth: 680, display: "block" }}>
      <text x={10} y={16} fontSize={11} fontWeight={600} fill={theme.text.tertiary}>模型准备：做一次（建议直接在 Jetson 上做）</text>
      {box(10, 26, 140, ["① 训练好的模型", "yolo11n.pt", "PyTorch 格式"], "sw")}
      {box(170, 26, 140, ["② 导出 ONNX", "Ultralytics 一条命令", "通用中间格式"], "sw")}
      {box(330, 26, 140, ["③ INT8 才需要", "ModelOpt 加 Q/DQ 节点", "喂校准图片"], "sw")}
      {box(490, 26, 140, ["④ TensorRT 构建", "yolo11n.engine", "绑定这块板和版本"], "sw")}
      {arrow(150, 57, 168, 57)}
      {arrow(310, 57, 328, 57)}
      {arrow(470, 57, 488, 57)}
      <text x={10} y={130} fontSize={11} fontWeight={600} fill={theme.text.tertiary}>每一帧都要做（Jetson Orin Nano Super）</text>
      {box(10, 140, 112, ["摄像头 / 视频", "USB、CSI 或网络流"], "cpu")}
      {box(136, 140, 112, ["解码", "NVDEC 硬件", "不占 CPU"], "hw")}
      {box(262, 140, 112, ["缩放、归一化", "VIC 硬件或 CUDA", "也可以用 CPU"], "hw")}
      {box(388, 140, 112, ["TensorRT 推理", "GPU + Tensor Core", "FP16 或 INT8"], "gpu")}
      {box(514, 140, 116, ["后处理", "解码框、去重叠", "CPU 或 GPU"], "cpu")}
      {arrow(122, 171, 134, 171)}
      {arrow(248, 171, 260, 171)}
      {arrow(374, 171, 386, 171)}
      {arrow(500, 171, 512, 171)}
      <line x1={560} y1={88} x2={450} y2={138} stroke={theme.accent.primary} strokeDasharray="4 3" strokeWidth={1.2} />
      <polygon points={arrowHead(560, 88, 448, 139, 6)} fill={theme.accent.primary} />
      <text x={518} y={118} fontSize={10} fill={theme.accent.primary}>加载引擎</text>
      <text x={10} y={226} fontSize={10.5} fill={theme.text.secondary}>深色框是专用硬件。CPU 和 GPU 共用同一块 8 GB 内存，数据可以不拷贝直接交给 GPU，这是 Jetson 和台式机显卡最大的不同。</text>
      <text x={10} y={244} fontSize={10.5} fill={theme.text.secondary}>Ultralytics 把这些步骤包成了几条命令；想追性能、想在面试里讲得清，就要自己用 C++ 调 TensorRT 走一遍。</text>
    </svg>
  );
}

function Lesson2() {
  const theme = useHostTheme();

  return (
    <Stack gap={28}>
      <Stack gap={10}>
        <Row gap={6} align="center" wrap>
          <Pill size="sm">2026-11-11</Pill>
          <Pill size="sm">职业转型 · 端侧 AI · 实战</Pill>
          <Pill size="sm">深入模式</Pill>
        </Row>
        <H1>在 Jetson 上部署量化 YOLO：TensorRT、FP16 与 INT8、六周计划与验收标准</H1>
        <Text tone="secondary">
          这是转型项目一的完整说明书，硬件用英伟达 Jetson Orin Nano Super。前半部分讲清楚量化在做什么、TensorRT 做了什么、数据怎么从模型文件流到每一帧画面；
          后半部分是按周排的计划，每周都写了验收标准。所有性能数字都来自 Ultralytics 和英伟达的官方资料以及 2025–2026 年的公开实测，并注明了测试条件。
        </Text>
      </Stack>

      <Row gap={24} wrap>
        <Stat value="67 TOPS" label="Orin Nano Super 的 INT8 算力（稀疏；稠密约 33）" tone="info" />
        <Stat value="4.53 ms" label="YOLO11n 用 TensorRT FP16 的纯推理时间" />
        <Stat value="约 2.4 mAP" label="YOLO11n 从 FP16 换成 INT8 的精度损失" />
        <Stat value="6 周" label="每周 6–8 小时的业余投入" />
      </Row>

      <Divider />

      <Stack gap={12}>
        <H2>零、先补基础：这一行的常用词</H2>
        <Table
          headers={["词", "意思", "你可以类比成"]}
          rows={[
            ["训练 vs 推理", "训练是用大量数据调出模型参数，要大显卡、花几天；推理是拿训练好的模型处理新数据，比如识别一张图", "训练像写固件，推理像固件在设备上跑。端侧部署只管推理"],
            ["YOLO", "最常用的实时目标检测模型系列，输入一张图，输出物体的框、类别和置信度。11n 的 n 是最小号", "检测界的「标准件」"],
            ["GPU、CUDA、Tensor Core", "Jetson 的 AI 算力来自 GPU。CUDA 是在 GPU 上编程的方式；Tensor Core 是 GPU 里专做矩阵乘加的单元，FP16 和 INT8 都靠它加速", "GPU 是一大群简单的核，适合同时算很多一样的东西"],
            ["TOPS（稀疏 vs 稠密）", "每秒万亿次运算，是峰值算力。67 TOPS 是按「稀疏」算的，普通模型能用的稠密算力约 33 TOPS", "像 PON 的线路速率，不等于用户实际吞吐"],
            ["JetPack", "英伟达给 Jetson 打包的整套软件：Ubuntu、驱动、CUDA、TensorRT 等。版本决定了你能用哪个 Ubuntu 和 ROS2", "像设备的 BSP 加 SDK"],
            ["TensorRT 与 engine", "英伟达的推理编译器。它把模型的层合并、为你这块 GPU 挑最快的实现，生成一个 .engine 文件", "像针对某一颗芯片做的编译优化，换芯片就要重编"],
            ["ONNX", "通用的模型交换格式，TensorRT 从 ONNX 读入模型", "像一种通用的中间表示"],
            ["FP32 / FP16 / INT8", "参数和中间结果用什么数表示：32 位浮点、16 位浮点、8 位整数", "INT8 体积是 FP32 的 1/4"],
            ["量化", "把浮点数映射成 8 位整数来算，换来速度和功耗，代价是一点精度", "像 ADC 把模拟信号变成数字码"],
            ["校准", "量化前喂一批代表性图片，统计每一层数值的范围，用来决定怎么映射", "像给 ADC 定满量程"],
            ["mAP", "检测精度的标准指标，0–100，越高越准", "检测模型的「误码率」，只不过越高越好"],
            ["FPS vs 延迟", "FPS 是每秒处理多少帧（吞吐）；延迟是一帧从进来到出结果要多久", "吞吐和时延，你做网络时天天分的两件事"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
        <Text>
          Jetson Orin Nano Super 开发套件的配置：6 核 Arm Cortex-A78AE（1.7 GHz）、Ampere 架构 GPU（1024 个 CUDA 核、32 个 Tensor Core）、8 GB LPDDR5 内存（102 GB/s，CPU 和 GPU 共用）、功耗 7–25 W。
          注意它**没有 DLA**（英伟达的专用深度学习加速器），Orin NX 和 AGX Orin 才有，所以在 Orin Nano 上一切都跑在 GPU 上。
          软件方面，2026 年 6 月发布的 JetPack 7.2 把 Orin 系列升级到 Ubuntu 24.04 和 CUDA 13，旧的 JetPack 6.x（Ubuntu 22.04）只做维护。
        </Text>
        <Text>
          为什么机器人行业常用它：同样的 CUDA、PyTorch、TensorRT 从数据中心显卡一直用到机器人身上，在电脑上做好的模型几乎不用改就能上车。
          宇树 Go2、G1 的 EDU 版加装的是 Jetson Orin，很多研究型人形机器人用 AGX Orin，波士顿动力的电动 Atlas、1X 的 NEO 等人形机器人则选了更大的 Jetson Thor。大多数 ROS2 机器人套件也以 Orin Nano Super 为默认配置。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>一、量化到底在做什么</H2>
        <Text>
          神经网络里每一层的权重和中间结果都是浮点数。INT8 只有 256 个格子。TensorRT 用的是**对称量化**：零点固定在 0，只选一个**步长 s**，把浮点数放进最近的格子：
        </Text>
        <Formula>q = round(x / s)，s = 最大绝对值 / 127　　　还原：x ≈ s × q</Formula>
        <Text>
          举个例子，某一层的数值落在 −2.5 到 3.5 之间，最大绝对值是 3.5，s = 3.5 / 127 ≈ 0.0276。1.2 被存成 44，还原成 1.2126，误差 0.0126；
          任何数的误差都不超过半个步长，也就是 0.014。对称量化有个小代价：负半边只用到 −91，−127 到 −92 这些格子空着。它换来的是硬件计算更简单。
        </Text>
        <Stack gap={6}>
          <QuantGrid />
          <Text tone="tertiary" size="small">本地计算的示意图 · 每条竖线是一个 INT8 格子能表示的浮点值 · 对称 INT8 量化（TensorRT 的方式）</Text>
        </Stack>
        <Text>
          图里的 B 说明了量化最关键的一点：**范围被一个离群值撑大，所有正常数值的精度都会变差**。决定范围有两类算法：max 直接取最大绝对值；entropy 截掉一部分尾巴，让量化前后的分布尽量接近，
          能压制离群值，英伟达推荐卷积网络用它。在 TensorRT 上做 INT8，有两条路：
        </Text>
        <Table
          headers={["方式", "怎么做", "现状"]}
          rows={[
            ["隐式量化", "给 TensorRT 一个校准器和一批图片，它自己决定哪些层用 INT8。Ultralytics 的 int8=True 走的就是这条", "TensorRT 10 已标记弃用，TensorRT 11 彻底删除"],
            ["显式量化", "先用英伟达的 ModelOpt 工具校准，在 ONNX 里插入量化和反量化节点（Q/DQ），再交给 TensorRT 构建", "英伟达推荐，也是 TensorRT 11 唯一的方式"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
        <Text>由此可以推出三条实战规律：</Text>
        <Stack gap={14}>
          <KeyPoint n={1} title="校准图片要像真实场景，而且要够多" body="英伟达建议至少 500 张有代表性的图。Ultralytics 2024 年的一张 YOLOv8n 测试表里，只用 COCO8（验证集仅 4 张图）校准，INT8 的 mAP 从 FP16 的 0.61 掉到 0.28。命令一样，校准数据不同，结果天差地别。另外，Ultralytics 导出时如果没给 data 参数，会悄悄用自带的小样本校准，不报错。" />
          <KeyPoint n={2} title="不要让数值范围相差悬殊的东西共用一把尺子" body="YOLO 的输出把框坐标（0 到 640 像素）和类别分数（0 到 1）拼在一个张量里。如果按 640 定步长，约为 5，所有分数都会落进同一个格子。所以输出和后处理部分通常要保持 FP16，做显式量化时要检查这些层没被量化。" />
          <KeyPoint n={3} title="量化掉点通常集中在少数几层" body="找出误差最大的几层，把它们排除在量化之外（ModelOpt 支持按节点排除），其余照样用 INT8，这就是混合精度。" />
        </Stack>
        <Text>
          INT8 为什么更快？Tensor Core 做 INT8 的吞吐大约是 FP16 的两倍（稠密 33 TOPS 对 17 TFLOPS），数据量也减半。但对 YOLO11n 这样的小模型，GPU 本来就吃不饱，
          固定开销占比大，所以 INT8 带来的提升有限，下一节的数据会说明这一点。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>二、整条流水线：哪些做一次，哪些每帧都做</H2>
        <Stack gap={6}>
          <JetsonPipeline />
          <Text tone="tertiary" size="small">示意图 · 依据 Ultralytics 的 Jetson 和 TensorRT 指南、英伟达 TensorRT 量化文档</Text>
        </Stack>
        <Text>
          第 ④ 步有一个必须记住的规则：**TensorRT 引擎只能在构建它的那种 GPU、那个 TensorRT 版本上用**。因为 TensorRT 构建时会在你这块 GPU 上实际试跑，挑出最快的实现。
          2025 年 10 月 Ultralytics 的 issue #22479 里，一位用户的 YOLO11n FP16 推理要 16 ms，是官方 4.53 ms 的三倍多；排查后发现，引擎是在别的环境里导出的，日志里早有警告。
          在 Jetson 上用默认参数重新导出后，速度就和官方一致了。所以引擎文件要当成编译产物，每次换板子、升级 JetPack 都要重建，不要拷来拷去。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>三、你应该期待多少：同一个模型，五个完全不同的数字</H2>
        <Stack gap={6}>
          <Text weight="semibold" size="small">YOLO11n、640×640 输入，在 Jetson Orin Nano Super 上的纯推理速度</Text>
          <BarChart
            categories={["FP16，引擎在别处导出", "PyTorch 直接跑", "TensorRT FP32", "TensorRT FP16", "TensorRT INT8"]}
            series={[{ name: "FPS", data: [62.5, 73, 134, 221, 270], tone: "info" }]}
            valueSuffix=" FPS"
            height={240}
            showValues
            referenceLines={[{ value: 30, label: "摄像头常见帧率 30", tone: "danger" }]}
          />
          <Text tone="tertiary" size="small">
            来源：Ultralytics 官方 Jetson 测试（Ultralytics 8.3.157，每张图 13.70 / 7.46 / 4.53 / 3.70 ms，换算成 FPS）· 第一项来自 Ultralytics issue #22479 用户实测的 16 ms · 都只算推理，不含前后处理
          </Text>
        </Stack>
        <Text>
          但这些都只是中间那一格。issue #22479 里官方人员给出的一次完整日志是：预处理 1.7 ms、推理 4.5 ms、后处理 2.7 ms，合计 8.9 ms，约 112 FPS。**推理只占一半时间。**
          看到任何性能数字，先问四件事：**功耗模式是哪个、有没有锁频、包不包括前后处理、引擎是不是在这块板上构建的。**
          注意功耗模式的编号很容易弄错：刷成 Super 配置的 Orin Nano，模式 0 是 15 W，模式 1 是 25 W（默认），模式 2 才是最快的 MAXN_SUPER。很多教程写的「nvpmodel -m 0 就是最高性能」在这里是错的。
        </Text>
        <Table
          headers={["模型", "精度", "每张图推理时间", "mAP50-95"]}
          rows={[
            ["YOLO11n", "TensorRT FP16", "4.53 ms", "50.6"],
            ["YOLO11n", "TensorRT INT8", "3.70 ms（省 18%）", "48.3（−2.4）"],
            ["YOLO11x", "TensorRT FP16", "32.58 ms", "68.9"],
            ["YOLO11x", "TensorRT INT8", "19.90 ms（省 39%）", "66.1（−2.8）"],
          ]}
          columnAlign={["left", "left", "right", "right"]}
        />
        <Text tone="tertiary" size="small">来源：Ultralytics 官方 Jetson Orin Nano Super 测试，mAP 在 COCO128（128 张图）上测得，绝对值比完整 COCO 验证集偏高，重点看差值</Text>
        <Text>这张表里有两个结论，都会影响你的选择：</Text>
        <Stack gap={14}>
          <KeyPoint n={1} title="在 Jetson 上，FP16 是默认，INT8 是按需" body="小模型换 INT8 只省不到 1 毫秒，却掉 2.4 个点；大模型能省 12.7 毫秒，才真正值得。FP16 不需要校准数据，精度几乎不变。所以先用 FP16，延迟不够时再上 INT8，上了之后要用 INT8 模型重新调置信度阈值，因为量化会让置信度整体偏移。" />
          <KeyPoint n={2} title="导出方式比模型新旧重要得多" body="同一块板上，YOLO11s 用 TensorRT FP16 只要 6.93 ms，比 YOLO11n 直接用 PyTorch 跑（13.70 ms）还快，而且更准。最新的 YOLO26n（FP16 4.57 ms、INT8 3.80 ms）和 YOLO11n 几乎一样快。在 GPU 上，选模型看精度和功能，速度主要靠导出和精度设置。" />
        </Stack>
      </Stack>

      <Stack gap={12}>
        <H2>四、六周计划：每周做什么、做到什么程度算过关</H2>
        <Text>
          硬件：一套 Jetson Orin Nano Super 开发套件（8 GB 版）。英伟达 2026 年 7 月因内存涨价上调了 Jetson 全线价格，这款从 249 美元涨到 399 美元；2026 年淘宝上的套件常见价格约 2,600 到 3,000 元。
          另外需要一块 NVMe 固态硬盘（或 64 GB 以上的高速 TF 卡）和一个 USB 摄像头。JetPack 7.2 改为用 U 盘安装，不再提供 TF 卡镜像；出厂固件太旧的套件要先刷一次 JetPack 6 升级固件。
          整个项目都可以在 Jetson 上完成，不需要另配带显卡的电脑，除非你要训练自己的模型。
        </Text>
        <Table
          headers={["周", "目标", "要做的事", "过关标准"]}
          rows={[
            ["第 1 周", "环境跑通", "刷 JetPack 并确认是 Super 配置；装 jtop 看状态；装 Ultralytics；用 yolo11n.pt 检测示例图；在板子上导出 FP16 引擎；切到 MAXN_SUPER 并锁频后跑一次 yolo benchmark", "示例图能框出人和公交车；FP16 推理接近官方的 4.5 ms；记下 JetPack、CUDA、TensorRT 三个版本号"],
            ["第 2 周", "拆开黑盒，自己走一遍", "导出 ONNX；用 trtexec 构建 FP16 引擎；不用 Ultralytics，自己用 C++（或 Python）调 TensorRT，自己写补边缩放、归一化和后处理", "同一张图，你的程序和 Ultralytics 的框和分数基本一致；能讲清补边、除以 255、NCHW 排布分别是什么"],
            ["第 3 周", "INT8 两条路，测精度", "隐式：Ultralytics 的 int8=True，用 500 张以上的图校准；显式：用 ModelOpt 生成 Q/DQ 模型再用 trtexec 构建。在 COCO 完整验证集（5000 张）上测 FP16 和两种 INT8 的 mAP；再故意只用 4 张图校准，看精度怎么崩", "INT8 比 FP16 低 3 个点以内；能说清两条路的区别和为什么要转向显式量化；能指出哪些层跑在 INT8、哪些留在 FP16"],
            ["第 4 周", "测速度，找瓶颈", "设好功耗模式并锁频；用 trtexec 测纯 GPU 时间；在自己的程序里给读帧、预处理、推理、后处理分别打时间戳；用 Nsight Systems 看时间线；连续跑 30 分钟看是否降频", "trtexec 的数字接近官方；画出一帧时间的分解图，说出瓶颈在哪一格；有第 1 分钟和第 30 分钟的对比"],
            ["第 5 周", "优化", "预处理改成 CUDA 核函数或交给 VIC 硬件；用 GStreamer 和 NVMM 内存做零拷贝的解码到推理链路；用 CUDA stream 让前后帧重叠；试 480 分辨率；对比 YOLO11n FP16 和 YOLO11s INT8", "每一项优化前后的 FPS 和延迟都有记录；能解释为什么 INT8 对大模型更划算"],
            ["第 6 周", "做成作品", "写 README：硬件、版本、步骤、两张数据表、踩坑记录；录一段摄像头实时检测的视频。加分项：用自己的场景训练一个模型；或者按 Jetson AI Lab 的教程跑一个小语言模型；或者把检测包成 ROS2 节点，接上项目二", "别人照着 README 一小时内能复现；你能在 3 分钟内讲清每个数字是怎么来的"],
          ]}
          columnAlign={["left", "left", "left", "left"]}
        />
        <Callout tone="info" title="为什么这样排">
          第一周 Ultralytics 能帮你几条命令跑通，但面试官不会满足于此，所以第二周要拆开黑盒，自己调 TensorRT。第三、四周是这个项目真正的价值所在：精度掉了多少、怎么查的、为什么达不到标称速度。
          第三周特意要求走显式量化，是因为 TensorRT 11 已经删掉了旧的校准器，现在学旧方法，技能很快就会过时。第五周的零拷贝、硬件分担、流水线重叠，都是你做嵌入式时熟悉的思路。
        </Callout>
      </Stack>

      <Stack gap={12}>
        <H2>五、出了问题怎么查：最常见的八种现象</H2>
        <Table
          headers={["现象", "最可能的原因", "怎么查、怎么改"]}
          rows={[
            ["推理比官方数字慢好几倍", "引擎不是在这块板上构建的；没刷 Super 配置或 JetPack 太旧；功耗模式不对；没锁频", "在板子上用默认参数重新导出；sudo nvpmodel -q 看当前模式；运行 sudo jetson_clocks 锁频"],
            ["INT8 精度大幅下降", "校准图片太少、不像真实场景，或者忘了给 data 参数", "用 500 张以上真实场景的图校准；改用 ModelOpt 的 entropy 算法；排除误差大的层"],
            ["换成 INT8 后漏检变多", "量化让置信度整体偏移，原来的阈值不合适了", "用 INT8 模型在验证集上重新选置信度阈值"],
            ["刚开始很快，十几分钟后变慢", "温度高了，系统降频", "用 jtop 或 tegrastats 看频率和温度；改善散热，或者选一个能长期稳住的功耗模式"],
            ["升级 JetPack 后引擎报错或变慢", "引擎绑定 TensorRT 版本", "重新构建引擎，把它当编译产物管理"],
            ["日志警告 INT8 校准器已弃用", "用的是隐式量化，TensorRT 11 里已经删除", "迁移到 ModelOpt 显式量化"],
            ["推理很快，整体帧率却上不去", "预处理和后处理在 CPU 上用 OpenCV 做，占了一半时间", "预处理放到 GPU 或 VIC；减少拷贝；后处理只处理分数过阈值的候选框"],
            ["跑大一点的模型就内存不够", "8 GB 是 CPU 和 GPU 共用的，图形桌面也要占内存", "关掉图形桌面用命令行；减小模型或分辨率"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
      </Stack>

      <Stack gap={12}>
        <H2>六、这个项目在求职时能换来什么</H2>
        <Text>
          端侧部署和机器人感知岗位的招聘要求里，高频出现的关键词是：TensorRT、CUDA、模型量化、C++、DeepStream、ROS2。这个项目做完，每一个都有实物可以展示。面试时常见的问题，以及你能拿出来的答案：
        </Text>
        <Table
          headers={["面试官会问", "你能拿出来的"]}
          rows={[
            ["FP16 和 INT8 怎么选", "第 3 周和第 5 周的数据：小模型 INT8 收益小、掉点多，大模型才值得"],
            ["显式量化和隐式量化有什么区别", "你两条路都走过，知道为什么 TensorRT 11 只留下了显式量化"],
            ["为什么达不到官方的性能", "第 4 周的时间分解图和功耗模式、锁频、降频的记录"],
            ["引擎能不能在另一台设备上用", "不能，并能讲清 TensorRT 构建时为特定 GPU 选择实现的原理"],
          ]}
          columnAlign={["left", "left"]}
        />
        <Text>
          你有两个天然优势。一是纯算法出身的人往往不熟悉共享内存、零拷贝、硬件加速器、功耗和散热，而这些正是第四、五周的核心。
          二是英伟达这条路的技能能向上迁移：TensorRT 和 CUDA 在数据中心的推理服务器上也一样用，以后想转向 AI 基础设施，这段经验同样算数。
          简历可以这样写：「把 YOLO11 部署到 Jetson Orin Nano，端到端从 X FPS 优化到 Y FPS，INT8 精度损失 Z mAP，定位并解决了 3 个瓶颈」，每个字母都是你自己测出来的数。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>七、这会怎样改变你的决策</H2>
        <Table
          headers={["场景", "不知道的时候", "知道之后"]}
          rows={[
            ["选精度", "觉得 INT8 一定更好，一上来就量化", "先用 FP16；延迟不够或者用的是大模型时再上 INT8，并重新调阈值"],
            ["选模型", "追最新的 YOLO 版本", "在 GPU 上导出方式和精度影响更大；同样的延迟预算，FP16 的 s 号模型可能比 PyTorch 跑的 n 号又快又准"],
            ["看性能宣传", "67 TOPS、4.5 毫秒，觉得够用", "先问功耗模式、是否锁频、含不含前后处理、引擎在哪构建；端到端按纯推理时间的两倍左右做规划"],
            ["学哪套量化方法", "照网上的老教程用 int8=True 加校准器", "直接学 ModelOpt 显式量化，TensorRT 11 之后只剩这一条路"],
            ["买板子", "买便宜的 4 GB 版", "4 GB 版算力只有一半（34 TOPS）；8 GB 版够这个项目、项目二和 8B 以内的小语言模型；多摄像头或大模型再考虑 Orin NX 16 GB"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
        <Callout tone="neutral" title="这些知识的边界">
          文中的性能数字来自 Ultralytics 官方的特定测试环境，mAP 用的是小数据集 COCO128，你的结果会有出入，关键是能解释出入在哪。Jetson 价格在 2026 年波动很大，买之前多比较。
          英伟达方案在机器人和研究领域用得最广，但安防、工控、消费电子等对成本敏感的量产产品里，瑞芯微等国产芯片仍然很多。量化和部署的原理是相通的，如果目标岗位写的是 RKNN，在这个项目基础上迁移一两周就够。
        </Callout>
      </Stack>

      <Divider />

      <Stack gap={16}>
        <H2>记住这三句就够了</H2>
        <KeyPoint
          n={1}
          title="量化就是给每一层定一把有 256 格的尺子"
          body="TensorRT 用对称量化，步长 = 最大绝对值 / 127。范围被离群值撑大，所有数都变粗。所以校准图片要多、要像真实场景，范围悬殊的输出层留在 FP16，掉点多的层单独排除。"
        />
        <KeyPoint
          n={2}
          title="在 Jetson 上，FP16 是默认，INT8 是按需"
          body="YOLO11n 换 INT8 只省 18% 时间却掉 2.4 个点，YOLO11x 能省 39%。先用 FP16，延迟不够或模型大时再上 INT8，而且直接学 ModelOpt 的显式量化。"
        />
        <KeyPoint
          n={3}
          title="性能数字先问测的是什么，项目价值在数据"
          body="同一个 YOLO11n 可以是 62、73、221 或 270 FPS，推理之外的前后处理还要再占一半时间。能拿出精度对比、时间分解和优化记录，并讲清每个数怎么来的，才是招聘方想看的。"
        />
      </Stack>

      <Card>
        <CardHeader trailing={<Text size="small" tone="tertiary">5 题</Text>}>
          自测：想好了再展开答案
        </CardHeader>
        <CardBody>
          <Stack gap={12}>
            <Quiz
              n={1}
              question="某一层的数值范围是 −1 到 3，用 TensorRT 的对称 INT8 量化。步长是多少？−1 被存成多少？最大误差是多少？负半边的格子用上了多少？"
              answer="最大绝对值是 3，步长 s = 3 / 127 ≈ 0.0236。−1 / 0.0236 ≈ −42.3，存成 −42，还原成约 −0.992。最大误差是半个步长，约 0.0118。负半边只用到 −42，−127 到 −43 这 85 个格子都空着，这就是对称量化的代价，换来的是硬件计算更简单。"
            />
            <Divider />
            <Quiz
              n={2}
              question="同事在自己的台式机上把 YOLO11n 导出成 .engine，拷到 Jetson 上用。会有什么问题？应该怎么做？"
              answer="TensorRT 构建引擎时会针对当时那块 GPU 和那个 TensorRT 版本，实际试跑并挑选最快的实现，所以引擎和硬件、版本是绑定的。换到 Jetson 上轻则变慢（issue #22479 里慢了三倍多），重则直接报错。正确做法是把 .pt 或 ONNX 拷过去，在 Jetson 上构建引擎；升级 JetPack 后也要重建。"
            />
            <Divider />
            <Quiz
              n={3}
              question="YOLO11n 从 FP16 换成 INT8 省 0.83 ms、掉 2.4 个点；YOLO11x 省 12.7 ms、掉 2.8 个点。分别在什么情况下值得换？"
              answer="YOLO11n 的 FP16 只要 4.5 ms，已经远快于摄像头的 30 帧，换 INT8 省下的时间对整体帧率影响很小，掉的精度却实打实，多数情况不值得。YOLO11x 的 FP16 要 32.6 ms，跑不满 30 帧，换 INT8 后 19.9 ms 就够了，这时值得。规律是：小模型 GPU 吃不饱，INT8 收益小；大模型计算量占主导，INT8 收益大。"
            />
            <Divider />
            <Quiz
              n={4}
              question="朋友说他的 Orin Nano Super 跑 YOLO11n FP16 要 16 ms，而官方是 4.5 ms。你会让他先查哪几件事？"
              answer="一是引擎是不是在这块板上、用当前的 JetPack 构建的。二是功耗模式：用 nvpmodel -q 查，Super 配置下要切到模式 2（MAXN_SUPER），模式 0 只是 15 W；再运行 jetson_clocks 锁频。三是 JetPack 版本和是否刷了 Super 配置。四是他测的是不是包括了前后处理，以及有没有先预热几十帧。"
            />
            <Divider />
            <Quiz
              n={5}
              question="Ultralytics 的一张测试表里，YOLOv8n 用 COCO8 校准后，INT8 的 mAP 只有 0.28，而 FP16 是 0.61。原因是什么？怎么改？"
              answer="COCO8 的验证集只有 4 张图，用来校准太少，统计出的数值范围不能代表真实数据，很多层的步长定错了；用 4 张图测精度本身也不可靠。改法：用 500 张以上、和部署场景相似的图校准，用完整验证集测精度，改用 entropy 算法压制离群值，必要时把误差大的层留在 FP16。"
            />
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H3>想继续深挖的话</H3>
        <Text tone="secondary">
          第一手资料：Ultralytics 文档里的 NVIDIA Jetson 指南和 TensorRT 集成指南；英伟达 TensorRT 文档的「Working with Quantized Types」一章；GitHub 上 NVIDIA/Model-Optimizer 仓库的 onnx_ptq 示例；
          英伟达的 Jetson AI Lab 网站（小语言模型和视觉语言模型的教程）；jetson-stats（jtop）工具。量化原理想深入，可以读谷歌 2018 年的论文《Quantization and Training of Neural Networks for Efficient Integer-Arithmetic-Only Inference》。
          做完这个项目，下一步就是转型项目二：把检测结果接进 ROS2，英伟达的 Isaac ROS 提供了 GPU 加速的 ROS2 感知包，正好衔接。
        </Text>
        <Text size="small" style={{ color: theme.text.quaternary }}>
          本课事实于 2026-11-11 通过网络检索核对，来源包括英伟达 Jetson Orin Nano Super 产品页与技术博客、英伟达 TensorRT 量化文档与 10.x 到 11.x 迁移指南、NVIDIA/Model-Optimizer、
          Ultralytics Jetson 指南与 issue #22479、Parkk Technology 与 Dreaming of Robots 2026 年的 Jetson 指南、淘宝 2026 年标价；量化示例为本地计算。
        </Text>
      </Stack>
    </Stack>
  );
}

function RobotStack() {
  const theme = useHostTheme();
  const box = (x: number, y: number, w: number, lines: string[], hi?: boolean) => (
    <g>
      <rect x={x} y={y} width={w} height={50} rx={8} fill={hi ? theme.fill.secondary : theme.fill.tertiary} stroke={hi ? theme.accent.primary : theme.stroke.secondary} strokeWidth={hi ? 1.6 : 1} />
      {lines.map((t, i) => (
        <text key={i} x={x + 8} y={y + 19 + i * 15} fontSize={i === 0 ? 11.5 : 10} fontWeight={i === 0 ? 600 : 400} fill={i === 0 ? (hi ? theme.accent.primary : theme.text.primary) : theme.text.secondary}>{t}</text>
      ))}
    </g>
  );
  const arrow = (xa: number, ya: number, xb: number, yb: number) => (
    <g>
      <line x1={xa} y1={ya} x2={xb} y2={yb} stroke={theme.text.tertiary} strokeWidth={1.2} />
      <polygon points={arrowHead(xa, ya, xb, yb, 5)} fill={theme.text.tertiary} />
    </g>
  );
  return (
    <svg viewBox="0 0 640 368" style={{ width: "100%", maxWidth: 680, display: "block" }}>
      <rect x={4} y={4} width={632} height={228} rx={10} fill="none" stroke={theme.stroke.secondary} strokeDasharray="4 3" />
      <text x={16} y={22} fontSize={11} fontWeight={600} fill={theme.text.tertiary}>Jetson Orin Nano Super · Ubuntu 24.04 · ROS 2 Jazzy（普通 Linux，适合几毫秒到几十毫秒的事）</text>
      {box(16, 32, 140, ["摄像头", "30 帧/秒 · USB 或 CSI"])}
      {box(172, 32, 150, ["YOLO 检测节点", "TensorRT FP16 · 第 2 课"])}
      {box(338, 32, 130, ["2D 激光雷达", "RPLIDAR C1 · 10 Hz"])}
      {box(484, 32, 140, ["slam_toolbox", "建图 + 定位：map→odom"])}
      {arrow(156, 57, 170, 57)}
      {arrow(468, 57, 482, 57)}
      {box(96, 104, 448, ["Nav2 导航", "全局规划路径 → 局部控制器 20 Hz → 碰撞监视器 → 输出 /cmd_vel 速度指令"])}
      {arrow(247, 82, 247, 102)}
      {arrow(554, 82, 530, 102)}
      {box(96, 172, 448, ["ros2_control：diff_drive_controller 100 Hz + 你写的硬件接口插件", "把速度拆成左右轮转速；把轮子计数算成里程计 odom→base_link"], true)}
      {arrow(320, 154, 320, 170)}
      {arrow(104, 222, 104, 288)}
      {arrow(132, 288, 132, 224)}
      <text x={146} y={246} fontSize={10} fill={theme.text.secondary}>UART / USB 串口：每 10 ms 一帧，向下发目标转速，向上回传编码器计数</text>
      <text x={146} y={259} fontSize={10} fill={theme.text.tertiary}>（另一条路是 micro-ROS，见第二节）</text>
      <rect x={4} y={268} width={632} height={96} rx={10} fill="none" stroke={theme.accent.primary} strokeDasharray="4 3" />
      <text x={330} y={284} fontSize={11} fontWeight={600} fill={theme.accent.primary}>单片机 STM32 或 ESP32（硬实时，微秒级准时）</text>
      {box(16, 290, 140, ["串口收发 + 看门狗", "200 ms 没新帧就停车"])}
      {box(172, 290, 140, ["速度 PID 100 Hz", "目标转速 − 实测转速"])}
      {box(328, 290, 140, ["PWM 约 20 kHz", "→ 电机驱动 → 电机"])}
      {box(484, 290, 140, ["编码器计数", "定时器的编码器模式"])}
      {arrow(156, 315, 170, 315)}
      {arrow(312, 315, 326, 315)}
      {arrow(468, 315, 482, 315)}
      <polyline points="554,340 554,354 242,354 242,346" fill="none" stroke={theme.text.tertiary} strokeWidth={1.2} />
      <polygon points={arrowHead(242, 354, 242, 341, 5)} fill={theme.text.tertiary} />
      <text x={300} y={351} fontSize={9.5} fill={theme.text.tertiary}>实测转速反馈</text>
    </svg>
  );
}

function TfTree() {
  const theme = useHostTheme();
  const node = (x: number, y: number, label: string, hi?: boolean) => (
    <g>
      <rect x={x} y={y} width={100} height={36} rx={8} fill={hi ? theme.fill.secondary : theme.fill.tertiary} stroke={hi ? theme.accent.primary : theme.stroke.secondary} />
      <text x={x + 50} y={y + 22} textAnchor="middle" fontSize={12} fontWeight={600} fill={hi ? theme.accent.primary : theme.text.primary}>{label}</text>
    </g>
  );
  const edge = (xa: number, ya: number, xb: number, yb: number) => (
    <g>
      <line x1={xa} y1={ya} x2={xb} y2={yb} stroke={theme.text.tertiary} strokeWidth={1.3} />
      <polygon points={arrowHead(xa, ya, xb, yb, 6)} fill={theme.text.tertiary} />
    </g>
  );
  const note = (x: number, y: number, a: string, b: string) => (
    <g>
      <text x={x} y={y} fontSize={10.5} fontWeight={600} fill={theme.text.secondary}>{a}</text>
      <text x={x} y={y + 14} fontSize={10} fill={theme.text.tertiary}>{b}</text>
    </g>
  );
  return (
    <svg viewBox="0 0 640 176" style={{ width: "100%", maxWidth: 680, display: "block" }}>
      {node(10, 52, "map")}
      {node(190, 52, "odom")}
      {node(370, 52, "base_link", true)}
      {node(530, 12, "laser")}
      {node(530, 98, "camera_link")}
      {edge(110, 70, 188, 70)}
      {edge(290, 70, 368, 70)}
      {edge(470, 62, 528, 32)}
      {edge(470, 78, 528, 116)}
      {note(112, 108, "slam_toolbox 发布", "慢、会跳：修正漂移")}
      {note(292, 108, "diff_drive_controller 发布", "连续平滑，但会漂")}
      {note(370, 158, "robot_state_publisher 按 URDF 发布", "固定不变，量错了全盘错")}
      <text x={10} y={22} fontSize={10.5} fill={theme.text.tertiary}>箭头是「父坐标系 → 子坐标系」</text>
      <text x={10} y={36} fontSize={10.5} fill={theme.text.tertiary}>每条边只能有一个发布者</text>
    </svg>
  );
}

function Lesson3() {
  const theme = useHostTheme();

  return (
    <Stack gap={28}>
      <Stack gap={10}>
        <Row gap={6} align="center" wrap>
          <Pill size="sm">2026-11-11</Pill>
          <Pill size="sm">职业转型 · 机器人 · 实战</Pill>
          <Pill size="sm">深入模式</Pill>
        </Row>
        <H1>转型项目二：ROS2 小车——控制回路分层、里程计与地图、版本选择、八周计划与验收标准</H1>
        <Text tone="secondary">
          这是转型项目二的说明书：用你已经买的 Jetson Orin Nano Super 做上位机，自己写单片机底层，跑通建图和自主导航，最后把第 2 课的检测接进来。
          前半部分讲清一台轮式机器人的软件分几层、每层跑多快、为什么这样分；后半部分是按周排的计划，每周都写了过关标准。版本和参数核对了 2026 年 11 月的官方文档，计算在本地做。
        </Text>
      </Stack>

      <Row gap={24} wrap>
        <Stat value="Jazzy + Isaac ROS 4.6" label="JetPack 7.2 上所有组件都有官方安装包的组合" tone="info" />
        <Stat value="100 Hz" label="ros2_control 默认控制频率，也适合这台车的测速" />
        <Stat value="2.4 米" label="左右轮径差 1%，走 10 米后的横向偏差（本地计算）" />
        <Stat value="8 周" label="每周 6–8 小时的业余投入" />
      </Row>

      <Divider />

      <Stack gap={12}>
        <H2>零、先补基础：这一行的常用词</H2>
        <Table
          headers={["词", "意思", "你可以类比成"]}
          rows={[
            ["节点（node）", "一个独立运行、只干一件事的程序，比如驱动雷达、做检测、做路径规划", "一个进程或一个任务"],
            ["话题（topic）", "节点之间单向、持续的数据流。发布者和订阅者互相不知道对方", "组播"],
            ["服务与动作", "服务是一问一答；动作是长任务，过程中有进度反馈、可以取消，比如「导航到厨房」", "服务像 RPC；动作像带进度上报的配置下发"],
            ["DDS 与 QoS", "ROS2 底层的通信中间件。QoS 规定可靠传输还是尽力而为、保留几条历史。两端 QoS 不兼容就收不到数据，而且不报错", "PON 里的业务等级；不兼容就像两端 VLAN 没配对"],
            ["TF 与坐标系", "记录各个坐标系之间的相对位置，比如雷达装在车中心前方 10 cm、高 15 cm", "一张持续更新的路由表"],
            ["URDF", "用 XML 描述机器人的结构：几个轮子、轮子多大、雷达装在哪", "设备树"],
            ["里程计（odometry）", "数轮子转了多少圈，推算自己走了多远、转了多少度", "航位推算，误差会累积"],
            ["SLAM", "一边建地图，一边确定自己在地图里的位置。slam_toolbox 是 ROS2 里用 2D 激光雷达做这件事的标准包", "边画地图边定位"],
            ["代价地图（costmap）", "把地图变成「每个格子有多危险」，障碍物周围会膨胀出一圈缓冲区", "给路由加权重"],
            ["Nav2", "ROS2 的导航框架：给它一个目标点，它规划路径、沿路控制、处理障碍和失败", "整套路由协议加转发"],
            ["ros2_control", "把控制算法和具体硬件分开的框架。你写一个硬件接口插件，上面的控制器在仿真和实车上通用", "HAL 或驱动框架"],
            ["micro-ROS", "跑在单片机上的精简 ROS2。单片机通过串口或 Wi-Fi 连到 Jetson 上的代理程序，就能直接收发话题", "给单片机装一个 ROS2 网关"],
            ["PID", "最常用的反馈控制：按误差的大小（P）、累积（I）、变化趋势（D）算出输出", "你调过的环路控制"],
            ["Gazebo", "机器人仿真器。官方推荐 Jazzy 配 Gazebo Harmonic", "仿真测试床"],
            ["rosbag", "把话题数据录下来，可以反复回放", "抓包"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
        <Text>
          一台能自主导航的轮式小车，最少需要：差速底盘（左右各一个带编码器的电机，加一个万向轮）、电机驱动板、单片机、2D 激光雷达、电池，以及 Jetson。
          **差速**是最简单的结构：两轮同速就直行，一快一慢就转弯，反向就原地转。ROS2 最常用的教学机器人 TurtleBot 3 Burger 就是这种结构。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>一、一台车的软件分三层，越快越往下放</H2>
        <Stack gap={6}>
          <RobotStack />
          <Text tone="tertiary" size="small">示意图 · 频率依据 ros2_control 与 Nav2 的 Jazzy 默认参数、RPLIDAR C1 规格书；PWM 频率是常见选择</Text>
        </Stack>
        <Text>
          分层的原则只有一条：**回路越快、越要求准时，就越往下放**。Jetson 跑的是普通 Linux，JetPack 7 的默认内核只是「自愿抢占」，不保证每次都准时，再加上 USB 串口的延迟，适合几毫秒到几十毫秒级别的事。
          单片机靠定时器和中断，能做到微秒级准时，适合直接管电机。这和你在 PON 设备上把快速保护倒换放在硬件或底层固件、把配置管理放在主控 Linux 上，是同一个思路。
        </Text>
        <Table
          headers={["层", "跑在哪", "频率", "干什么", "慢了或抖了会怎样"]}
          rows={[
            ["感知与规划", "Jetson", "雷达 10 Hz、摄像头 30 帧、Nav2 局部控制器默认 20 Hz", "建图定位、找路、避障、识别", "反应慢一点，绕路"],
            ["底盘控制", "Jetson 上的 ros2_control", "默认 100 Hz", "把速度指令拆成左右轮转速，把轮子计数算成里程计", "里程计变差，转弯不顺"],
            ["电机闭环", "单片机", "速度环 100 Hz，PWM 约 20 kHz", "让每个轮子真的达到目标转速", "车抖、跑偏，甚至失控"],
          ]}
          columnAlign={["left", "left", "left", "left", "left"]}
        />
        <Callout tone="info" title="实时内核是加分项，不是地基">
          JetPack 7 提供 PREEMPT_RT 实时内核，可以通过 OTA 安装，和普通内核并存、随时切换。但英伟达把它标为开发者预览质量，不建议量产使用。
          招聘要求里的「RT-Linux 实时优化」指的就是这类工作，可以在第 8 周装上测一次调度抖动，写进作品；但电机闭环不要依赖它，那是单片机的事。
        </Callout>
      </Stack>

      <Stack gap={12}>
        <H2>二、单片机和 Jetson 怎么连：两条路</H2>
        <Table
          headers={["方式", "怎么做", "好处", "代价"]}
          rows={[
            ["ros2_control + 自定义串口协议", "单片机只懂一个简单协议：每 10 ms 一帧，下发左右轮目标转速，回传编码器计数。Jetson 上你用 C++ 写一个硬件接口插件（read 收计数，write 发转速）", "招聘里高频出现的 ros2_control 和「硬件抽象层」都在这一步；帧格式、CRC、序号、超时都是你的老本行", "协议、丢帧和重连都要自己处理"],
            ["micro-ROS", "单片机上跑精简 ROS2，直接订阅速度指令、发布轮速；Jetson 上跑 micro-ROS Agent 转发（官方提供 Jazzy 版的 Docker 镜像）", "单片机直接是 ROS2 网络里的节点。ESP32 系列（含 S3、C3、C6、P4）和多款 STM32 Nucleo 板有官方支持", "单片机内存吃紧；官方说明它没有按生产用途测试；要接进 ros2_control 还得再加一层桥"],
          ]}
          columnAlign={["left", "left", "left", "left"]}
        />
        <Text>
          建议主线走第一条。原因是招聘方要的正是「你能给一块新硬件写好接口，让上层算法无感地用起来」，而这一层恰好落在嵌入式和 ROS2 的交界处，纯软件背景的人最弱。
          micro-ROS 留到第 8 周做对照实验，面试时能讲清两条路的取舍，比只会一条更有说服力。单片机选 STM32 还是 ESP32 都可以；岗位要求里 STM32、GD32 出现得更多，ESP32 自带 Wi-Fi，跑 micro-ROS 更省事。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>三、底层最该懂的一个数字：测速分辨率决定控制频率</H2>
        <Text>
          淘宝上最常见的 JGB37-520 霍尔编码器电机：编码器 11 线，用定时器的编码器模式做四倍频，减速比 30，轮子每转一圈是 11 × 4 × 30 = **1320 个计数**。
          配 65 mm 的轮子，周长约 0.204 m，每个计数约 0.155 mm。最简单的测速方法是「数一个周期里来了几个计数」，问题在于计数是整数，总有 ±1 个的误差。
        </Text>
        <Stack gap={6}>
          <Text weight="semibold" size="small">车速 0.3 m/s 时，不同测速频率下 ±1 个计数带来的速度误差</Text>
          <BarChart
            categories={["1000 Hz（每周期约 2 个计数）", "200 Hz（约 10 个）", "100 Hz（约 19 个）", "50 Hz（约 39 个）"]}
            series={[{ name: "测速误差", data: [51.6, 10.3, 5.2, 2.6], tone: "info" }]}
            valueSuffix="%"
            height={220}
            showValues
          />
          <Text tone="tertiary" size="small">
            本地计算 · 假设 JGB37-520 电机（11 线霍尔编码器、四倍频、减速比 30，每圈 1320 个计数）、轮径 65 mm · 误差 = 1 ÷ 每周期计数
          </Text>
        </Stack>
        <Stack gap={14}>
          <KeyPoint n={1} title="控制频率由传感器分辨率决定，不是越快越好" body="同一个电机，测速周期从 10 ms 缩到 1 ms，误差从 ±5% 涨到 ±52%，PID 会被噪声带着抖。这台车的速度环跑 100 Hz 正合适。想更快，要么换更高线数的编码器，要么改成测两个脉冲之间的时间（低速时更准）。" />
          <KeyPoint n={2} title="速度环外面要加限幅" body="diff_drive_controller 有线速度、角速度和加速度上限参数；单片机里也要限制 PWM 输出，并防止积分饱和：车被卡住时 I 项越积越大，一松开就猛冲出去。" />
          <KeyPoint n={3} title="最后一道刹车放在单片机" body="diff_drive_controller 有 cmd_vel_timeout，默认 0.5 秒没收到指令就停，0.5 m/s 下车要先滑出 25 cm。更要紧的是它跑在 Jetson 上：整个 ROS 进程崩了，它也跟着停止工作，单片机会一直执行最后一条指令。所以单片机要有自己的看门狗，比如 200 ms 收不到新帧就停车，同样速度下约 10 cm。" />
        </Stack>
      </Stack>

      <Stack gap={12}>
        <H2>四、里程计一定会漂，地图负责把它拉回来</H2>
        <Stack gap={6}>
          <TfTree />
          <Text tone="tertiary" size="small">示意图 · 依据 ROS 的移动机器人坐标系约定（REP 105）和 Nav2 的机器人配置指南</Text>
        </Stack>
        <Text>
          里程计只用轮子的数据，输出连续平滑，但误差会一直累积；SLAM 用激光雷达和地图比对，结果准，但会突然跳一下。ROS 的约定是把两者拆成两段：
          **odom→base_link 由里程计发布，map→odom 由 slam_toolbox（或 AMCL）发布，专门用来抵消漂移**。局部避障用平滑的 odom，全局导航用准确的 map，各取所长。
          「每条边只能有一个发布者」这条规则也解释了一个常见坑：用 robot_localization 把轮速和 IMU 融合时，要关掉 diff_drive_controller 的 enable_odom_tf，否则两个节点抢着发同一条边。
        </Text>
        <Text>漂移有多快？假设轮距 20 cm，左右轮的有效直径差 1%（轮胎压缩、装配误差都很容易造成）：</Text>
        <Table
          headers={["直行距离", "航向偏差", "横向偏差"]}
          rows={[
            ["1 米", "2.9°", "2.5 cm"],
            ["5 米", "14.3°", "62 cm"],
            ["10 米", "28.6°", "2.45 m"],
          ]}
          columnAlign={["left", "right", "right"]}
        />
        <Text tone="tertiary" size="small">本地计算 · 按圆弧轨迹算：航向偏差 = 0.01 × 距离 ÷ 轮距 · 另外，轮距参数错 1%，原地转 10 圈航向就偏 36°</Text>
        <Text>
          这就是为什么要**标定**：直行 2 米量偏差，原地转 10 圈量角度误差，再改 diff_drive_controller 里的 wheel_radius_multiplier 和 wheel_separation_multiplier。
          标定好的里程计让 SLAM 少跳、地图少重影；再加一块 IMU 融合角速度，转向误差还能大幅下降。轮距要用实测值：轮胎和地面接触的是一片而不是一个点，有效轮距常常和尺子量的不一样。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>五、版本选择：JetPack 7.2 上该装什么</H2>
        <Table
          headers={["组合", "2026 年 11 月的状态", "适合谁"]}
          rows={[
            ["Humble + JetPack 6（Ubuntu 22.04）", "Humble 2027 年 5 月停止支持；Orin 上配 Humble 的 Isaac ROS 停在 3.2 版", "新项目不建议。但多数套件出厂镜像和很多在役机器人还是它，面试时说得出和 Jazzy 的差异就够了"],
            ["Jazzy + JetPack 7.2 + Isaac ROS 4.6（推荐）", "Jazzy 支持到 2029 年 5 月。ROS 官方仓库有 Ubuntu 24.04 arm64 的 Nav2、slam_toolbox、ros2_control 和 Gazebo Harmonic 安装包。Isaac ROS 4.6（2026-08-18）起正式支持 Orin + JetPack 7.2 + Jazzy", "你。所有组件都能用 apt 直接装，教程和问答最多"],
            ["Lyrical + JetPack 7.2 + Isaac ROS 5.0", "Lyrical 2026-05-22 发布、支持到 2031 年 5 月，但官方一级平台是 Ubuntu 26.04。Jetson 的 Ubuntu 24.04 上，ROS 官方仓库不提供 Lyrical，英伟达自建仓库只补了 Isaac ROS 需要的核心包，Nav2 不在清单里", "想用 Isaac ROS 5.0 新特性的人，比如它去掉了 NITROS，改用 ROS 原生的 GPU 缓冲区。动手前先用 apt-cache policy ros-lyrical-navigation2 查有没有包，没有就要自己从源码编"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
        <Text>
          Isaac ROS 版本变得很快：4.6 到 5.0 只隔了一个月，而且 JetPack 7.2 刚发布时 Isaac ROS 一栏写的还是「即将推出」。
          所以要按「JetPack → ROS 版本 → Isaac ROS 版本」的顺序一次锁定，写进 README，之后不要随手升级。另外，Isaac ROS 官方要求 128 GB 以上的 NVMe 固态硬盘，第 2 课买的硬盘如果小于这个数，要提前换。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>六、自己搭还是买套件</H2>
        <Table
          headers={["方式", "花费（2026 年标价）", "你能学到什么", "问题"]}
          rows={[
            ["自己搭差速车", "两个 JGB37-520 编码器电机，每个约 30–38.5 元；思岚 RPLIDAR C1 约 449 元（或乐动 LD19 约 498 元）；单片机板、电机驱动、电池和底板另需几百元（未逐项核对）；Jetson 已经有了", "单片机闭环、串口协议、硬件接口插件、标定：正是你的优势，也是岗位要求里写的", "机械和走线要花一两周，车不好看"],
            ["买带 Jetson 的套件", "亚博 ROSMASTER M1 的 Orin Nano Super 8GB 版 1,169.90 美元；微雪 UGV Rover 不含 Jetson 539.99 美元", "省掉机械，几天就能跑通建图和导航", "底层已经做好，最值钱的那部分被跳过了；出厂系统大多是 Humble，还要自己迁到 Jazzy"],
          ]}
          columnAlign={["left", "left", "left", "left"]}
        />
        <Text>
          你已经有 Jetson，建议自己搭。如果实在不想碰机械，可以买不含 Jetson 的底盘，但要重写单片机固件和硬件接口，这一步不能省。
          雷达选 RPLIDAR C1 就够：室内 12 米量程（白色物体）、每秒 5000 个点、典型 10 Hz 扫描，ROS2 驱动成熟。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>七、八周计划：每周做什么、做到什么程度算过关</H2>
        <Table
          headers={["周", "目标", "要做的事", "过关标准"]}
          rows={[
            ["第 1 周", "先在仿真里跑起来", "装 Jazzy；按实物尺寸写小车的 URDF；用 Gazebo Harmonic + gz_ros2_control + diff_drive_controller 搭仿真；键盘遥控。Gazebo 的图形界面比较吃资源，有一台装 Ubuntu 24.04 的电脑跑仿真会更顺", "ros2 control list_controllers 显示控制器为 active；仿真里能走能转；能画出 TF 树并说出每条边是谁发布的"],
            ["第 2 周", "仿真里建图和导航", "用 slam_toolbox 建图并保存；Nav2 加载地图导航；故意把 wheel_separation 改错 10%，观察会发生什么", "仿真里连发 10 个目标点，至少 9 个到达；能解释改错参数之后的现象"],
            ["第 3 周", "单片机底层", "定时器编码器模式读计数；PWM 驱动电机；100 Hz 速度 PID；串口协议（帧头、长度、序号、CRC）；200 ms 看门狗", "画出阶跃响应曲线，记下上升时间、超调和稳态误差（建议小于 5%）；拔掉串口线 200 ms 内停车；统计丢帧率"],
            ["第 4 周", "硬件接口插件 + 标定", "用 C++ 写 ros2_control 的 SystemInterface，控制器参数和仿真共用同一份；做直行 2 米和原地转 10 圈的标定", "同一个 launch 文件能切换仿真和实车；标定前后的误差都有记录（建议目标：直行 2 米偏差小于 2 cm，转 10 圈小于 10°）"],
            ["第 5 周", "雷达和实车建图", "装雷达驱动；在 URDF 里量准雷达的位置和朝向；在家里建图；可选：加 IMU，用 robot_localization 融合", "墙面没有重影，绕一圈回到起点能闭环；有标定前后两张地图的对比"],
            ["第 6 周", "实车导航", "调车身轮廓（footprint）、膨胀半径和速度上限；对比 MPPI 和 RPP 两种局部控制器；打开碰撞监视器", "跨房间 10 个目标至少 8 个成功；每次失败都记下原因"],
            ["第 7 周", "接上第 2 课", "把 YOLO 检测包成 ROS2 节点，发布 vision_msgs/Detection2DArray；看到人就减速停车；对照试一次 Isaac ROS 的 YOLOv8 节点；用 jtop 看 Nav2 和检测同时跑时的 CPU、GPU、内存", "给出「看到人到轮子停下」的延迟分解（对照第八节的预算）；8 GB 内存里能同时跑稳，记下余量"],
            ["第 8 周", "做成作品 + 加分项", "写 README、录视频、附 rosbag 样本。加分项二选一：装 PREEMPT_RT 内核，用 cyclictest 对比调度抖动；或者把底层换成 micro-ROS 做对照", "别人照着 README 能在仿真里复现；你能在 3 分钟内讲清分层、标定和延迟数据"],
          ]}
          columnAlign={["left", "left", "left", "left"]}
        />
        <Callout tone="info" title="为什么先仿真、后实车">
          ros2_control 的设计让同一套控制器既能接仿真，也能接实车，换的只是硬件接口插件。先在仿真里把 URDF、TF、建图、导航跑通，实车出问题时就只剩两个嫌疑：你的底层和你的标定。
          第 2 周故意改错参数，是为了提前认识这些故障的样子，实车上看到同样的现象就知道往哪查。
        </Callout>
      </Stack>

      <Stack gap={12}>
        <H2>八、从看到障碍到轮子停：延迟预算</H2>
        <Table
          headers={["环节", "最坏情况", "依据"]}
          rows={[
            ["雷达转完一圈", "100 ms", "RPLIDAR C1 典型 10 Hz"],
            ["ROS2 传输", "约 2 ms", "同一台机器上的估计值"],
            ["Nav2 局部控制器等到下一个周期", "50 ms", "默认 20 Hz"],
            ["串口到单片机", "约 5 ms", "估计值，取决于波特率和帧长"],
            ["单片机速度环等到下一个周期", "10 ms", "100 Hz"],
            ["合计", "约 167 ms", "0.5 m/s 下车已经走了约 8 cm，还没算刹车距离"],
          ]}
          columnAlign={["left", "right", "left"]}
        />
        <Text>
          换成摄像头这条路：等一帧 33 ms，加上第 2 课实测的端到端约 9 ms，其余环节相同，合计约 109 ms，约 5.5 cm。两条路都没有快到可以随便开。
          由此可以得出分工：**防撞的最后一道防线靠雷达和 Nav2 的碰撞监视器**（它可以绕过规划直接限速或停车），检测模型负责「看到人就减速」这类需要理解画面的行为。
          这张表里有一半是估计值，第 7 周要实测，实测出来的表才是作品的内容。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>九、出了问题怎么查：最常见的八种现象</H2>
        <Table
          headers={["现象", "最可能的原因", "怎么查、怎么改"]}
          rows={[
            ["雷达有数据，RViz 里却看不到", "QoS 不兼容：雷达驱动通常用尽力而为，订阅端要求可靠传输；或者 RViz 的固定坐标系设错了", "ros2 topic info -v 看两端的 QoS；RViz 里改成 Best Effort"],
            ["Nav2 报 TF 超时、找不到 map 或 odom", "TF 树断了，或者时间戳不同步", "用 tf2_tools 画出 TF 树；检查硬件接口发布的时间戳"],
            ["遥控时有速度指令，车却不动", "消息类型不匹配：Jazzy 的 diff_drive_controller 订阅带时间戳的 TwistStamped，很多遥控工具默认发不带时间戳的 Twist", "ros2 topic info 看两端的类型；让遥控节点改发 TwistStamped"],
            ["原地转圈时，地图上的激光点抹成一片", "轮距参数不准，转向里程计误差大；或者 URDF 里雷达的位置量错了", "做原地转 10 圈的标定；核对雷达安装位置；加 IMU 融合"],
            ["车走起来抖动、左右摇摆", "PID 太猛，或者测速频率太高、量化噪声大", "先看阶跃响应，从小到大调 P 和 I；降低测速频率或加滤波"],
            ["两台电脑之间收不到话题", "DDS 靠组播发现对方，部分 Wi-Fi 路由器会拦组播；或者 ROS_DOMAIN_ID 不一致", "先用网线或同一路由器测；统一 ROS_DOMAIN_ID；必要时改用 Fast DDS 的发现服务器"],
            ["装上 Isaac ROS 后磁盘或内存不够", "官方要求 128 GB 以上的 NVMe；8 GB 内存还要分给检测和 Nav2", "换大硬盘；关掉图形桌面；只启动需要的节点"],
            ["Jetson 上的进程崩了，车还在跑", "只依赖 cmd_vel_timeout，单片机没有自己的看门狗", "在单片机里加 200 ms 看门狗，并用拔线测试验证"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
      </Stack>

      <Stack gap={12}>
        <H2>十、这个项目在求职时能换来什么</H2>
        <Text>下面是 2026 年猎聘上三个上海岗位的要求，和项目里哪几周对得上：</Text>
        <Table
          headers={["岗位（标价）", "要求里的关键词", "对应项目的哪部分"]}
          rows={[
            ["嵌入式软件开发工程师（应用层/ROS），35–45k，本科、3–5 年", "轮式底盘运动控制（电机控制、里程计融合、安全监控）；基于 ROS2 构建硬件抽象层；TensorRT 部署；Jetson 经验", "第 3、4、7 周，加上第 2 课"],
            ["资深 ROS2 机器人系统工程师，30–50k·15 薪，统招本科、5–10 年", "Nav2、SLAM、ros2_control、RT-Linux、DDS/QoS 调优、定位漂移和运动抖动排查", "第 2、5、6、8 周（入门程度）"],
            ["上海人工智能实验室嵌入式软件工程师（具身智能方向），20–40k·15 薪，硕士（特别优秀可放宽到本科）", "RTOS、STM32、CAN/SPI/UART、FOC 电机控制、ROS2 加分、Jetson 和 TensorRT 部署加分", "第 3 周，加上第 2 课"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
        <Text>
          三份要求的共同点是 C/C++、RTOS 或嵌入式 Linux、通信总线、ROS2、Jetson 部署。前三项你已经有，缺的主要是 ROS2 和电机控制，这个项目补的正是这两块。
          这些只是个别岗位的标价区间，不代表普遍水平；资深岗要的是量产经验，这个项目能让你说清这些词，但替代不了五年经历。
          简历可以这样写：「从零搭建差速移动机器人：STM32 速度闭环、自研串口协议、ros2_control 硬件接口；标定后直行 2 米偏差 X cm；Nav2 跨房间导航成功率 Y/10；接入视觉检测后停车延迟 Z ms」，每个字母都是你自己测出来的数。
        </Text>
      </Stack>

      <Stack gap={12}>
        <H2>十一、这会怎样改变你的决策</H2>
        <Table
          headers={["场景", "不知道的时候", "知道之后"]}
          rows={[
            ["装哪个版本", "跟着套件或老教程装 Humble", "JetPack 7.2 上用 Jazzy + Isaac ROS 4.6，全部 apt 安装；Humble 半年后停止支持，Lyrical 在 Jetson 上要自己编 Nav2"],
            ["买套件还是自己搭", "买现成套件最快", "你已有 Jetson，自己搭底层：单片机闭环、串口协议、硬件接口正是你和纯软件背景的人拉开差距的地方，也是岗位要求里写的"],
            ["控制频率怎么定", "越快越好，PID 跑 1 kHz", "由编码器分辨率决定。1320 个计数每圈、0.3 m/s 时，1 ms 测一次误差 ±52%，100 Hz 才合适"],
            ["安全怎么做", "指望 Nav2 和 cmd_vel_timeout", "最后一道刹车放在单片机看门狗；防撞靠雷达和碰撞监视器，视觉检测负责需要理解画面的行为"],
          ]}
          columnAlign={["left", "left", "left"]}
        />
        <Callout tone="neutral" title="这些知识的边界">
          差速小车是机器人里最简单的结构。人形和四足机器人需要 FOC 电机控制、EtherCAT 总线、强化学习策略部署，深度远超这个项目；它证明的是你能把感知、导航和底层控制集成成一台能跑的机器，而不是你精通控制理论。
          文中的延迟预算有一部分是估计值，标定目标是建议值；价格、Isaac ROS 版本在 2026 年变得很快，动手前再查一次。
        </Callout>
      </Stack>

      <Divider />

      <Stack gap={16}>
        <H2>记住这三句就够了</H2>
        <KeyPoint
          n={1}
          title="回路按快慢分层，快的、要准时的放单片机"
          body="电机闭环和看门狗在单片机；ros2_control 100 Hz、Nav2 20 Hz、雷达 10 Hz 在 Jetson。控制频率由编码器分辨率决定，不是越快越好。"
        />
        <KeyPoint
          n={2}
          title="里程计一定会漂，地图负责把它拉回来"
          body="odom→base_link 由里程计发布，平滑但会漂；map→odom 由 SLAM 发布，准但会跳。左右轮径差 1%，走 10 米就偏 2.4 米，所以一定要标定。"
        />
        <KeyPoint
          n={3}
          title="先锁版本，先定刹车"
          body="JetPack 7.2 上用 Jazzy + Isaac ROS 4.6，按 JetPack、ROS、Isaac ROS 的顺序锁定。最后一道刹车放在单片机；防撞靠雷达，视觉负责语义行为。"
        />
      </Stack>

      <Card>
        <CardHeader trailing={<Text size="small" tone="tertiary">5 题</Text>}>
          自测：想好了再展开答案
        </CardHeader>
        <CardBody>
          <Stack gap={12}>
            <Quiz
              n={1}
              question="编码器 7 线、四倍频、减速比 50，轮径 80 mm。车速 0.2 m/s，速度环 100 Hz，用「数一个周期里的计数」测速。每圈多少个计数？每个周期大约来几个？测速误差多大？想把误差减半该怎么办？"
              answer="每圈 7 × 4 × 50 = 1400 个计数。轮子周长 π × 0.08 ≈ 0.251 m，每个计数约 0.18 mm。10 ms 走 2 mm，约 11 个计数，±1 个计数就是约 ±9%。减半的办法：把测速窗口拉长到 20 ms（误差约 ±4.5%，代价是反应慢一点），或者改测两个脉冲之间的时间，或者换更高线数的编码器。不该做的是把频率调得更高。"
            />
            <Divider />
            <Quiz
              n={2}
              question="小车直行时地图很正常，但原地转圈时，RViz 里的激光点在地图上抹成一片扇形。最可能是什么原因？怎么改？"
              answer="转向里程计不准，最常见的是 wheel_separation 和实际有效轮距不一致（轮胎和地面接触的是一片，有效轮距常常和尺子量的不同）。做原地转 10 圈的测试，按实际转角和里程计角度的比例改 wheel_separation_multiplier；再加 IMU，用 robot_localization 融合角速度。还要核对 URDF 里雷达的位置：雷达离旋转中心的偏移量错了，原地转时也会抹开。"
            />
            <Divider />
            <Quiz
              n={3}
              question="小车以 0.5 m/s 行驶时，Jetson 上的 ROS 进程整个崩了。如果只靠 diff_drive_controller 的 cmd_vel_timeout，会发生什么？"
              answer="什么也不会发生，车会一直开下去。cmd_vel_timeout 是 diff_drive_controller 的功能，跑在 Jetson 上，进程崩了它也停止工作了，没有人再发停车指令。单片机如果没有自己的看门狗，会一直执行最后一次收到的转速，直到撞上东西。所以单片机必须有独立的看门狗，比如 200 ms 收不到新帧就停车，0.5 m/s 下约滑出 10 cm。第 3 周用拔掉串口线来验证它。"
            />
            <Divider />
            <Quiz
              n={4}
              question="朋友推荐的套件出厂镜像是 JetPack 6 + Humble，而你的 Jetson 已经刷了 JetPack 7.2。该怎么办？"
              answer="不要为了套件退回 JetPack 6：Humble 2027 年 5 月停止支持，Orin 上配 Humble 的 Isaac ROS 停在 3.2 版。保持 JetPack 7.2 + Jazzy，把套件的 ROS 包在 Jazzy 下重新编译。迁移时会遇到一些接口和参数变化，比如 diff_drive_controller 改用带时间戳的速度指令。这段迁移经历本身也值得写进 README：在役机器人大量还是 Humble，面试时讲得出差异是加分项。"
            />
            <Divider />
            <Quiz
              n={5}
              question="为什么不把电机 PID 直接写在 Jetson 的 ROS2 节点里跑 1 kHz，省掉单片机？"
              answer="有三个原因。一是准时性：Jetson 的默认内核不保证准时，调度抖动加上 USB 串口延迟，会让 1 ms 的周期忽长忽短，PID 的 I 项和 D 项都会被打乱。二是分辨率：这台车 1 ms 里只有约 2 个计数，测速误差 ±52%，频率越高反而越差。三是安全：Jetson 死机时电机没人管。正确的分工是单片机做电机闭环和看门狗，Jetson 做 100 Hz 的底盘控制和更慢的规划。"
            />
          </Stack>
        </CardBody>
      </Card>

      <Stack gap={8}>
        <H3>想继续深挖的话</H3>
        <Text tone="secondary">
          第一手资料：ros2_control 官方文档里的 DiffBot 示例（example_2），以及 diff_drive_controller 的参数说明；Nav2 文档的 First-Time Robot Setup Guide，从 URDF、TF、里程计、传感器到车身轮廓一步步讲；
          Isaac ROS 4.6 的入门指南；TurtleBot 3 的 e-Manual。Articulated Robotics（Josh Newans）的「从零造一台 ROS2 移动机器人」视频系列，和本课的自搭路线几乎一样。
          想弄懂里程计误差和 SLAM 背后的概率原理，可以读《Probabilistic Robotics》的运动模型和 SLAM 章节。下一步可以接候选题目里的「机器人控制入门」，把 PID、实时性和 FOC 讲透。
        </Text>
        <Text size="small" style={{ color: theme.text.quaternary }}>
          本课事实于 2026-11-11 通过网络检索核对，来源包括 ROS 2 Lyrical 与 Jazzy 发布公告、endoflife.date、Isaac ROS 4.6 与 5.0 的发布说明和入门指南、英伟达开发者论坛、JetPack 7.2 与 Jetson Linux r39.2 发布说明、
          Holoscan 的 JetPack 优化指南、ros2_control 与 diff_drive_controller 的 Jazzy 文档和参数文件、Nav2 Jazzy 文档、Gazebo 官方安装文档、micro-ROS 的 GitHub 仓库、思岚 RPLIDAR C1 规格书、Dreaming of Robots 2026 年 10 月的套件对比、
          淘宝 2026 年标价、猎聘 2026 年岗位；编码器测速、里程计漂移和延迟预算为本地计算。
        </Text>
      </Stack>
    </Stack>
  );
}

const LESSONS = [
  {
    n: 1,
    date: "2026-11-10",
    category: "职业 · 劳动法 · 决策",
    topic: "离职补偿：N、N+1、2N，个税、失业金与竞业限制",
    takeaway: "法定底线是 N，N+X 是谈出来的；协议措辞决定失业金和免税；要不要争 2N 用期望值算",
  },
  {
    n: 2,
    date: "2026-11-11",
    category: "职业转型 · 端侧 AI · 实战",
    topic: "在 Jetson 上部署量化 YOLO：TensorRT、FP16 与 INT8、六周计划与验收标准",
    takeaway: "量化是给每层定一把 256 格的尺子，离群值会让尺子变粗；Jetson 上 FP16 是默认、INT8 按需，直接学显式量化；性能数字先问功耗模式、锁频、含不含前后处理、引擎在哪构建",
  },
  {
    n: 3,
    date: "2026-11-11",
    category: "职业转型 · 机器人 · 实战",
    topic: "转型项目二：ROS2 小车，控制回路分层、里程计与地图、版本选择、八周计划",
    takeaway: "快的回路放单片机、慢的放 Jetson，控制频率由编码器分辨率决定；里程计会漂、地图拉回来，必须标定；JetPack 7.2 上用 Jazzy + Isaac ROS 4.6，最后一道刹车放单片机看门狗",
  },
];

const LATEST = LESSONS[LESSONS.length - 1].n;

function LessonBody({ n }: { n: number }) {
  if (n === 1) return <Lesson1 />;
  if (n === 2) return <Lesson2 />;
  return <Lesson3 />;
}

export default function CareerTransition() {
  const [n, setN] = useCanvasState("selectedLesson", LATEST);

  return (
    <Stack gap={24} style={{ padding: 28, maxWidth: 940 }}>
      <Row gap={10} align="center" wrap>
        <Text weight="semibold" tone="secondary">
          职业转型课
        </Text>
        {LESSONS.map((lesson) => (
          <Pill key={lesson.n} active={n === lesson.n} onClick={() => setN(lesson.n)}>
            {`第 ${lesson.n} 课 · ${lesson.topic}`}
          </Pill>
        ))}
      </Row>

      <LessonBody n={n} />

      <Divider />

      <Stack gap={10}>
        <H2>学习记录</H2>
        <Table
          headers={["课", "日期", "分类", "主题", "一句话要点"]}
          rows={LESSONS.map((lesson) => [String(lesson.n), lesson.date, lesson.category, lesson.topic, lesson.takeaway])}
          columnAlign={["right", "left", "left", "left", "left"]}
          rowTone={LESSONS.map(() => "success" as const)}
        />
        <Text size="small" tone="tertiary">
          围绕离开诺基亚之后的转型：劳动法与离职决策、端侧 AI、机器人、AI 基础设施。每课都落到会改变的决策上。点上方的标签切换查看。
        </Text>
      </Stack>
    </Stack>
  );
}
