# 业务故事

> 业务示例 · 非真实凭证

## 故事列表与分支

- **银行借款约定**
  - 银行放款到账 \(bank\-borrowing\.receipt\)
  - 银行借款约定 · 自动推导流程 \(structural:2666b151\-7b5a\-4455\-a75e\-caaa0343f321\)
- **临时银行借款约定**
  - 销售逾期后的临时融资与清偿 \(bridge\-financing\)
  - 同一银行临时放款 \(bridge\-financing\.draw\)
- **整批设备销售约定**
  - 客户清偿销售欠款 \(bridge\-financing\.arrears\)
  - 整批设备交付与客户验收 \(equipment\-sales\.accepted\-delivery\)
  - 客户一次足额回款 \(full\-payment\)
  - 客户到期零回款的催款与对账 \(no\-payment\)
  - 客户到期仅回款四十万元 \(partial\-payment\)
  - 客户到期前分两笔付清 \(split\-payment\)
- **原料赊购约定**
  - 以临时放款清偿原料款 \(bridge\-financing\.materials\)
  - 原料验收入库并确认应付 \(materials\-procurement\.credit\-purchase\)
- **薪酬约定**
  - 原料结清后支付工资 \(bridge\-financing\.payroll\)
  - 凭工时核定直接工资应付 \(payroll\-agreement\.accrue\)
- **利润分配约定**
  - 原贷款未到期，按决议支付利润分配 \(debt\-and\-dividend\)
  - 原贷款到期且资金不足，留存全部利润 \(debt\-and\-dividend\.debt\-due\)
  - 原贷款未到期但无分配决议，留存全部利润 \(debt\-and\-dividend\.no\-resolution\)
- **设备采购约定**
  - 设备验收后现付 \(equipment\-procurement\.cash\-purchase\)
- **股东出资约定**
  - 股东出资到账 \(equity\-funding\.receipt\)
- **财务核算**
  - 财务核算 \(financial\-accounting\.handoff\)
- **内部生产任务约定**
  - 整批领料、工时核薪与完工入库 \(production\-task\-agreement\.batch\)

## 银行借款约定

<a id="story-bank-borrowing.receipt"></a>

### 银行放款到账

**端到端旅程** [从筹资到整批设备销售验收](journeys.md#journey-capital-to-delivery-step-4) · [原料入库、生产成本与工资应付](journeys.md#journey-production-management.cost-to-payroll-step-4) · [财务核算全程](journeys.md#journey-financial-accounting-step-4)

**业务目标**：逐步核对银行放款到账中的单据流转、经办责任与履约依据。

#### 1. 借款人签署《借款约定》

2026年6月2日 09:00 UTC\+08:00 · 借款人（远山制造） → 贷款人（贷款银行）

[`signLoanAgreement`](../delivery/release/openapi.json#/paths/~1loan-agreements/post) · `ev:sign-loan-agreement`

远山制造与银行签署《借款约定》。

##### 借款约定

- 计息：否
- 约定本金（分）：50000000
- 发生时间：2026年6月2日 09:00 UTC\+08:00

> **协同待办**：待借款人接续银行放款请求。

#### 2. 借款人发出《银行放款请求》

2026年6月2日 09:30 UTC\+08:00 · 借款人（远山制造） → 贷款人（贷款银行）

[`requestDrawdownRequest`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request/post) · `ev:request-drawdown-request`

- **承接第 1 步**：借款人签署《借款约定》

远山制造向银行发出《银行放款请求》。

##### 银行放款请求

- 发起时间：2026年6月2日 09:30 UTC\+08:00
- 截止时间：2026年6月2日 17:00 UTC\+08:00
- 应放本金（分）：50000000（引自《借款约定》）

> **协同待办**：待贷款人于2026年6月2日 17:00 UTC\+08:00前接续放款到账确认。

#### 3. 贷款人确认《放款到账确认》

2026年6月2日 10:00 UTC\+08:00 · 贷款人（贷款银行） → 借款人（远山制造）

[`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit`

- **承接第 2 步**：借款人发出《银行放款请求》

银行凭账户入账流水确认放款到账。

##### 放款到账确认

- 入账流水号：SIM\-LOAN\-001
- 贷款实收（分）：50000000
- 贷款实际到账时刻：2026年6月2日 10:00 UTC\+08:00

### 银行借款约定 · 自动推导流程

**业务目标**：逐步核对银行借款约定 · 自动推导流程中的单据流转、经办责任与履约依据。

#### 1. 借款人签署《借款约定》

未设演练时点 · 借款人（远山制造） → 贷款人（贷款银行）

借款人签署《借款约定》。此步骤由现有业务关系推导，等待补充故事示例。

##### 借款约定

> **协同待办**：待接续银行放款请求、本金偿还请求，责任方待明确。

#### 2. 借款人发起《银行放款请求》

未设演练时点 · 借款人（远山制造）

- **承接第 1 步**：借款人签署《借款约定》

借款人发起《银行放款请求》。依据 《借款约定》 与本步的关系。此步骤由现有业务关系推导，等待补充故事示例。

##### 银行放款请求

> **协同待办**：待贷款人接续放款到账确认。

#### 3. 贷款人确认《放款到账确认》

未设演练时点 · 贷款人（贷款银行）

- **承接第 2 步**：借款人发起《银行放款请求》

贷款人确认《放款到账确认》。依据 《银行放款请求》 与本步的关系。此步骤由现有业务关系推导，等待补充故事示例。

##### 放款到账确认

> **协同待办**：待贷款人接续本金偿还请求。

#### 4. 贷款人发起《本金偿还请求》

未设演练时点 · 贷款人（贷款银行）

- **承接第 1 步**：借款人签署《借款约定》
- **承接第 3 步**：贷款人确认《放款到账确认》

贷款人发起《本金偿还请求》。依据 《借款约定》、《放款到账确认》 与本步的关系。此步骤由现有业务关系推导，等待补充故事示例。

##### 本金偿还请求

> **协同待办**：待借款人接续本金偿还确认。

#### 5. 借款人确认《本金偿还确认》

未设演练时点 · 借款人（远山制造）

- **承接第 4 步**：贷款人发起《本金偿还请求》

借款人确认《本金偿还确认》。依据 《本金偿还请求》 与本步的关系。此步骤由现有业务关系推导，等待补充故事示例。

##### 本金偿还确认

## 临时银行借款约定

<a id="story-bridge-financing"></a>

### 销售逾期后的临时融资与清偿

**业务目标**：逐步核对销售逾期后的临时融资与清偿中的单据流转、经办责任与履约依据。

#### 1. 临时贷款银行请款《临时本金偿还请求》

2026年7月23日 10:05 UTC\+08:00 · 临时贷款银行（贷款银行）

[`requestTemporaryRepay`](../delivery/release/openapi.json#/paths/~1temporary-loan-termses~1%7BcontractId%7D~1temporary-repays/post) · `ev:request-temporary-repay`


贷款银行凭临时借款到账确认请求归还本金。

##### 临时本金偿还请求

- 发起时间：2026年7月23日 10:05 UTC\+08:00
- 截止时间：2026年7月23日 17:00 UTC\+08:00
- 待还本金（分）：20000000（引自《临时借款协议》）

> **协同待办**：待临时借款方于2026年7月23日 17:00 UTC\+08:00前接续临时本金实付确认。

#### 2. 临时借款方归还《临时本金实付确认》

2026年7月23日 10:10 UTC\+08:00 · 临时借款方（远山制造）

[`confirmTemporaryRepaid`](../delivery/release/openapi.json#/paths/~1temporary-repays~1%7BtemporaryRepayId%7D~1confirmation/post) · `ev:confirm-temporary-repaid`

- **承接第 1 步**：临时贷款银行请款《临时本金偿还请求》

远山制造用客户补款归还临时借款本金。

##### 临时本金实付确认

- 实还本金（分）：20000000
- 发生时间：2026年7月23日 10:10 UTC\+08:00
- 扣账流水号：SIM\-BRIDGE\-REPAY
- 还本后现金（分）：40000000（按「偿还后现金」自动核算）

<a id="story-bridge-financing.draw"></a>

### 同一银行临时放款

**业务目标**：逐步核对同一银行临时放款中的单据流转、经办责任与履约依据。

#### 1. 临时借款方签署《临时借款协议》

2026年7月8日 10:05 UTC\+08:00 · 临时借款方（远山制造）

[`signTemporaryLoanTerms`](../delivery/release/openapi.json#/paths/~1temporary-loan-termses/post) · `ev:sign-temporary-loan-terms`


远山制造凭到期资金缺口与原贷款银行另签临时借款。

##### 临时借款协议

- 临时借款本金（分）：20000000
- 发生时间：2026年7月8日 10:05 UTC\+08:00

> **协同待办**：待临时借款方接续临时放款请求。

#### 2. 临时借款方申请《临时放款请求》

2026年7月8日 10:06 UTC\+08:00 · 临时借款方（远山制造）

[`requestTemporaryDraw`](../delivery/release/openapi.json#/paths/~1temporary-loan-termses~1%7BcontractId%7D~1temporary-draws/post) · `ev:request-temporary-draw`

- **承接第 1 步**：临时借款方签署《临时借款协议》

远山制造凭《临时借款协议》申请放款。

##### 临时放款请求

- 发起时间：2026年7月8日 10:06 UTC\+08:00
- 截止时间：2026年7月8日 11:00 UTC\+08:00
- 应放本金（分）：20000000（引自《临时借款协议》）

> **协同待办**：待临时贷款银行于2026年7月8日 11:00 UTC\+08:00前接续临时放款到账确认。

#### 3. 临时贷款银行确认到账《临时放款到账确认》

2026年7月8日 10:10 UTC\+08:00 · 临时贷款银行（贷款银行）

[`confirmTemporaryCredit`](../delivery/release/openapi.json#/paths/~1temporary-draws~1%7BtemporaryDrawId%7D~1confirmation/post) · `ev:confirm-temporary-credit`

- **承接第 2 步**：临时借款方申请《临时放款请求》

贷款银行确认临时本金已经到账。

##### 临时放款到账确认

- 实收本金（分）：20000000
- 发生时间：2026年7月8日 10:10 UTC\+08:00
- 入账流水号：SIM\-BRIDGE\-CREDIT
- 放款后现金（分）：80000000（按「临时放款后现金」自动核算）

## 整批设备销售约定

<a id="story-bridge-financing.arrears"></a>

### 客户清偿销售欠款

**业务目标**：逐步核对客户清偿销售欠款中的单据流转、经办责任与履约依据。

#### 1. 销售方催收《逾期欠款清偿请求》

2026年7月8日 10:40 UTC\+08:00 · 销售方（远山制造）

[`requestSalesArrearsRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-arrears-requests/post) · `ev:request-sales-arrears-request`


远山制造凭到期欠款另发清偿请求。

##### 逾期欠款清偿请求

- 发起时间：2026年7月8日 10:40 UTC\+08:00
- 截止时间：2026年7月23日 10:00 UTC\+08:00
- 原欠款（分）：60000000（引自《到期回款核对确认》）

> **协同待办**：待购买方于2026年7月23日 10:00 UTC\+08:00前接续逾期欠款到账确认。

#### 2. 购买方确认到账《逾期欠款到账确认》

2026年7月23日 10:00 UTC\+08:00 · 购买方（客户）

[`confirmSalesArrearsCredit`](../delivery/release/openapi.json#/paths/~1sales-arrears-requests~1%7BsalesArrearsRequestId%7D~1confirmation/post) · `ev:confirm-sales-arrears-credit`

- **承接第 1 步**：销售方催收《逾期欠款清偿请求》

客户凭银行流水确认欠款已全额到账。

##### 逾期欠款到账确认

- 实收（分）：60000000
- 发生时间：2026年7月23日 10:00 UTC\+08:00
- 入账流水号：SIM\-BRIDGE\-ARREARS
- 收回欠款后现金（分）：60000000（按「补款到账后现金」自动核算）

<a id="story-equipment-sales.accepted-delivery"></a>

### 整批设备交付与客户验收

**端到端旅程** [从筹资到整批设备销售验收](journeys.md#journey-capital-to-delivery-step-51) · [财务核算全程](journeys.md#journey-financial-accounting-step-103)

**业务目标**：逐步核对整批设备交付与客户验收中的单据流转、经办责任与履约依据。

#### 1. 销售方签署《整批设备销售协议》

2026年6月18日 09:00 UTC\+08:00 · 销售方（远山制造） → 购买方（客户）

[`signEquipmentSalesTerms`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses/post) · `ev:sign-equipment-sales-terms`

远山制造与客户签署《整批设备销售协议》。

##### 整批设备销售协议

- 合同总价（分）：100000000
- 发生时间：2026年6月18日 09:00 UTC\+08:00

> **协同待办**：待接续整批设备交付请求、客户验收请求、客户合格验收确认，责任方待明确。

#### 2. 购买方请求《整批设备交付请求》

2026年6月20日 08:30 UTC\+08:00 · 购买方（客户） → 销售方（远山制造）

[`requestEquipmentSalesDeliveryRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-delivery-request/post) · `ev:request-equipment-sales-delivery-request`

- **承接第 1 步**：销售方签署《整批设备销售协议》

客户按销售协议请求交付整批设备。

##### 整批设备交付请求

- 发起时间：2026年6月20日 08:30 UTC\+08:00
- 截止时间：2026年6月20日 17:00 UTC\+08:00

> **协同待办**：待销售方于2026年6月20日 17:00 UTC\+08:00前接续整批设备交付确认。

#### 3. 销售方交付《整批设备交付确认》

2026年6月20日 09:00 UTC\+08:00 · 销售方（远山制造） → 购买方（客户）

[`confirmEquipmentSalesDelivery`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-delivery-request~1confirmation/post) · `ev:confirm-equipment-sales-delivery`

- **承接第 2 步**：购买方请求《整批设备交付请求》

远山制造凭《完工入库确认》向客户交付一批设备。

##### 整批设备交付确认

- 交付批数：1
- 发生时间：2026年6月20日 09:00 UTC\+08:00
- 本批完工入库批数：1（引自《完工入库确认》）
- 交付后成品余量（批）：0（按「交付后成品余量」自动核算）

> **协同待办**：待接续客户验收请求、客户合格验收确认，责任方待明确。

#### 4. 销售方提请验收《客户验收请求》

2026年6月20日 09:15 UTC\+08:00 · 销售方（远山制造） → 购买方（客户）

[`requestEquipmentSalesAcceptanceRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-acceptance-request/post) · `ev:request-equipment-sales-acceptance-request`

- **承接第 1 步**：销售方签署《整批设备销售协议》
- **承接第 3 步**：销售方交付《整批设备交付确认》

远山制造凭《整批设备交付确认》请客户验收。

##### 客户验收请求

- 发起时间：2026年6月20日 09:15 UTC\+08:00
- 截止时间：2026年6月20日 17:00 UTC\+08:00

> **协同待办**：待购买方于2026年6月20日 17:00 UTC\+08:00前接续客户合格验收确认。

#### 5. 购买方验收《客户合格验收确认》

2026年6月20日 10:00 UTC\+08:00 · 购买方（客户） → 销售方（远山制造）

[`confirmEquipmentSalesAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-acceptance-request~1confirmation/post) · `ev:confirm-equipment-sales-acceptance`

- **承接第 1 步**：销售方签署《整批设备销售协议》
- **承接第 3 步**：销售方交付《整批设备交付确认》
- **承接第 4 步**：销售方提请验收《客户验收请求》

客户签发《客户合格验收确认》，完成整批设备验收。

##### 客户合格验收确认（扮演：验收及结转依据）

- 客户验收合格：是
- 发生时间：2026年6月20日 10:00 UTC\+08:00
- 本笔合同价（分）：100000000（引自《整批设备销售协议》）
- 结转成本（分）：80000000（按「验收结转成本」自动核算）
- 本批完工成本（分）：80000000（引自《完工入库确认》）
- 销售利润（分）：20000000（按「验收确认销售利润」自动核算）
- 确认收入（分）：100000000（按「验收确认收入」自动核算）

<a id="story-full-payment"></a>

### 客户一次足额回款

**业务目标**：逐步核对客户一次足额回款中的单据流转、经办责任与履约依据。

#### 1. 销售方请款《销售回款请求》

2026年6月20日 11:00 UTC\+08:00 · 销售方（远山制造）

[`requestSalesPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request/post) · `ev:request-sales-payment-request`


远山制造凭《客户合格验收确认》发出回款请求。

##### 销售回款请求

- 发起时间：2026年6月20日 11:00 UTC\+08:00
- 截止时间：2026年7月8日 10:00 UTC\+08:00
- 验收应收（分）：100000000（引自《客户合格验收确认》）

> **协同待办**：待购买方于2026年7月8日 10:00 UTC\+08:00前接续客户回款到账确认、到期回款核对确认。

#### 2. 购买方确认到账《客户回款到账确认》

2026年7月8日 10:00 UTC\+08:00 · 购买方（客户）

[`confirmSalesPaymentCredit`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-credits/post) · `ev:confirm-sales-payment-credit`

- **承接第 1 步**：销售方请款《销售回款请求》

客户凭银行流水确认本笔价款足额到账。

##### 客户回款到账确认（扮演：银行到账依据）

- 银行流水号：SIM\-FULL\-001
- 实收款（分）：100000000
- 发生时间：2026年7月8日 10:00 UTC\+08:00

> **协同待办**：待购买方接续到期回款核对确认。

#### 3. 购买方核对《到期回款核对确认》

2026年7月8日 10:00 UTC\+08:00 · 购买方（客户）

[`confirmSalesPaymentDeadlineReview`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request~1confirmation/post) · `ev:confirm-sales-payment-deadline-review`

- **承接第 1 步**：销售方请款《销售回款请求》
- **承接第 2 步**：购买方确认到账《客户回款到账确认》

双方按截止时点核对到账及待付义务。

##### 到期回款核对确认（扮演：到期回款核对依据）

- 发生时间：2026年7月8日 10:00 UTC\+08:00
- 预计结余（分）：40000000（按「预计结余」自动核算）
- 现金可覆盖全部到期应付：是（按「到期应付现金覆盖检查」自动核算）
- 截止现金（分）：120000000（按「截止现金」自动核算）
- 截止实收（分）：100000000（按「截止实际回款汇总」自动核算）
- 到期应付合计（分）：80000000（按「到期应付合计」自动核算）
- 到期资金缺口（分）：0（按「到期资金缺口」自动核算）
- 原料应付（分）：60000000（引自《原料应付请求》）
- 设备付款后现金（分）：20000000（引自《设备付款凭证》）
- 未收应收（分）：0（按「到期应收余额」自动核算）
- 验收应收（分）：100000000（引自《销售回款请求》）
- 截止未足额违约：否（按「截止未足额违约」自动核算）
- 工资应付（分）：20000000（引自《直接工资应付请求》）

<a id="story-no-payment"></a>

### 客户到期零回款的催款与对账

**业务目标**：逐步核对客户到期零回款的催款与对账中的单据流转、经办责任与履约依据。

#### 1. 销售方催款《销售回款请求》

2026年6月20日 11:00 UTC\+08:00 · 销售方（远山制造） → 购买方（客户）

[`requestSalesPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request/post) · `ev:request-sales-payment-request`


远山制造凭《客户合格验收确认》向客户催款。

##### 销售回款请求

- 发起时间：2026年6月20日 11:00 UTC\+08:00
- 截止时间：2026年7月8日 10:00 UTC\+08:00
- 验收应收（分）：100000000（引自《客户合格验收确认》）

> **协同待办**：待购买方于2026年7月8日 10:00 UTC\+08:00前接续到期回款核对确认。

#### 2. 购买方核对《到期回款核对确认》

2026年7月8日 10:00 UTC\+08:00 · 购买方（客户） → 销售方（远山制造）

[`confirmSalesPaymentDeadlineReview`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request~1confirmation/post) · `ev:confirm-sales-payment-deadline-review`

- **承接第 1 步**：销售方催款《销售回款请求》

双方到期核对零到账、全额欠款和应付资金缺口。

##### 到期回款核对确认（扮演：到期回款核对依据）

- 发生时间：2026年7月8日 10:00 UTC\+08:00
- 预计结余（分）：0（按「预计结余」自动核算）
- 现金可覆盖全部到期应付：否（按「到期应付现金覆盖检查」自动核算）
- 截止现金（分）：20000000（按「截止现金」自动核算）
- 截止实收（分）：0（按「截止实际回款汇总」自动核算）
- 到期应付合计（分）：80000000（按「到期应付合计」自动核算）
- 到期资金缺口（分）：60000000（按「到期资金缺口」自动核算）
- 原料应付（分）：60000000（引自《原料应付请求》）
- 设备付款后现金（分）：20000000（引自《设备付款凭证》）
- 未收应收（分）：100000000（按「到期应收余额」自动核算）
- 验收应收（分）：100000000（引自《销售回款请求》）
- 截止未足额违约：是（按「截止未足额违约」自动核算）
- 工资应付（分）：20000000（引自《直接工资应付请求》）

<a id="story-partial-payment"></a>

### 客户到期仅回款四十万元

**端到端旅程** [财务核算全程](journeys.md#journey-financial-accounting-step-108)

**业务目标**：逐步核对客户到期仅回款四十万元中的单据流转、经办责任与履约依据。

#### 1. 销售方请款《销售回款请求》

2026年6月20日 11:00 UTC\+08:00 · 销售方（远山制造）

[`requestSalesPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request/post) · `ev:request-sales-payment-request`


远山制造凭《客户合格验收确认》发出回款请求。

##### 销售回款请求

- 发起时间：2026年6月20日 11:00 UTC\+08:00
- 截止时间：2026年7月8日 10:00 UTC\+08:00
- 验收应收（分）：100000000（引自《客户合格验收确认》）

> **协同待办**：待购买方于2026年7月8日 10:00 UTC\+08:00前接续客户回款到账确认、到期回款核对确认。

#### 2. 购买方确认到账《客户回款到账确认》

2026年7月1日 09:00 UTC\+08:00 · 购买方（客户）

[`confirmSalesPaymentCredit`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-credits/post) · `ev:confirm-sales-payment-credit`

- **承接第 1 步**：销售方请款《销售回款请求》

客户凭银行流水确认首笔回款到账。

##### 客户回款到账确认（扮演：银行到账依据）

- 银行流水号：SIM\-PARTIAL\-001
- 实收款（分）：40000000
- 发生时间：2026年7月1日 09:00 UTC\+08:00

> **协同待办**：待购买方接续到期回款核对确认。

#### 3. 购买方核对《到期回款核对确认》

2026年7月8日 10:00 UTC\+08:00 · 购买方（客户）

[`confirmSalesPaymentDeadlineReview`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request~1confirmation/post) · `ev:confirm-sales-payment-deadline-review`

- **承接第 1 步**：销售方请款《销售回款请求》
- **承接第 2 步**：购买方确认到账《客户回款到账确认》

双方到期核对客户尚有欠款及应付资金缺口。

##### 到期回款核对确认（扮演：到期回款核对依据）

- 发生时间：2026年7月8日 10:00 UTC\+08:00
- 预计结余（分）：0（按「预计结余」自动核算）
- 现金可覆盖全部到期应付：否（按「到期应付现金覆盖检查」自动核算）
- 截止现金（分）：60000000（按「截止现金」自动核算）
- 截止实收（分）：40000000（按「截止实际回款汇总」自动核算）
- 到期应付合计（分）：80000000（按「到期应付合计」自动核算）
- 到期资金缺口（分）：20000000（按「到期资金缺口」自动核算）
- 原料应付（分）：60000000（引自《原料应付请求》）
- 设备付款后现金（分）：20000000（引自《设备付款凭证》）
- 未收应收（分）：60000000（按「到期应收余额」自动核算）
- 验收应收（分）：100000000（引自《销售回款请求》）
- 截止未足额违约：是（按「截止未足额违约」自动核算）
- 工资应付（分）：20000000（引自《直接工资应付请求》）

<a id="story-split-payment"></a>

### 客户到期前分两笔付清

**业务目标**：逐步核对客户到期前分两笔付清中的单据流转、经办责任与履约依据。

#### 1. 销售方请款《销售回款请求》

2026年6月20日 11:00 UTC\+08:00 · 销售方（远山制造）

[`requestSalesPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request/post) · `ev:request-sales-payment-request`


远山制造凭《客户合格验收确认》发出回款请求。

##### 销售回款请求

- 发起时间：2026年6月20日 11:00 UTC\+08:00
- 截止时间：2026年7月8日 10:00 UTC\+08:00
- 验收应收（分）：100000000（引自《客户合格验收确认》）

> **协同待办**：待购买方于2026年7月8日 10:00 UTC\+08:00前接续客户回款到账确认、到期回款核对确认。

#### 2. 购买方确认到账《客户回款到账确认》

2026年7月1日 09:00 UTC\+08:00 · 购买方（客户）

[`confirmSalesPaymentCredit`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-credits/post) · `ev:confirm-sales-payment-credit`

- **承接第 1 步**：销售方请款《销售回款请求》

客户凭银行流水确认首笔回款到账。

##### 客户回款到账确认（扮演：银行到账依据）

- 银行流水号：SIM\-SPLIT\-001
- 实收款（分）：40000000
- 发生时间：2026年7月1日 09:00 UTC\+08:00

> **协同待办**：待购买方接续到期回款核对确认。

#### 3. 购买方确认到账《客户回款到账确认》

2026年7月7日 09:00 UTC\+08:00 · 购买方（客户）

[`confirmSalesPaymentCredit`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-credits/post) · `ev:confirm-sales-payment-credit`

- **承接第 1 步**：销售方请款《销售回款请求》

客户凭另一笔银行流水确认余款到账。

##### 客户回款到账确认（扮演：银行到账依据）

- 银行流水号：SIM\-SPLIT\-002
- 实收款（分）：60000000
- 发生时间：2026年7月7日 09:00 UTC\+08:00

> **协同待办**：待购买方接续到期回款核对确认。

#### 4. 购买方核对《到期回款核对确认》

2026年7月8日 10:00 UTC\+08:00 · 购买方（客户）

[`confirmSalesPaymentDeadlineReview`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request~1confirmation/post) · `ev:confirm-sales-payment-deadline-review`

- **承接第 1 步**：销售方请款《销售回款请求》
- **承接第 2 步**：购买方确认到账《客户回款到账确认》
- **承接第 3 步**：购买方确认到账《客户回款到账确认》

双方到期核对两笔入账及待付义务。

##### 到期回款核对确认（扮演：到期回款核对依据）

- 发生时间：2026年7月8日 10:00 UTC\+08:00
- 预计结余（分）：40000000（按「预计结余」自动核算）
- 现金可覆盖全部到期应付：是（按「到期应付现金覆盖检查」自动核算）
- 截止现金（分）：120000000（按「截止现金」自动核算）
- 截止实收（分）：100000000（按「截止实际回款汇总」自动核算）
- 到期应付合计（分）：80000000（按「到期应付合计」自动核算）
- 到期资金缺口（分）：0（按「到期资金缺口」自动核算）
- 原料应付（分）：60000000（引自《原料应付请求》）
- 设备付款后现金（分）：20000000（引自《设备付款凭证》）
- 未收应收（分）：0（按「到期应收余额」自动核算）
- 验收应收（分）：100000000（引自《销售回款请求》）
- 截止未足额违约：否（按「截止未足额违约」自动核算）
- 工资应付（分）：20000000（引自《直接工资应付请求》）

## 原料赊购约定

<a id="story-bridge-financing.materials"></a>

### 以临时放款清偿原料款

**业务目标**：逐步核对以临时放款清偿原料款中的单据流转、经办责任与履约依据。

#### 1. 原料采购方清偿《原料实际付款确认》

2026年7月8日 10:20 UTC\+08:00 · 原料采购方（远山制造）

[`confirmMaterialsPayment`](../delivery/release/openapi.json#/paths/~1materials-payables~1%7BmaterialsPayableId%7D~1confirmation/post) · `ev:confirm-materials-payment`


远山制造凭临时放款到账确认支付原料款。

##### 原料实际付款确认

- 银行付款回执号：SIM\-BRIDGE\-MATERIALS
- 实际支付原料款（分）：60000000
- 实际付款时刻：2026年7月8日 10:20 UTC\+08:00
- 原料实付后现金（分）：20000000（按「原料支付后现金」自动核算）

<a id="story-materials-procurement.credit-purchase"></a>

### 原料验收入库并确认应付

**端到端旅程** [从筹资到整批设备销售验收](journeys.md#journey-capital-to-delivery-step-23) · [原料入库、生产成本与工资应付](journeys.md#journey-production-management.cost-to-payroll-step-12) · [财务核算全程](journeys.md#journey-financial-accounting-step-56)

**业务目标**：逐步核对原料验收入库并确认应付中的单据流转、经办责任与履约依据。

#### 1. 原料采购方签署《原料赊购协议》

2026年6月4日 09:00 UTC\+08:00 · 原料采购方（远山制造） → 原料供货方（供应商）

[`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement`

远山制造与供应商签署《原料赊购协议》。

##### 原料赊购协议

- 一批原材料价款（分）：60000000
- 发生时间：2026年6月4日 09:00 UTC\+08:00

> **协同待办**：待接续原料采购请求、原料应付请求，责任方待明确。

#### 2. 原料采购方发出《原料采购请求》

2026年6月4日 10:00 UTC\+08:00 · 原料采购方（远山制造） → 原料供货方（供应商）

[`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request`

- **承接第 1 步**：原料采购方签署《原料赊购协议》

远山制造向供应商发出《原料采购请求》。

##### 原料采购请求

- 发起时间：2026年6月4日 10:00 UTC\+08:00
- 截止时间：2026年6月8日 17:00 UTC\+08:00

> **协同待办**：待原料供货方于2026年6月8日 17:00 UTC\+08:00前接续原料验收入库确认。

#### 3. 原料供货方确认《原料验收入库确认》

2026年6月8日 10:00 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt`

- **承接第 2 步**：原料采购方发出《原料采购请求》

供应商凭采购方入库单确认本批原料已入库。

##### 原料验收入库确认

- 实际入库批数：1
- 采购方验收入库单号：SIM\-MAT\-IN\-001
- 实际验收入库时刻：2026年6月8日 10:00 UTC\+08:00

> **协同待办**：待原料供货方接续原料应付请求。

#### 4. 原料供货方请款《原料应付请求》

2026年6月8日 10:05 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable`

- **承接第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 3 步**：原料供货方确认《原料验收入库确认》

供应商凭《原料验收入库确认》向远山制造请款。

##### 原料应付请求

- 发起时间：2026年6月8日 10:05 UTC\+08:00
- 原料应付款（分）：60000000（引自《原料赊购协议》）
- 截止时间：2026年7月8日 02:00 UTC（按「原料验收入库后30天到期」自动核算）

> **协同待办**：待原料采购方于2026年7月8日 02:00 UTC前接续原料实际付款确认。

## 薪酬约定

<a id="story-bridge-financing.payroll"></a>

### 原料结清后支付工资

**业务目标**：逐步核对原料结清后支付工资中的单据流转、经办责任与履约依据。

#### 1. 用人单位清偿《直接工资实付确认》

2026年7月8日 10:30 UTC\+08:00 · 用人单位（远山制造）

[`confirmPayrollWagePayment`](../delivery/release/openapi.json#/paths/~1payroll-termses~1%7BcontractId%7D~1payroll-wage-payable~1confirmation/post) · `ev:confirm-payroll-wage-payment`


远山制造凭原料实付后的可用现金发放工资。

##### 直接工资实付确认

- 工资实付（分）：20000000
- 实付凭证编号：SIM\-BRIDGE\-PAYROLL
- 发生时间：2026年7月8日 10:30 UTC\+08:00
- 工资实付后现金（分）：0（按「工资实付后现金」自动核算）

<a id="story-payroll-agreement.accrue"></a>

### 凭工时核定直接工资应付

**端到端旅程** [从筹资到整批设备销售验收](journeys.md#journey-capital-to-delivery-step-49) · [原料入库、生产成本与工资应付](journeys.md#journey-production-management.cost-to-payroll-step-25) · [财务核算全程](journeys.md#journey-financial-accounting-step-99)

**业务目标**：逐步核对凭工时核定直接工资应付中的单据流转、经办责任与履约依据。

#### 1. 用人单位签署《薪酬协议》

2026年6月9日 08:00 UTC\+08:00 · 用人单位（远山制造） → 员工（员工）

[`signPayrollTerms`](../delivery/release/openapi.json#/paths/~1payroll-termses/post) · `ev:sign-payroll-terms`

远山制造与员工签署《薪酬协议》。

##### 薪酬协议

- 发生时间：2026年6月9日 08:00 UTC\+08:00
- 工资应付到期时刻：2026年7月8日 10:00 UTC\+08:00

> **协同待办**：待员工接续直接工资应付请求。

#### 2. 员工请款《直接工资应付请求》

2026年6月17日 10:00 UTC\+08:00 · 员工（员工） → 用人单位（远山制造）

[`requestPayrollWagePayable`](../delivery/release/openapi.json#/paths/~1payroll-termses~1%7BcontractId%7D~1payroll-wage-payable/post) · `ev:request-payroll-wage-payable`

- **承接第 1 步**：用人单位签署《薪酬协议》

员工凭《工时确认》和《直接工资核定》请款。

##### 直接工资应付请求

- 发起时间：2026年6月17日 10:00 UTC\+08:00
- 核定工资应付（分）：20000000（引自《直接工资核定》）
- 截止时间：2026年7月8日 02:00 UTC（按「沿用薪酬协议到期时刻」自动核算）

> **协同待办**：待用人单位于2026年7月8日 02:00 UTC前接续直接工资实付确认。

## 利润分配约定

<a id="story-debt-and-dividend"></a>

### 原贷款未到期，按决议支付利润分配

**业务目标**：逐步核对原贷款未到期，按决议支付利润分配中的单据流转、经办责任与履约依据。

#### 1. 远山制造签署《利润分配协议》

2026年7月24日 09:00 UTC\+08:00 · 远山制造（远山制造） → 股东（股东）

[`signDividendTerms`](../delivery/release/openapi.json#/paths/~1dividend-termses/post) · `ev:sign-dividend-terms`

远山制造与股东签署《利润分配协议》。

##### 利润分配协议

- 分配条件：先预留到期未偿本金。仅凭明确有效的分配决议，在可用现金和核定可分利润内付款，并凭银行扣款回执确认实付。未支付利润留存。
- 发生时间：2026年7月24日 09:00 UTC\+08:00

> **协同待办**：待接续利润分配核定请求、利润分配付款请求，责任方待明确。

#### 2. 远山制造提请《利润分配核定请求》

2026年7月24日 10:00 UTC\+08:00 · 远山制造（远山制造） → 股东（股东）

[`requestDividendReviewRequest`](../delivery/release/openapi.json#/paths/~1dividend-termses~1%7BcontractId%7D~1dividend-review-requests/post) · `ev:request-dividend-review-request`

- **承接第 1 步**：远山制造签署《利润分配协议》

远山制造核对上游凭证后提请股东核定分配。

##### 利润分配核定请求

- 核定可分利润（分）：20000000
- 核对的期初现金（分）：40000000
- 期初核对依据：关联单据待明确
- 原贷款未偿本金（分）：50000000
- 发起时间：2026年7月24日 10:00 UTC\+08:00
- 截止时间：2026年7月24日 17:00 UTC\+08:00
- 原贷款到期时刻：2026年8月24日 11:00 UTC\+08:00

> **协同待办**：待股东于2026年7月24日 17:00 UTC\+08:00前接续利润分配决议核定。

#### 3. 股东批准《利润分配决议核定》

2026年7月24日 11:00 UTC\+08:00 · 股东（股东） → 远山制造（远山制造）

[`confirmDividendDecision`](../delivery/release/openapi.json#/paths/~1dividend-review-requests~1%7BdividendReviewRequestId%7D~1confirmation/post) · `ev:confirm-dividend-decision`

- **承接第 2 步**：远山制造提请《利润分配核定请求》

股东核定原贷款未到期并作出分配决议。

##### 利润分配决议核定

- 批准分配额（分）：5000000
- 有效分配决议编号：SIM\-DIVIDEND\-RESOLUTION\-001
- 发生时间：2026年7月24日 11:00 UTC\+08:00
- 可用分配现金（分）：40000000（按「预留本金后可用现金」自动核算）
- 到期本金缺口（分）：0（按「原贷款到期资金缺口」自动核算）
- 核定可分利润（分）：20000000（引自《利润分配核定请求》）
- 到期本金（分）：0（按「核定时到期本金」自动核算）
- 核对的期初现金（分）：40000000（引自《利润分配核定请求》）
- 原贷款未偿本金（分）：50000000（引自《利润分配核定请求》）
- 原贷款到期时刻：2026年8月24日 11:00 UTC\+08:00（引自《利润分配核定请求》）

> **协同待办**：待接续利润分配付款请求、利润分配实付凭证，责任方待明确。

#### 4. 股东请款《利润分配付款请求》

2026年7月24日 11:05 UTC\+08:00 · 股东（股东） → 远山制造（远山制造）

[`requestDividendPaymentRequest`](../delivery/release/openapi.json#/paths/~1dividend-termses~1%7BcontractId%7D~1dividend-payment-requests/post) · `ev:request-dividend-payment-request`

- **承接第 1 步**：远山制造签署《利润分配协议》
- **承接第 3 步**：股东批准《利润分配决议核定》

股东凭《利润分配决议核定》向远山制造请款。

##### 利润分配付款请求

- 发起时间：2026年7月24日 11:05 UTC\+08:00
- 截止时间：2026年7月24日 17:00 UTC\+08:00
- 批准应付额（分）：5000000（引自《利润分配决议核定》）

> **协同待办**：待远山制造于2026年7月24日 17:00 UTC\+08:00前接续利润分配实付凭证。

#### 5. 远山制造支付《利润分配实付凭证》

2026年7月24日 11:10 UTC\+08:00 · 远山制造（远山制造） → 股东（股东）

[`confirmDividendPaid`](../delivery/release/openapi.json#/paths/~1dividend-payment-requests~1%7BdividendPaymentRequestId%7D~1confirmation/post) · `ev:confirm-dividend-paid`

- **承接第 3 步**：股东批准《利润分配决议核定》
- **承接第 4 步**：股东请款《利润分配付款请求》

远山制造向股东付款并凭银行扣款回执确认。

##### 利润分配实付凭证

- 银行扣款流水：SIM\-DIVIDEND\-DEBIT\-001
- 实际支付（分）：5000000
- 发生时间：2026年7月24日 11:10 UTC\+08:00
- 实付后现金（分）：35000000（按「分配实付后现金」自动核算）
- 实付后留存利润（分）：15000000（按「分配实付后留存利润」自动核算）

<a id="story-debt-and-dividend.debt-due"></a>

### 原贷款到期且资金不足，留存全部利润

**业务目标**：逐步核对原贷款到期且资金不足，留存全部利润中的单据流转、经办责任与履约依据。

#### 1. 远山制造提请《利润分配核定请求》

2026年7月24日 10:00 UTC\+08:00 · 远山制造（远山制造） → 股东（股东）

[`requestDividendReviewRequest`](../delivery/release/openapi.json#/paths/~1dividend-termses~1%7BcontractId%7D~1dividend-review-requests/post) · `ev:request-dividend-review-request`


远山制造核对上游凭证后提请股东核定分配。

##### 利润分配核定请求

- 核定可分利润（分）：20000000
- 核对的期初现金（分）：40000000
- 期初核对依据：关联单据待明确
- 原贷款未偿本金（分）：50000000
- 发起时间：2026年7月24日 10:00 UTC\+08:00
- 截止时间：2026年7月24日 17:00 UTC\+08:00
- 原贷款到期时刻：2026年7月24日 11:00 UTC\+08:00

> **协同待办**：待股东于2026年7月24日 17:00 UTC\+08:00前接续利润分配决议核定。

#### 2. 股东核定《利润分配决议核定》

2026年7月24日 11:00 UTC\+08:00 · 股东（股东） → 远山制造（远山制造）

[`confirmDividendDecision`](../delivery/release/openapi.json#/paths/~1dividend-review-requests~1%7BdividendReviewRequestId%7D~1confirmation/post) · `ev:confirm-dividend-decision`

- **承接第 1 步**：远山制造提请《利润分配核定请求》

股东确认到期本金有资金缺口并决定留存利润。

##### 利润分配决议核定

- 批准分配额（分）：0
- 有效分配决议编号：SIM\-DIVIDEND\-RETAIN\-001
- 发生时间：2026年7月24日 11:00 UTC\+08:00
- 可用分配现金（分）：0（按「预留本金后可用现金」自动核算）
- 到期本金缺口（分）：10000000（按「原贷款到期资金缺口」自动核算）
- 核定可分利润（分）：20000000（引自《利润分配核定请求》）
- 到期本金（分）：50000000（按「核定时到期本金」自动核算）
- 核对的期初现金（分）：40000000（引自《利润分配核定请求》）
- 原贷款未偿本金（分）：50000000（引自《利润分配核定请求》）
- 原贷款到期时刻：2026年7月24日 11:00 UTC\+08:00（引自《利润分配核定请求》）

<a id="story-debt-and-dividend.no-resolution"></a>

### 原贷款未到期但无分配决议，留存全部利润

**业务目标**：逐步核对原贷款未到期但无分配决议，留存全部利润中的单据流转、经办责任与履约依据。

#### 1. 远山制造提请《利润分配核定请求》

2026年7月24日 10:00 UTC\+08:00 · 远山制造（远山制造） → 股东（股东）

[`requestDividendReviewRequest`](../delivery/release/openapi.json#/paths/~1dividend-termses~1%7BcontractId%7D~1dividend-review-requests/post) · `ev:request-dividend-review-request`


远山制造核对上游凭证后提请股东核定分配。

##### 利润分配核定请求

- 核定可分利润（分）：20000000
- 核对的期初现金（分）：40000000
- 期初核对依据：关联单据待明确
- 原贷款未偿本金（分）：50000000
- 发起时间：2026年7月24日 10:00 UTC\+08:00
- 截止时间：2026年7月24日 17:00 UTC\+08:00
- 原贷款到期时刻：2026年8月24日 11:00 UTC\+08:00

> **协同待办**：待股东于2026年7月24日 17:00 UTC\+08:00前接续利润分配决议核定。

#### 2. 股东核定《利润分配决议核定》

2026年7月24日 11:00 UTC\+08:00 · 股东（股东） → 远山制造（远山制造）

[`confirmDividendDecision`](../delivery/release/openapi.json#/paths/~1dividend-review-requests~1%7BdividendReviewRequestId%7D~1confirmation/post) · `ev:confirm-dividend-decision`

- **承接第 1 步**：远山制造提请《利润分配核定请求》

股东确认尚无分配决议并保留全部利润。

##### 利润分配决议核定

- 批准分配额（分）：0
- 发生时间：2026年7月24日 11:00 UTC\+08:00
- 可用分配现金（分）：40000000（按「预留本金后可用现金」自动核算）
- 到期本金缺口（分）：0（按「原贷款到期资金缺口」自动核算）
- 核定可分利润（分）：20000000（引自《利润分配核定请求》）
- 到期本金（分）：0（按「核定时到期本金」自动核算）
- 核对的期初现金（分）：40000000（引自《利润分配核定请求》）
- 原贷款未偿本金（分）：50000000（引自《利润分配核定请求》）
- 原贷款到期时刻：2026年8月24日 11:00 UTC\+08:00（引自《利润分配核定请求》）

## 设备采购约定

<a id="story-equipment-procurement.cash-purchase"></a>

### 设备验收后现付

**端到端旅程** [从筹资到整批设备销售验收](journeys.md#journey-capital-to-delivery-step-13) · [原料入库、生产成本与工资应付](journeys.md#journey-production-management.cost-to-payroll-step-7) · [财务核算全程](journeys.md#journey-financial-accounting-step-31)

**业务目标**：逐步核对设备验收后现付中的单据流转、经办责任与履约依据。

#### 1. 设备采购方签署《设备采购协议》

2026年6月3日 09:00 UTC\+08:00 · 设备采购方（远山制造） → 设备供货方（供应商）

[`signEquipmentAgreement`](../delivery/release/openapi.json#/paths/~1equipment-agreements/post) · `ev:sign-equipment-agreement`

远山制造与供应商签署《设备采购协议》。

##### 设备采购协议

- 设备价款（分）：60000000
- 发生时间：2026年6月3日 09:00 UTC\+08:00

> **协同待办**：待接续设备采购请求、设备现付请求，责任方待明确。

#### 2. 设备采购方发出《设备采购请求》

2026年6月3日 10:00 UTC\+08:00 · 设备采购方（远山制造） → 设备供货方（供应商）

[`requestEquipmentPurchaseRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-purchase-requests/post) · `ev:request-equipment-purchase-request`

- **承接第 1 步**：设备采购方签署《设备采购协议》

远山制造向供应商发出《设备采购请求》。

##### 设备采购请求

- 发起时间：2026年6月3日 10:00 UTC\+08:00
- 截止时间：2026年6月5日 17:00 UTC\+08:00

> **协同待办**：待设备供货方于2026年6月5日 17:00 UTC\+08:00前接续设备验收确认。

#### 3. 设备供货方确认《设备验收确认》

2026年6月5日 10:00 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance`

- **承接第 2 步**：设备采购方发出《设备采购请求》

供应商凭采购方验收单确认交付，设备单列固定资产。

##### 设备验收确认

- 采购方验收单号：SIM\-EQP\-ACCEPT\-001
- 固定资产编号：FA\-2026\-06\-001
- 设备实际验收时刻：2026年6月5日 10:00 UTC\+08:00

> **协同待办**：待设备供货方接续设备现付请求。

#### 4. 设备供货方请款《设备现付请求》

2026年6月5日 10:05 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request`

- **承接第 1 步**：设备采购方签署《设备采购协议》
- **承接第 3 步**：设备供货方确认《设备验收确认》

供应商凭《设备验收确认》向远山制造请款。

##### 设备现付请求

- 发起时间：2026年6月5日 10:05 UTC\+08:00
- 截止时间：2026年6月5日 10:05 UTC\+08:00
- 设备应付（分）：60000000（引自《设备采购协议》）

> **协同待办**：待设备采购方于2026年6月5日 10:05 UTC\+08:00前接续设备付款凭证。

#### 5. 设备采购方付款《设备付款凭证》

2026年6月5日 10:05 UTC\+08:00 · 设备采购方（远山制造） → 设备供货方（供应商）

[`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment`

- **承接第 4 步**：设备供货方请款《设备现付请求》

远山制造凭两笔到账回执核对资金，现付设备款。

##### 设备付款凭证

- 银行付款回执号：SIM\-EQP\-DEBIT\-001
- 实付设备款（分）：60000000
- 实际付款时刻：2026年6月5日 10:05 UTC\+08:00
- 本次核对的付款后现金（分）：20000000（按「设备付款后现金核对」自动核算）
- 出资实收（分）：30000000（引自《出资到账确认》）
- 放款实收（分）：50000000（引自《放款到账确认》）

## 股东出资约定

<a id="story-equity-funding.receipt"></a>

### 股东出资到账

**端到端旅程** [从筹资到整批设备销售验收](journeys.md#journey-capital-to-delivery-step-1) · [原料入库、生产成本与工资应付](journeys.md#journey-production-management.cost-to-payroll-step-1) · [财务核算全程](journeys.md#journey-financial-accounting-step-1)

**业务目标**：逐步核对股东出资到账中的单据流转、经办责任与履约依据。

#### 1. 受资方签署《出资约定》

2026年6月1日 09:00 UTC\+08:00 · 受资方（远山制造） → 出资方（股东）

[`signEquityAgreement`](../delivery/release/openapi.json#/paths/~1equity-agreements/post) · `ev:sign-equity-agreement`

远山制造与股东签署《出资约定》。

##### 出资约定

- 约定出资额（分）：30000000
- 发生时间：2026年6月1日 09:00 UTC\+08:00

> **协同待办**：待受资方接续出资缴付请求。

#### 2. 受资方发出《出资缴付请求》

2026年6月1日 09:30 UTC\+08:00 · 受资方（远山制造） → 出资方（股东）

[`requestContributionRequest`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request/post) · `ev:request-contribution-request`

- **承接第 1 步**：受资方签署《出资约定》

远山制造向股东发出《出资缴付请求》。

##### 出资缴付请求

- 发起时间：2026年6月1日 09:30 UTC\+08:00
- 截止时间：2026年6月1日 17:00 UTC\+08:00
- 应缴出资（分）：30000000（引自《出资约定》）

> **协同待办**：待出资方于2026年6月1日 17:00 UTC\+08:00前接续出资到账确认。

#### 3. 出资方确认《出资到账确认》

2026年6月1日 10:00 UTC\+08:00 · 出资方（股东） → 受资方（远山制造）

[`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit`

- **承接第 2 步**：受资方发出《出资缴付请求》

股东凭账户入账流水确认出资到账。

##### 出资到账确认

- 入账流水号：SIM\-EQUITY\-001
- 出资实收（分）：30000000
- 出资实际到账时刻：2026年6月1日 10:00 UTC\+08:00

## 财务核算

<a id="story-financial-accounting.handoff"></a>

### 财务核算

**端到端旅程** [财务核算全程](journeys.md#journey-financial-accounting-step-111)

**业务目标**：逐步核对财务核算中的单据流转、经办责任与履约依据。

#### 1. 财务人员签署《财务核算交接约定》

2026年7月8日 09:50 UTC\+08:00 · 财务人员（远山制造） → 财务负责人（远山制造）

[`signFinancialHandoffTerms`](../delivery/release/openapi.json#/paths/~1financial-handoff-termses/post) · `ev:sign-financial-handoff-terms`

财务人员与负责人签署《财务核算交接约定》。

##### 财务核算交接约定

- 发生时间：2026年7月8日 09:50 UTC\+08:00
- 复核范围：财务人员提交已验收收入、验收时实际结转成本与银行实际收款三笔明细。财务负责人复核账实相符并签发五项金额，只出具核对结果。

> **协同待办**：待财务人员接续财务明细交接单。

#### 2. 财务人员提交《财务明细交接单》

2026年7月8日 10:00 UTC\+08:00 · 财务人员（远山制造） → 财务负责人（远山制造）

[`requestFinancialHandoffRequest`](../delivery/release/openapi.json#/paths/~1financial-handoff-termses~1%7BcontractId%7D~1financial-handoff-requests/post) · `ev:request-financial-handoff-request`

- **承接第 1 步**：财务人员签署《财务核算交接约定》

财务人员凭同一套验收、银行回单及到期核对资料提交三笔明细。

##### 财务明细交接单

- 发起时间：2026年7月8日 10:00 UTC\+08:00
- 截止时间：2026年7月8日 17:00 UTC\+08:00

> **协同待办**：待财务负责人于2026年7月8日 17:00 UTC\+08:00前接续验收及结转依据、银行到账依据、到期回款核对依据、财务核对结果。

#### 3. 财务负责人签发《财务核对结果》

2026年7月8日 10:05 UTC\+08:00 · 财务负责人（远山制造） → 财务人员（远山制造）

[`confirmFinancialHandoffResult`](../delivery/release/openapi.json#/paths/~1financial-handoff-requests~1%7BfinancialHandoffRequestId%7D~1confirmation/post) · `ev:confirm-financial-handoff-result`

- **承接第 2 步**：财务人员提交《财务明细交接单》

财务负责人核对三笔明细并签发《财务核对结果》。

##### 财务核对结果

- 发生时间：2026年7月8日 10:05 UTC\+08:00
- 银行实收（分）：40000000（按「沿用银行实收」自动核算）
- 已结转成本（分）：80000000（按「沿用已结转成本」自动核算）
- 未收金额（分）：60000000（按「沿用到期未收金额」自动核算）
- 利润（分）：20000000（按「核对验收利润」自动核算）
- 已验收收入（分）：100000000（按「沿用验收收入」自动核算）

## 内部生产任务约定

<a id="story-production-task-agreement.batch"></a>

### 整批领料、工时核薪与完工入库

**端到端旅程** [从筹资到整批设备销售验收](journeys.md#journey-capital-to-delivery-step-31) · [原料入库、生产成本与工资应付](journeys.md#journey-production-management.cost-to-payroll-step-16) · [财务核算全程](journeys.md#journey-financial-accounting-step-72)

**业务目标**：逐步核对整批领料、工时核薪与完工入库中的单据流转、经办责任与履约依据。

#### 1. 管理层签署《内部生产任务单》

2026年6月9日 08:30 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`signProductionTaskTerms`](../delivery/release/openapi.json#/paths/~1production-task-termses/post) · `ev:sign-production-task-terms`

管理层与生产部门签署《内部生产任务单》。

##### 内部生产任务单

- 发生时间：2026年6月9日 08:30 UTC\+08:00
- 任务单号：SIM\-PROD\-2026\-06

> **协同待办**：待接续整批领料请求、报工核实请求、直接工资核定请求、完工入库请求，责任方待明确。

#### 2. 管理层下达《整批领料请求》

2026年6月9日 08:45 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`requestTaskMaterialRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-material-requests/post) · `ev:request-task-material-request`

- **承接第 1 步**：管理层签署《内部生产任务单》

管理层凭《原料验收入库确认》下达领料请求。

##### 整批领料请求

- 发起时间：2026年6月9日 08:45 UTC\+08:00
- 截止时间：2026年6月9日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月9日 17:00 UTC\+08:00前接续整批领料确认。

#### 3. 生产部门领用《整批领料确认》

2026年6月9日 09:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue`

- **承接第 2 步**：管理层下达《整批领料请求》

生产部门凭《原料验收入库确认》领用整批原料。

##### 整批领料确认

- 领料批数：1
- 库存批次编号：materials\-2026\-06
- 发生时间：2026年6月9日 09:00 UTC\+08:00
- 领料成本（分）：60000000（引自《原料赊购协议》）
- 本批实收入库批数：1（引自《原料验收入库确认》）
- 领料后原料余量（批）：0（按「领料后原料余量」自动核算）

> **协同待办**：待接续报工核实请求、完工入库请求、完工入库确认，责任方待明确。

#### 4. 生产部门报工《报工核实请求》

2026年6月14日 15:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`requestTaskHoursRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-hours-requests/post) · `ev:request-task-hours-request`

- **承接第 1 步**：管理层签署《内部生产任务单》
- **承接第 3 步**：生产部门领用《整批领料确认》

生产部门提交《报工核实请求》。

##### 报工核实请求

- 发起时间：2026年6月14日 15:00 UTC\+08:00
- 截止时间：2026年6月14日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月14日 17:00 UTC\+08:00前接续工时确认。

#### 5. 管理层确认《工时确认》

2026年6月14日 16:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation`

- **承接第 4 步**：生产部门报工《报工核实请求》

管理层签发《工时确认》。

##### 工时确认

- 确认工时：40
- 发生时间：2026年6月14日 16:00 UTC\+08:00

> **协同待办**：待接续直接工资核定请求、直接工资核定，责任方待明确。

#### 6. 生产部门申请《直接工资核定请求》

2026年6月15日 08:30 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request`

- **承接第 1 步**：管理层签署《内部生产任务单》
- **承接第 5 步**：管理层确认《工时确认》

生产部门凭《工时确认》申请核薪。

##### 直接工资核定请求

- 发起时间：2026年6月15日 08:30 UTC\+08:00
- 截止时间：2026年6月15日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月15日 17:00 UTC\+08:00前接续直接工资核定。

#### 7. 管理层核定《直接工资核定》

2026年6月15日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment`

- **承接第 5 步**：管理层确认《工时确认》
- **承接第 6 步**：生产部门申请《直接工资核定请求》

管理层凭《工时确认》核定直接工资。

##### 直接工资核定

- 核定直接工资（分）：20000000
- 发生时间：2026年6月15日 09:00 UTC\+08:00

> **协同待办**：待接续完工入库请求、完工入库确认，责任方待明确。

#### 8. 管理层发出《完工入库请求》

2026年6月16日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request`

- **承接第 1 步**：管理层签署《内部生产任务单》
- **承接第 3 步**：生产部门领用《整批领料确认》
- **承接第 7 步**：管理层核定《直接工资核定》

管理层发出《完工入库请求》。

##### 完工入库请求

- 发起时间：2026年6月16日 09:00 UTC\+08:00
- 截止时间：2026年6月16日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月16日 17:00 UTC\+08:00前接续完工入库确认。

#### 9. 生产部门确认《完工入库确认》

2026年6月16日 10:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt`

- **承接第 3 步**：生产部门领用《整批领料确认》
- **承接第 7 步**：管理层核定《直接工资核定》
- **承接第 8 步**：管理层发出《完工入库请求》

生产部门凭《整批领料确认》和《直接工资核定》确认完工入库。

##### 完工入库确认

- 完工入库批数：1
- 发生时间：2026年6月16日 10:00 UTC\+08:00
- 完工成本（分）：80000000（按「完工成本汇总」自动核算）
