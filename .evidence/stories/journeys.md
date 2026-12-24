# 端到端旅程

[业务故事](story.md) · [交互地图](../delivery/release/interaction-map.json) · [OpenAPI](../delivery/release/openapi.json)

## 正常端到端旅程

<a id="journey-capital-to-delivery"></a>

### 从筹资到整批设备销售验收

起点故事 [`equipment-sales.accepted-delivery`](story.md#story-equipment-sales.accepted-delivery)

沿股东出资、银行放款、设备付款、原料验收入库与应付、生产完工和工资应付回放至客户验收。销售交付和验收共同引用同一完工入库确认。

```mermaid
flowchart TD
  s1["1. 受资方 · 出资约定"]
  s2["2. 受资方 · 出资缴付请求"]
  s1 --> s2
  s3["3. 出资方 · 出资到账确认"]
  s2 --> s3
  s4["4. 借款人 · 借款约定"]
  s3 --> s4
  s5["5. 借款人 · 银行放款请求"]
  s4 --> s5
  s6["6. 贷款人 · 放款到账确认"]
  s5 --> s6
  s7["7. 受资方 · 出资约定"]
  s6 --> s7
  s8["8. 受资方 · 出资缴付请求"]
  s7 --> s8
  s9["9. 出资方 · 出资到账确认"]
  s8 --> s9
  s10["10. 借款人 · 借款约定"]
  s9 --> s10
  s11["11. 借款人 · 银行放款请求"]
  s10 --> s11
  s12["12. 贷款人 · 放款到账确认"]
  s11 --> s12
  s13["13. 设备采购方 · 设备采购协议"]
  s12 --> s13
  s14["14. 设备采购方 · 设备采购请求"]
  s13 --> s14
  s15["15. 设备供货方 · 设备验收确认"]
  s14 --> s15
  s16["16. 设备供货方 · 设备现付请求"]
  s15 --> s16
  s17["17. 设备采购方 · 设备付款凭证"]
  s16 --> s17
  s18["18. 设备采购方 · 设备采购协议"]
  s17 --> s18
  s19["19. 设备采购方 · 设备采购请求"]
  s18 --> s19
  s20["20. 设备供货方 · 设备验收确认"]
  s19 --> s20
  s21["21. 设备供货方 · 设备现付请求"]
  s20 --> s21
  s22["22. 设备采购方 · 设备付款凭证"]
  s21 --> s22
  s23["23. 原料采购方 · 原料赊购协议"]
  s22 --> s23
  s24["24. 原料采购方 · 原料采购请求"]
  s23 --> s24
  s25["25. 原料供货方 · 原料验收入库确认"]
  s24 --> s25
  s26["26. 原料供货方 · 原料应付请求"]
  s25 --> s26
  s27["27. 原料采购方 · 原料赊购协议"]
  s26 --> s27
  s28["28. 原料采购方 · 原料采购请求"]
  s27 --> s28
  s29["29. 原料供货方 · 原料验收入库确认"]
  s28 --> s29
  s30["30. 原料供货方 · 原料应付请求"]
  s29 --> s30
  s31["31. 管理层 · 内部生产任务单"]
  s30 --> s31
  s32["32. 管理层 · 整批领料请求"]
  s31 --> s32
  s33["33. 生产部门 · 整批领料确认"]
  s32 --> s33
  s34["34. 生产部门 · 报工核实请求"]
  s33 --> s34
  s35["35. 管理层 · 工时确认"]
  s34 --> s35
  s36["36. 生产部门 · 直接工资核定请求"]
  s35 --> s36
  s37["37. 管理层 · 直接工资核定"]
  s36 --> s37
  s38["38. 管理层 · 完工入库请求"]
  s37 --> s38
  s39["39. 生产部门 · 完工入库确认"]
  s38 --> s39
  s40["40. 管理层 · 内部生产任务单"]
  s39 --> s40
  s41["41. 管理层 · 整批领料请求"]
  s40 --> s41
  s42["42. 生产部门 · 整批领料确认"]
  s41 --> s42
  s43["43. 生产部门 · 报工核实请求"]
  s42 --> s43
  s44["44. 管理层 · 工时确认"]
  s43 --> s44
  s45["45. 生产部门 · 直接工资核定请求"]
  s44 --> s45
  s46["46. 管理层 · 直接工资核定"]
  s45 --> s46
  s47["47. 管理层 · 完工入库请求"]
  s46 --> s47
  s48["48. 生产部门 · 完工入库确认"]
  s47 --> s48
  s49["49. 用人单位 · 薪酬协议"]
  s48 --> s49
  s50["50. 员工 · 直接工资应付请求"]
  s49 --> s50
  s51["51. 销售方 · 整批设备销售协议"]
  s50 --> s51
  s52["52. 购买方 · 整批设备交付请求"]
  s51 --> s52
  s53["53. 销售方 · 整批设备交付确认"]
  s52 --> s53
  s54["54. 销售方 · 客户验收请求"]
  s53 --> s54
  s55["55. 购买方 · 客户合格验收确认"]
  s54 --> s55
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-capital-to-delivery-step-1"></a>1 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payroll/production/materials/device/equity#sign` | 受资方 · 出资约定 | [`signEquityAgreement`](../delivery/release/openapi.json#/paths/~1equity-agreements/post) · `ev:sign-equity-agreement` |
| <a id="journey-capital-to-delivery-step-2"></a>2 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payroll/production/materials/device/equity#request` | 受资方 · 出资缴付请求 | [`requestContributionRequest`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request/post) · `ev:request-contribution-request` |
| <a id="journey-capital-to-delivery-step-3"></a>3 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payroll/production/materials/device/equity#credit` | 出资方 · 出资到账确认 | [`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit` |
| <a id="journey-capital-to-delivery-step-4"></a>4 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payroll/production/materials/device/loan#sign` | 借款人 · 借款约定 | [`signLoanAgreement`](../delivery/release/openapi.json#/paths/~1loan-agreements/post) · `ev:sign-loan-agreement` |
| <a id="journey-capital-to-delivery-step-5"></a>5 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payroll/production/materials/device/loan#request` | 借款人 · 银行放款请求 | [`requestDrawdownRequest`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request/post) · `ev:request-drawdown-request` |
| <a id="journey-capital-to-delivery-step-6"></a>6 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payroll/production/materials/device/loan#credit` | 贷款人 · 放款到账确认 | [`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit` |
| <a id="journey-capital-to-delivery-step-7"></a>7 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `production/materials/device/equity#sign` | 受资方 · 出资约定 | [`signEquityAgreement`](../delivery/release/openapi.json#/paths/~1equity-agreements/post) · `ev:sign-equity-agreement` |
| <a id="journey-capital-to-delivery-step-8"></a>8 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `production/materials/device/equity#request` | 受资方 · 出资缴付请求 | [`requestContributionRequest`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request/post) · `ev:request-contribution-request` |
| <a id="journey-capital-to-delivery-step-9"></a>9 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `production/materials/device/equity#credit` | 出资方 · 出资到账确认 | [`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit` |
| <a id="journey-capital-to-delivery-step-10"></a>10 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `production/materials/device/loan#sign` | 借款人 · 借款约定 | [`signLoanAgreement`](../delivery/release/openapi.json#/paths/~1loan-agreements/post) · `ev:sign-loan-agreement` |
| <a id="journey-capital-to-delivery-step-11"></a>11 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `production/materials/device/loan#request` | 借款人 · 银行放款请求 | [`requestDrawdownRequest`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request/post) · `ev:request-drawdown-request` |
| <a id="journey-capital-to-delivery-step-12"></a>12 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `production/materials/device/loan#credit` | 贷款人 · 放款到账确认 | [`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit` |
| <a id="journey-capital-to-delivery-step-13"></a>13 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payroll/production/materials/device#sign` | 设备采购方 · 设备采购协议 | [`signEquipmentAgreement`](../delivery/release/openapi.json#/paths/~1equipment-agreements/post) · `ev:sign-equipment-agreement` |
| <a id="journey-capital-to-delivery-step-14"></a>14 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payroll/production/materials/device#order` | 设备采购方 · 设备采购请求 | [`requestEquipmentPurchaseRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-purchase-requests/post) · `ev:request-equipment-purchase-request` |
| <a id="journey-capital-to-delivery-step-15"></a>15 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payroll/production/materials/device#accept` | 设备供货方 · 设备验收确认 | [`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance` |
| <a id="journey-capital-to-delivery-step-16"></a>16 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payroll/production/materials/device#request-payment` | 设备供货方 · 设备现付请求 | [`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request` |
| <a id="journey-capital-to-delivery-step-17"></a>17 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payroll/production/materials/device#pay` | 设备采购方 · 设备付款凭证 | [`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment` |
| <a id="journey-capital-to-delivery-step-18"></a>18 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `production/materials/device#sign` | 设备采购方 · 设备采购协议 | [`signEquipmentAgreement`](../delivery/release/openapi.json#/paths/~1equipment-agreements/post) · `ev:sign-equipment-agreement` |
| <a id="journey-capital-to-delivery-step-19"></a>19 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `production/materials/device#order` | 设备采购方 · 设备采购请求 | [`requestEquipmentPurchaseRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-purchase-requests/post) · `ev:request-equipment-purchase-request` |
| <a id="journey-capital-to-delivery-step-20"></a>20 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `production/materials/device#accept` | 设备供货方 · 设备验收确认 | [`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance` |
| <a id="journey-capital-to-delivery-step-21"></a>21 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `production/materials/device#request-payment` | 设备供货方 · 设备现付请求 | [`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request` |
| <a id="journey-capital-to-delivery-step-22"></a>22 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `production/materials/device#pay` | 设备采购方 · 设备付款凭证 | [`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment` |
| <a id="journey-capital-to-delivery-step-23"></a>23 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payroll/production/materials#sign` | 原料采购方 · 原料赊购协议 | [`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement` |
| <a id="journey-capital-to-delivery-step-24"></a>24 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payroll/production/materials#order` | 原料采购方 · 原料采购请求 | [`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request` |
| <a id="journey-capital-to-delivery-step-25"></a>25 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payroll/production/materials#receive` | 原料供货方 · 原料验收入库确认 | [`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt` |
| <a id="journey-capital-to-delivery-step-26"></a>26 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payroll/production/materials#payable` | 原料供货方 · 原料应付请求 | [`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable` |
| <a id="journey-capital-to-delivery-step-27"></a>27 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `production/materials#sign` | 原料采购方 · 原料赊购协议 | [`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement` |
| <a id="journey-capital-to-delivery-step-28"></a>28 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `production/materials#order` | 原料采购方 · 原料采购请求 | [`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request` |
| <a id="journey-capital-to-delivery-step-29"></a>29 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `production/materials#receive` | 原料供货方 · 原料验收入库确认 | [`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt` |
| <a id="journey-capital-to-delivery-step-30"></a>30 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `production/materials#payable` | 原料供货方 · 原料应付请求 | [`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable` |
| <a id="journey-capital-to-delivery-step-31"></a>31 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payroll/production#task` | 管理层 · 内部生产任务单 | [`signProductionTaskTerms`](../delivery/release/openapi.json#/paths/~1production-task-termses/post) · `ev:sign-production-task-terms` |
| <a id="journey-capital-to-delivery-step-32"></a>32 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payroll/production#issue-request` | 管理层 · 整批领料请求 | [`requestTaskMaterialRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-material-requests/post) · `ev:request-task-material-request` |
| <a id="journey-capital-to-delivery-step-33"></a>33 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payroll/production#issue` | 生产部门 · 整批领料确认 | [`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue` |
| <a id="journey-capital-to-delivery-step-34"></a>34 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payroll/production#hours-request` | 生产部门 · 报工核实请求 | [`requestTaskHoursRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-hours-requests/post) · `ev:request-task-hours-request` |
| <a id="journey-capital-to-delivery-step-35"></a>35 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payroll/production#hours` | 管理层 · 工时确认 | [`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation` |
| <a id="journey-capital-to-delivery-step-36"></a>36 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payroll/production#wage-request` | 生产部门 · 直接工资核定请求 | [`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request` |
| <a id="journey-capital-to-delivery-step-37"></a>37 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payroll/production#assess` | 管理层 · 直接工资核定 | [`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment` |
| <a id="journey-capital-to-delivery-step-38"></a>38 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payroll/production#finish-request` | 管理层 · 完工入库请求 | [`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request` |
| <a id="journey-capital-to-delivery-step-39"></a>39 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payroll/production#finish` | 生产部门 · 完工入库确认 | [`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt` |
| <a id="journey-capital-to-delivery-step-40"></a>40 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#task` | 管理层 · 内部生产任务单 | [`signProductionTaskTerms`](../delivery/release/openapi.json#/paths/~1production-task-termses/post) · `ev:sign-production-task-terms` |
| <a id="journey-capital-to-delivery-step-41"></a>41 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#issue-request` | 管理层 · 整批领料请求 | [`requestTaskMaterialRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-material-requests/post) · `ev:request-task-material-request` |
| <a id="journey-capital-to-delivery-step-42"></a>42 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#issue` | 生产部门 · 整批领料确认 | [`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue` |
| <a id="journey-capital-to-delivery-step-43"></a>43 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#hours-request` | 生产部门 · 报工核实请求 | [`requestTaskHoursRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-hours-requests/post) · `ev:request-task-hours-request` |
| <a id="journey-capital-to-delivery-step-44"></a>44 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#hours` | 管理层 · 工时确认 | [`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation` |
| <a id="journey-capital-to-delivery-step-45"></a>45 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#wage-request` | 生产部门 · 直接工资核定请求 | [`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request` |
| <a id="journey-capital-to-delivery-step-46"></a>46 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#assess` | 管理层 · 直接工资核定 | [`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment` |
| <a id="journey-capital-to-delivery-step-47"></a>47 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#finish-request` | 管理层 · 完工入库请求 | [`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request` |
| <a id="journey-capital-to-delivery-step-48"></a>48 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#finish` | 生产部门 · 完工入库确认 | [`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt` |
| <a id="journey-capital-to-delivery-step-49"></a>49 | 薪酬约定 · [凭工时核定直接工资应付](story.md#story-payroll-agreement.accrue) | `payroll#sign` | 用人单位 · 薪酬协议 | [`signPayrollTerms`](../delivery/release/openapi.json#/paths/~1payroll-termses/post) · `ev:sign-payroll-terms` |
| <a id="journey-capital-to-delivery-step-50"></a>50 | 薪酬约定 · [凭工时核定直接工资应付](story.md#story-payroll-agreement.accrue) | `payroll#payable` | 员工 · 直接工资应付请求 | [`requestPayrollWagePayable`](../delivery/release/openapi.json#/paths/~1payroll-termses~1%7BcontractId%7D~1payroll-wage-payable/post) · `ev:request-payroll-wage-payable` |
| <a id="journey-capital-to-delivery-step-51"></a>51 | 整批设备销售约定 · [整批设备交付与客户验收](story.md#story-equipment-sales.accepted-delivery) | `equipment-sales.accepted-delivery#sign` | 销售方 · 整批设备销售协议 | [`signEquipmentSalesTerms`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses/post) · `ev:sign-equipment-sales-terms` |
| <a id="journey-capital-to-delivery-step-52"></a>52 | 整批设备销售约定 · [整批设备交付与客户验收](story.md#story-equipment-sales.accepted-delivery) | `equipment-sales.accepted-delivery#request-delivery` | 购买方 · 整批设备交付请求 | [`requestEquipmentSalesDeliveryRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-delivery-request/post) · `ev:request-equipment-sales-delivery-request` |
| <a id="journey-capital-to-delivery-step-53"></a>53 | 整批设备销售约定 · [整批设备交付与客户验收](story.md#story-equipment-sales.accepted-delivery) | `equipment-sales.accepted-delivery#deliver` | 销售方 · 整批设备交付确认 | [`confirmEquipmentSalesDelivery`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-delivery-request~1confirmation/post) · `ev:confirm-equipment-sales-delivery` |
| <a id="journey-capital-to-delivery-step-54"></a>54 | 整批设备销售约定 · [整批设备交付与客户验收](story.md#story-equipment-sales.accepted-delivery) | `equipment-sales.accepted-delivery#request-acceptance` | 销售方 · 客户验收请求 | [`requestEquipmentSalesAcceptanceRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-acceptance-request/post) · `ev:request-equipment-sales-acceptance-request` |
| <a id="journey-capital-to-delivery-step-55"></a>55 | 整批设备销售约定 · [整批设备交付与客户验收](story.md#story-equipment-sales.accepted-delivery) | `equipment-sales.accepted-delivery#accept` | 购买方 · 客户合格验收确认 | [`confirmEquipmentSalesAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-acceptance-request~1confirmation/post) · `ev:confirm-equipment-sales-acceptance` |

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 股东出资到账（payroll） | 股东出资约定 | 3 | 出资到账确认（出资实收（分） 30000000） | 第 5 幕 |
| 2 | 银行放款到账（payroll） | 银行借款约定 | 3 | 放款到账确认（贷款实收（分） 50000000） | 第 5 幕 |
| 3 | 股东出资到账（production） | 股东出资约定 | 3 | 出资到账确认（出资实收（分） 30000000） | 第 6 幕 |
| 4 | 银行放款到账（production） | 银行借款约定 | 3 | 放款到账确认（贷款实收（分） 50000000） | 第 6 幕 |
| 5 | 设备验收后现付（payroll） | 设备采购约定 | 5 | 设备付款凭证（实付设备款（分） 60000000、本次核对的付款后现金（分） 20000000、出资实收（分） 30000000、放款实收（分） 50000000） | — |
| 6 | 设备验收后现付（production） | 设备采购约定 | 5 | 设备付款凭证（实付设备款（分） 60000000、本次核对的付款后现金（分） 20000000、出资实收（分） 30000000、放款实收（分） 50000000） | — |
| 7 | 原料验收入库并确认应付（payroll） | 原料赊购约定 | 4 | 原料赊购协议（一批原材料价款（分） 60000000）、原料验收入库确认（实际入库批数 1）、原料应付请求（原料应付款（分） 60000000） | 第 9 幕 |
| 8 | 原料验收入库并确认应付（production） | 原料赊购约定 | 4 | 原料赊购协议（一批原材料价款（分） 60000000）、原料验收入库确认（实际入库批数 1）、原料应付请求（原料应付款（分） 60000000） | 第 10 幕 |
| 9 | 整批领料、工时核薪与完工入库（payroll） | 内部生产任务约定 | 9 | 工时确认（确认工时 40）、直接工资核定（核定直接工资（分） 20000000）、完工入库确认（完工入库批数 1、完工成本（分） 80000000） | 第 11 幕 |
| 10 | 整批领料、工时核薪与完工入库（production） | 内部生产任务约定 | 9 | 完工入库确认（完工入库批数 1、完工成本（分） 80000000） | 第 12 幕 |
| 11 | 凭工时核定直接工资应付（payroll） | 薪酬约定 | 2 | 直接工资应付请求（核定工资应付（分） 20000000） | — |
| 12 | 整批设备交付与客户验收 | 整批设备销售约定 | 5 | 客户合格验收确认（本笔合同价（分） 100000000、结转成本（分） 80000000、本批完工成本（分） 80000000、销售利润（分） 20000000、确认收入（分） 100000000） | — |

<details>
<summary>第 1 幕 · 股东出资到账（payroll）</summary>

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

- **承接第 1 幕第 1 步**：受资方签署《出资约定》

远山制造向股东发出《出资缴付请求》。

##### 出资缴付请求

- 发起时间：2026年6月1日 09:30 UTC\+08:00
- 截止时间：2026年6月1日 17:00 UTC\+08:00
- 应缴出资（分）：30000000（引自《出资约定》）

> **协同待办**：待出资方于2026年6月1日 17:00 UTC\+08:00前接续出资到账确认。

#### 3. 出资方确认《出资到账确认》

2026年6月1日 10:00 UTC\+08:00 · 出资方（股东） → 受资方（远山制造）

[`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit`

- **承接第 1 幕第 2 步**：受资方发出《出资缴付请求》

股东凭账户入账流水确认出资到账。

##### 出资到账确认

- 入账流水号：SIM\-EQUITY\-001
- 出资实收（分）：30000000
- 出资实际到账时刻：2026年6月1日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 2 幕 · 银行放款到账（payroll）</summary>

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

- **承接第 2 幕第 1 步**：借款人签署《借款约定》

远山制造向银行发出《银行放款请求》。

##### 银行放款请求

- 发起时间：2026年6月2日 09:30 UTC\+08:00
- 截止时间：2026年6月2日 17:00 UTC\+08:00
- 应放本金（分）：50000000（引自《借款约定》）

> **协同待办**：待贷款人于2026年6月2日 17:00 UTC\+08:00前接续放款到账确认。

#### 3. 贷款人确认《放款到账确认》

2026年6月2日 10:00 UTC\+08:00 · 贷款人（贷款银行） → 借款人（远山制造）

[`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit`

- **承接第 2 幕第 2 步**：借款人发出《银行放款请求》

银行凭账户入账流水确认放款到账。

##### 放款到账确认

- 入账流水号：SIM\-LOAN\-001
- 贷款实收（分）：50000000
- 贷款实际到账时刻：2026年6月2日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 3 幕 · 股东出资到账（production）</summary>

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

- **承接第 3 幕第 1 步**：受资方签署《出资约定》

远山制造向股东发出《出资缴付请求》。

##### 出资缴付请求

- 发起时间：2026年6月1日 09:30 UTC\+08:00
- 截止时间：2026年6月1日 17:00 UTC\+08:00
- 应缴出资（分）：30000000（引自《出资约定》）

> **协同待办**：待出资方于2026年6月1日 17:00 UTC\+08:00前接续出资到账确认。

#### 3. 出资方确认《出资到账确认》

2026年6月1日 10:00 UTC\+08:00 · 出资方（股东） → 受资方（远山制造）

[`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit`

- **承接第 3 幕第 2 步**：受资方发出《出资缴付请求》

股东凭账户入账流水确认出资到账。

##### 出资到账确认

- 入账流水号：SIM\-EQUITY\-001
- 出资实收（分）：30000000
- 出资实际到账时刻：2026年6月1日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 4 幕 · 银行放款到账（production）</summary>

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

- **承接第 4 幕第 1 步**：借款人签署《借款约定》

远山制造向银行发出《银行放款请求》。

##### 银行放款请求

- 发起时间：2026年6月2日 09:30 UTC\+08:00
- 截止时间：2026年6月2日 17:00 UTC\+08:00
- 应放本金（分）：50000000（引自《借款约定》）

> **协同待办**：待贷款人于2026年6月2日 17:00 UTC\+08:00前接续放款到账确认。

#### 3. 贷款人确认《放款到账确认》

2026年6月2日 10:00 UTC\+08:00 · 贷款人（贷款银行） → 借款人（远山制造）

[`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit`

- **承接第 4 幕第 2 步**：借款人发出《银行放款请求》

银行凭账户入账流水确认放款到账。

##### 放款到账确认

- 入账流水号：SIM\-LOAN\-001
- 贷款实收（分）：50000000
- 贷款实际到账时刻：2026年6月2日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 5 幕 · 设备验收后现付（payroll）</summary>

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

- **承接第 5 幕第 1 步**：设备采购方签署《设备采购协议》

远山制造向供应商发出《设备采购请求》。

##### 设备采购请求

- 发起时间：2026年6月3日 10:00 UTC\+08:00
- 截止时间：2026年6月5日 17:00 UTC\+08:00

> **协同待办**：待设备供货方于2026年6月5日 17:00 UTC\+08:00前接续设备验收确认。

#### 3. 设备供货方确认《设备验收确认》

2026年6月5日 10:00 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance`

- **承接第 5 幕第 2 步**：设备采购方发出《设备采购请求》

供应商凭采购方验收单确认交付，设备单列固定资产。

##### 设备验收确认

- 采购方验收单号：SIM\-EQP\-ACCEPT\-001
- 固定资产编号：FA\-2026\-06\-001
- 设备实际验收时刻：2026年6月5日 10:00 UTC\+08:00

> **协同待办**：待设备供货方接续设备现付请求。

#### 4. 设备供货方请款《设备现付请求》

2026年6月5日 10:05 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request`

- **承接第 5 幕第 1 步**：设备采购方签署《设备采购协议》
- **承接第 5 幕第 3 步**：设备供货方确认《设备验收确认》

供应商凭《设备验收确认》向远山制造请款。

##### 设备现付请求

- 发起时间：2026年6月5日 10:05 UTC\+08:00
- 截止时间：2026年6月5日 10:05 UTC\+08:00
- 设备应付（分）：60000000（引自《设备采购协议》）

> **协同待办**：待设备采购方于2026年6月5日 10:05 UTC\+08:00前接续设备付款凭证。

#### 5. 设备采购方付款《设备付款凭证》

2026年6月5日 10:05 UTC\+08:00 · 设备采购方（远山制造） → 设备供货方（供应商）

[`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment`

- **承接第 1 幕第 3 步**：出资方确认《出资到账确认》
- **承接第 2 幕第 3 步**：贷款人确认《放款到账确认》
- **承接第 5 幕第 4 步**：设备供货方请款《设备现付请求》

远山制造凭两笔到账回执核对资金，现付设备款。

##### 设备付款凭证

- 银行付款回执号：SIM\-EQP\-DEBIT\-001
- 实付设备款（分）：60000000
- 实际付款时刻：2026年6月5日 10:05 UTC\+08:00
- 本次核对的付款后现金（分）：20000000（按「设备付款后现金核对」自动核算）
- 出资实收（分）：30000000（引自《出资到账确认》）
- 放款实收（分）：50000000（引自《放款到账确认》）

</details>

<details>
<summary>第 6 幕 · 设备验收后现付（production）</summary>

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

- **承接第 6 幕第 1 步**：设备采购方签署《设备采购协议》

远山制造向供应商发出《设备采购请求》。

##### 设备采购请求

- 发起时间：2026年6月3日 10:00 UTC\+08:00
- 截止时间：2026年6月5日 17:00 UTC\+08:00

> **协同待办**：待设备供货方于2026年6月5日 17:00 UTC\+08:00前接续设备验收确认。

#### 3. 设备供货方确认《设备验收确认》

2026年6月5日 10:00 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance`

- **承接第 6 幕第 2 步**：设备采购方发出《设备采购请求》

供应商凭采购方验收单确认交付，设备单列固定资产。

##### 设备验收确认

- 采购方验收单号：SIM\-EQP\-ACCEPT\-001
- 固定资产编号：FA\-2026\-06\-001
- 设备实际验收时刻：2026年6月5日 10:00 UTC\+08:00

> **协同待办**：待设备供货方接续设备现付请求。

#### 4. 设备供货方请款《设备现付请求》

2026年6月5日 10:05 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request`

- **承接第 6 幕第 1 步**：设备采购方签署《设备采购协议》
- **承接第 6 幕第 3 步**：设备供货方确认《设备验收确认》

供应商凭《设备验收确认》向远山制造请款。

##### 设备现付请求

- 发起时间：2026年6月5日 10:05 UTC\+08:00
- 截止时间：2026年6月5日 10:05 UTC\+08:00
- 设备应付（分）：60000000（引自《设备采购协议》）

> **协同待办**：待设备采购方于2026年6月5日 10:05 UTC\+08:00前接续设备付款凭证。

#### 5. 设备采购方付款《设备付款凭证》

2026年6月5日 10:05 UTC\+08:00 · 设备采购方（远山制造） → 设备供货方（供应商）

[`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment`

- **承接第 3 幕第 3 步**：出资方确认《出资到账确认》
- **承接第 4 幕第 3 步**：贷款人确认《放款到账确认》
- **承接第 6 幕第 4 步**：设备供货方请款《设备现付请求》

远山制造凭两笔到账回执核对资金，现付设备款。

##### 设备付款凭证

- 银行付款回执号：SIM\-EQP\-DEBIT\-001
- 实付设备款（分）：60000000
- 实际付款时刻：2026年6月5日 10:05 UTC\+08:00
- 本次核对的付款后现金（分）：20000000（按「设备付款后现金核对」自动核算）
- 出资实收（分）：30000000（引自《出资到账确认》）
- 放款实收（分）：50000000（引自《放款到账确认》）

</details>

<details>
<summary>第 7 幕 · 原料验收入库并确认应付（payroll）</summary>

#### 1. 原料采购方签署《原料赊购协议》

2026年6月4日 09:00 UTC\+08:00 · 原料采购方（远山制造） → 原料供货方（供应商）

[`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement`

远山制造与供应商签署《原料赊购协议》。

##### 原料赊购协议

- 一批原材料价款（分）：60000000
- 发生时间：2026年6月4日 09:00 UTC\+08:00

> **协同待办**：待接续原料采购请求、原料应付请求、整批领料确认，责任方待明确。

#### 2. 原料采购方发出《原料采购请求》

2026年6月4日 10:00 UTC\+08:00 · 原料采购方（远山制造） → 原料供货方（供应商）

[`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request`

- **承接第 7 幕第 1 步**：原料采购方签署《原料赊购协议》

远山制造向供应商发出《原料采购请求》。

##### 原料采购请求

- 发起时间：2026年6月4日 10:00 UTC\+08:00
- 截止时间：2026年6月8日 17:00 UTC\+08:00

> **协同待办**：待原料供货方于2026年6月8日 17:00 UTC\+08:00前接续原料验收入库确认。

#### 3. 原料供货方确认《原料验收入库确认》

2026年6月8日 10:00 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt`

- **承接第 7 幕第 2 步**：原料采购方发出《原料采购请求》

供应商凭采购方入库单确认本批原料已入库。

##### 原料验收入库确认

- 实际入库批数：1
- 采购方验收入库单号：SIM\-MAT\-IN\-001
- 实际验收入库时刻：2026年6月8日 10:00 UTC\+08:00

> **协同待办**：待接续原料应付请求、整批领料请求、整批领料确认，责任方待明确。

#### 4. 原料供货方请款《原料应付请求》

2026年6月8日 10:05 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable`

- **承接第 7 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 7 幕第 3 步**：原料供货方确认《原料验收入库确认》

供应商凭《原料验收入库确认》向远山制造请款。

##### 原料应付请求

- 发起时间：2026年6月8日 10:05 UTC\+08:00
- 原料应付款（分）：60000000（引自《原料赊购协议》）
- 截止时间：2026年7月8日 02:00 UTC（按「原料验收入库后30天到期」自动核算）

> **协同待办**：待原料采购方于2026年7月8日 02:00 UTC前接续原料实际付款确认。

</details>

<details>
<summary>第 8 幕 · 原料验收入库并确认应付（production）</summary>

#### 1. 原料采购方签署《原料赊购协议》

2026年6月4日 09:00 UTC\+08:00 · 原料采购方（远山制造） → 原料供货方（供应商）

[`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement`

远山制造与供应商签署《原料赊购协议》。

##### 原料赊购协议

- 一批原材料价款（分）：60000000
- 发生时间：2026年6月4日 09:00 UTC\+08:00

> **协同待办**：待接续原料采购请求、原料应付请求、整批领料确认，责任方待明确。

#### 2. 原料采购方发出《原料采购请求》

2026年6月4日 10:00 UTC\+08:00 · 原料采购方（远山制造） → 原料供货方（供应商）

[`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request`

- **承接第 8 幕第 1 步**：原料采购方签署《原料赊购协议》

远山制造向供应商发出《原料采购请求》。

##### 原料采购请求

- 发起时间：2026年6月4日 10:00 UTC\+08:00
- 截止时间：2026年6月8日 17:00 UTC\+08:00

> **协同待办**：待原料供货方于2026年6月8日 17:00 UTC\+08:00前接续原料验收入库确认。

#### 3. 原料供货方确认《原料验收入库确认》

2026年6月8日 10:00 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt`

- **承接第 8 幕第 2 步**：原料采购方发出《原料采购请求》

供应商凭采购方入库单确认本批原料已入库。

##### 原料验收入库确认

- 实际入库批数：1
- 采购方验收入库单号：SIM\-MAT\-IN\-001
- 实际验收入库时刻：2026年6月8日 10:00 UTC\+08:00

> **协同待办**：待接续原料应付请求、整批领料请求、整批领料确认，责任方待明确。

#### 4. 原料供货方请款《原料应付请求》

2026年6月8日 10:05 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable`

- **承接第 8 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 8 幕第 3 步**：原料供货方确认《原料验收入库确认》

供应商凭《原料验收入库确认》向远山制造请款。

##### 原料应付请求

- 发起时间：2026年6月8日 10:05 UTC\+08:00
- 原料应付款（分）：60000000（引自《原料赊购协议》）
- 截止时间：2026年7月8日 02:00 UTC（按「原料验收入库后30天到期」自动核算）

> **协同待办**：待原料采购方于2026年7月8日 02:00 UTC前接续原料实际付款确认。

</details>

<details>
<summary>第 9 幕 · 整批领料、工时核薪与完工入库（payroll）</summary>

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

- **承接第 7 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 9 幕第 1 步**：管理层签署《内部生产任务单》

管理层凭《原料验收入库确认》下达领料请求。

##### 整批领料请求

- 发起时间：2026年6月9日 08:45 UTC\+08:00
- 截止时间：2026年6月9日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月9日 17:00 UTC\+08:00前接续整批领料确认。

#### 3. 生产部门领用《整批领料确认》

2026年6月9日 09:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue`

- **承接第 7 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 7 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 9 幕第 2 步**：管理层下达《整批领料请求》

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

- **承接第 9 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 9 幕第 3 步**：生产部门领用《整批领料确认》

生产部门提交《报工核实请求》。

##### 报工核实请求

- 发起时间：2026年6月14日 15:00 UTC\+08:00
- 截止时间：2026年6月14日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月14日 17:00 UTC\+08:00前接续工时确认。

#### 5. 管理层确认《工时确认》

2026年6月14日 16:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation`

- **承接第 9 幕第 4 步**：生产部门报工《报工核实请求》

管理层签发《工时确认》。

##### 工时确认

- 确认工时：40
- 发生时间：2026年6月14日 16:00 UTC\+08:00

> **协同待办**：待接续直接工资核定请求、直接工资核定、直接工资应付请求，责任方待明确。

#### 6. 生产部门申请《直接工资核定请求》

2026年6月15日 08:30 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request`

- **承接第 9 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 9 幕第 5 步**：管理层确认《工时确认》

生产部门凭《工时确认》申请核薪。

##### 直接工资核定请求

- 发起时间：2026年6月15日 08:30 UTC\+08:00
- 截止时间：2026年6月15日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月15日 17:00 UTC\+08:00前接续直接工资核定。

#### 7. 管理层核定《直接工资核定》

2026年6月15日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment`

- **承接第 9 幕第 5 步**：管理层确认《工时确认》
- **承接第 9 幕第 6 步**：生产部门申请《直接工资核定请求》

管理层凭《工时确认》核定直接工资。

##### 直接工资核定

- 核定直接工资（分）：20000000
- 发生时间：2026年6月15日 09:00 UTC\+08:00

> **协同待办**：待接续完工入库请求、完工入库确认、直接工资应付请求，责任方待明确。

#### 8. 管理层发出《完工入库请求》

2026年6月16日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request`

- **承接第 9 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 9 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 9 幕第 7 步**：管理层核定《直接工资核定》

管理层发出《完工入库请求》。

##### 完工入库请求

- 发起时间：2026年6月16日 09:00 UTC\+08:00
- 截止时间：2026年6月16日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月16日 17:00 UTC\+08:00前接续完工入库确认。

#### 9. 生产部门确认《完工入库确认》

2026年6月16日 10:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt`

- **承接第 9 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 9 幕第 7 步**：管理层核定《直接工资核定》
- **承接第 9 幕第 8 步**：管理层发出《完工入库请求》

生产部门凭《整批领料确认》和《直接工资核定》确认完工入库。

##### 完工入库确认

- 完工入库批数：1
- 发生时间：2026年6月16日 10:00 UTC\+08:00
- 完工成本（分）：80000000（按「完工成本汇总」自动核算）

</details>

<details>
<summary>第 10 幕 · 整批领料、工时核薪与完工入库（production）</summary>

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

- **承接第 8 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 10 幕第 1 步**：管理层签署《内部生产任务单》

管理层凭《原料验收入库确认》下达领料请求。

##### 整批领料请求

- 发起时间：2026年6月9日 08:45 UTC\+08:00
- 截止时间：2026年6月9日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月9日 17:00 UTC\+08:00前接续整批领料确认。

#### 3. 生产部门领用《整批领料确认》

2026年6月9日 09:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue`

- **承接第 8 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 8 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 10 幕第 2 步**：管理层下达《整批领料请求》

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

- **承接第 10 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 10 幕第 3 步**：生产部门领用《整批领料确认》

生产部门提交《报工核实请求》。

##### 报工核实请求

- 发起时间：2026年6月14日 15:00 UTC\+08:00
- 截止时间：2026年6月14日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月14日 17:00 UTC\+08:00前接续工时确认。

#### 5. 管理层确认《工时确认》

2026年6月14日 16:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation`

- **承接第 10 幕第 4 步**：生产部门报工《报工核实请求》

管理层签发《工时确认》。

##### 工时确认

- 确认工时：40
- 发生时间：2026年6月14日 16:00 UTC\+08:00

> **协同待办**：待接续直接工资核定请求、直接工资核定，责任方待明确。

#### 6. 生产部门申请《直接工资核定请求》

2026年6月15日 08:30 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request`

- **承接第 10 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 10 幕第 5 步**：管理层确认《工时确认》

生产部门凭《工时确认》申请核薪。

##### 直接工资核定请求

- 发起时间：2026年6月15日 08:30 UTC\+08:00
- 截止时间：2026年6月15日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月15日 17:00 UTC\+08:00前接续直接工资核定。

#### 7. 管理层核定《直接工资核定》

2026年6月15日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment`

- **承接第 10 幕第 5 步**：管理层确认《工时确认》
- **承接第 10 幕第 6 步**：生产部门申请《直接工资核定请求》

管理层凭《工时确认》核定直接工资。

##### 直接工资核定

- 核定直接工资（分）：20000000
- 发生时间：2026年6月15日 09:00 UTC\+08:00

> **协同待办**：待接续完工入库请求、完工入库确认，责任方待明确。

#### 8. 管理层发出《完工入库请求》

2026年6月16日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request`

- **承接第 10 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 10 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 10 幕第 7 步**：管理层核定《直接工资核定》

管理层发出《完工入库请求》。

##### 完工入库请求

- 发起时间：2026年6月16日 09:00 UTC\+08:00
- 截止时间：2026年6月16日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月16日 17:00 UTC\+08:00前接续完工入库确认。

#### 9. 生产部门确认《完工入库确认》

2026年6月16日 10:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt`

- **承接第 10 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 10 幕第 7 步**：管理层核定《直接工资核定》
- **承接第 10 幕第 8 步**：管理层发出《完工入库请求》

生产部门凭《整批领料确认》和《直接工资核定》确认完工入库。

##### 完工入库确认

- 完工入库批数：1
- 发生时间：2026年6月16日 10:00 UTC\+08:00
- 完工成本（分）：80000000（按「完工成本汇总」自动核算）

> **协同待办**：待接续整批设备交付确认、客户合格验收确认，责任方待明确。

</details>

<details>
<summary>第 11 幕 · 凭工时核定直接工资应付（payroll）</summary>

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

- **承接第 9 幕第 5 步**：管理层确认《工时确认》
- **承接第 9 幕第 7 步**：管理层核定《直接工资核定》
- **承接第 11 幕第 1 步**：用人单位签署《薪酬协议》

员工凭《工时确认》和《直接工资核定》请款。

##### 直接工资应付请求

- 发起时间：2026年6月17日 10:00 UTC\+08:00
- 核定工资应付（分）：20000000（引自《直接工资核定》）
- 截止时间：2026年7月8日 02:00 UTC（按「沿用薪酬协议到期时刻」自动核算）

> **协同待办**：待用人单位于2026年7月8日 02:00 UTC前接续直接工资实付确认。

</details>

<details open>
<summary>第 12 幕 · 整批设备交付与客户验收</summary>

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

- **承接第 12 幕第 1 步**：销售方签署《整批设备销售协议》

客户按销售协议请求交付整批设备。

##### 整批设备交付请求

- 发起时间：2026年6月20日 08:30 UTC\+08:00
- 截止时间：2026年6月20日 17:00 UTC\+08:00

> **协同待办**：待销售方于2026年6月20日 17:00 UTC\+08:00前接续整批设备交付确认。

#### 3. 销售方交付《整批设备交付确认》

2026年6月20日 09:00 UTC\+08:00 · 销售方（远山制造） → 购买方（客户）

[`confirmEquipmentSalesDelivery`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-delivery-request~1confirmation/post) · `ev:confirm-equipment-sales-delivery`

- **承接第 10 幕第 9 步**：生产部门确认《完工入库确认》
- **承接第 12 幕第 2 步**：购买方请求《整批设备交付请求》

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

- **承接第 12 幕第 1 步**：销售方签署《整批设备销售协议》
- **承接第 12 幕第 3 步**：销售方交付《整批设备交付确认》

远山制造凭《整批设备交付确认》请客户验收。

##### 客户验收请求

- 发起时间：2026年6月20日 09:15 UTC\+08:00
- 截止时间：2026年6月20日 17:00 UTC\+08:00

> **协同待办**：待购买方于2026年6月20日 17:00 UTC\+08:00前接续客户合格验收确认。

#### 5. 购买方验收《客户合格验收确认》

2026年6月20日 10:00 UTC\+08:00 · 购买方（客户） → 销售方（远山制造）

[`confirmEquipmentSalesAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-acceptance-request~1confirmation/post) · `ev:confirm-equipment-sales-acceptance`

- **承接第 10 幕第 9 步**：生产部门确认《完工入库确认》
- **承接第 12 幕第 1 步**：销售方签署《整批设备销售协议》
- **承接第 12 幕第 3 步**：销售方交付《整批设备交付确认》
- **承接第 12 幕第 4 步**：销售方提请验收《客户验收请求》

客户签发《客户合格验收确认》，完成整批设备验收。

##### 客户合格验收确认

- 客户验收合格：是
- 发生时间：2026年6月20日 10:00 UTC\+08:00
- 本笔合同价（分）：100000000（引自《整批设备销售协议》）
- 结转成本（分）：80000000（按「验收结转成本」自动核算）
- 本批完工成本（分）：80000000（引自《完工入库确认》）
- 销售利润（分）：20000000（按「验收确认销售利润」自动核算）
- 确认收入（分）：100000000（按「验收确认收入」自动核算）

</details>

<a id="journey-production-management.cost-to-payroll"></a>

### 原料入库、生产成本与工资应付

起点故事 [`payroll-agreement.accrue`](story.md#story-payroll-agreement.accrue)

同一原料采购实例提供采购签约价、实际入库和原料应付。工资应付与完工成本共用同一生产任务的核薪结果。

- 前置绑定 `production` · 截至 `finish`
- 前置绑定 `production-task-agreement.batch#materials` · 截至 `payable`

```mermaid
flowchart TD
  s1["1. 受资方 · 出资约定"]
  s2["2. 受资方 · 出资缴付请求"]
  s1 --> s2
  s3["3. 出资方 · 出资到账确认"]
  s2 --> s3
  s4["4. 借款人 · 借款约定"]
  s3 --> s4
  s5["5. 借款人 · 银行放款请求"]
  s4 --> s5
  s6["6. 贷款人 · 放款到账确认"]
  s5 --> s6
  s7["7. 设备采购方 · 设备采购协议"]
  s6 --> s7
  s8["8. 设备采购方 · 设备采购请求"]
  s7 --> s8
  s9["9. 设备供货方 · 设备验收确认"]
  s8 --> s9
  s10["10. 设备供货方 · 设备现付请求"]
  s9 --> s10
  s11["11. 设备采购方 · 设备付款凭证"]
  s10 --> s11
  s12["12. 原料采购方 · 原料赊购协议"]
  s11 --> s12
  s13["13. 原料采购方 · 原料采购请求"]
  s12 --> s13
  s14["14. 原料供货方 · 原料验收入库确认"]
  s13 --> s14
  s15["15. 原料供货方 · 原料应付请求"]
  s14 --> s15
  s16["16. 管理层 · 内部生产任务单"]
  s15 --> s16
  s17["17. 管理层 · 整批领料请求"]
  s16 --> s17
  s18["18. 生产部门 · 整批领料确认"]
  s17 --> s18
  s19["19. 生产部门 · 报工核实请求"]
  s18 --> s19
  s20["20. 管理层 · 工时确认"]
  s19 --> s20
  s21["21. 生产部门 · 直接工资核定请求"]
  s20 --> s21
  s22["22. 管理层 · 直接工资核定"]
  s21 --> s22
  s23["23. 管理层 · 完工入库请求"]
  s22 --> s23
  s24["24. 生产部门 · 完工入库确认"]
  s23 --> s24
  s25["25. 用人单位 · 薪酬协议"]
  s24 --> s25
  s26["26. 员工 · 直接工资应付请求"]
  s25 --> s26
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-production-management.cost-to-payroll-step-1"></a>1 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `production/materials/device/equity#sign` | 受资方 · 出资约定 | [`signEquityAgreement`](../delivery/release/openapi.json#/paths/~1equity-agreements/post) · `ev:sign-equity-agreement` |
| <a id="journey-production-management.cost-to-payroll-step-2"></a>2 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `production/materials/device/equity#request` | 受资方 · 出资缴付请求 | [`requestContributionRequest`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request/post) · `ev:request-contribution-request` |
| <a id="journey-production-management.cost-to-payroll-step-3"></a>3 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `production/materials/device/equity#credit` | 出资方 · 出资到账确认 | [`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit` |
| <a id="journey-production-management.cost-to-payroll-step-4"></a>4 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `production/materials/device/loan#sign` | 借款人 · 借款约定 | [`signLoanAgreement`](../delivery/release/openapi.json#/paths/~1loan-agreements/post) · `ev:sign-loan-agreement` |
| <a id="journey-production-management.cost-to-payroll-step-5"></a>5 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `production/materials/device/loan#request` | 借款人 · 银行放款请求 | [`requestDrawdownRequest`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request/post) · `ev:request-drawdown-request` |
| <a id="journey-production-management.cost-to-payroll-step-6"></a>6 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `production/materials/device/loan#credit` | 贷款人 · 放款到账确认 | [`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit` |
| <a id="journey-production-management.cost-to-payroll-step-7"></a>7 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `production/materials/device#sign` | 设备采购方 · 设备采购协议 | [`signEquipmentAgreement`](../delivery/release/openapi.json#/paths/~1equipment-agreements/post) · `ev:sign-equipment-agreement` |
| <a id="journey-production-management.cost-to-payroll-step-8"></a>8 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `production/materials/device#order` | 设备采购方 · 设备采购请求 | [`requestEquipmentPurchaseRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-purchase-requests/post) · `ev:request-equipment-purchase-request` |
| <a id="journey-production-management.cost-to-payroll-step-9"></a>9 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `production/materials/device#accept` | 设备供货方 · 设备验收确认 | [`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance` |
| <a id="journey-production-management.cost-to-payroll-step-10"></a>10 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `production/materials/device#request-payment` | 设备供货方 · 设备现付请求 | [`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request` |
| <a id="journey-production-management.cost-to-payroll-step-11"></a>11 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `production/materials/device#pay` | 设备采购方 · 设备付款凭证 | [`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment` |
| <a id="journey-production-management.cost-to-payroll-step-12"></a>12 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `production/materials#sign` | 原料采购方 · 原料赊购协议 | [`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement` |
| <a id="journey-production-management.cost-to-payroll-step-13"></a>13 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `production/materials#order` | 原料采购方 · 原料采购请求 | [`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request` |
| <a id="journey-production-management.cost-to-payroll-step-14"></a>14 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `production/materials#receive` | 原料供货方 · 原料验收入库确认 | [`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt` |
| <a id="journey-production-management.cost-to-payroll-step-15"></a>15 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `production/materials#payable` | 原料供货方 · 原料应付请求 | [`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable` |
| <a id="journey-production-management.cost-to-payroll-step-16"></a>16 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#task` | 管理层 · 内部生产任务单 | [`signProductionTaskTerms`](../delivery/release/openapi.json#/paths/~1production-task-termses/post) · `ev:sign-production-task-terms` |
| <a id="journey-production-management.cost-to-payroll-step-17"></a>17 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#issue-request` | 管理层 · 整批领料请求 | [`requestTaskMaterialRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-material-requests/post) · `ev:request-task-material-request` |
| <a id="journey-production-management.cost-to-payroll-step-18"></a>18 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#issue` | 生产部门 · 整批领料确认 | [`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue` |
| <a id="journey-production-management.cost-to-payroll-step-19"></a>19 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#hours-request` | 生产部门 · 报工核实请求 | [`requestTaskHoursRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-hours-requests/post) · `ev:request-task-hours-request` |
| <a id="journey-production-management.cost-to-payroll-step-20"></a>20 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#hours` | 管理层 · 工时确认 | [`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation` |
| <a id="journey-production-management.cost-to-payroll-step-21"></a>21 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#wage-request` | 生产部门 · 直接工资核定请求 | [`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request` |
| <a id="journey-production-management.cost-to-payroll-step-22"></a>22 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#assess` | 管理层 · 直接工资核定 | [`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment` |
| <a id="journey-production-management.cost-to-payroll-step-23"></a>23 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#finish-request` | 管理层 · 完工入库请求 | [`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request` |
| <a id="journey-production-management.cost-to-payroll-step-24"></a>24 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `production#finish` | 生产部门 · 完工入库确认 | [`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt` |
| <a id="journey-production-management.cost-to-payroll-step-25"></a>25 | 薪酬约定 · [凭工时核定直接工资应付](story.md#story-payroll-agreement.accrue) | `payroll-agreement.accrue#sign` | 用人单位 · 薪酬协议 | [`signPayrollTerms`](../delivery/release/openapi.json#/paths/~1payroll-termses/post) · `ev:sign-payroll-terms` |
| <a id="journey-production-management.cost-to-payroll-step-26"></a>26 | 薪酬约定 · [凭工时核定直接工资应付](story.md#story-payroll-agreement.accrue) | `payroll-agreement.accrue#payable` | 员工 · 直接工资应付请求 | [`requestPayrollWagePayable`](../delivery/release/openapi.json#/paths/~1payroll-termses~1%7BcontractId%7D~1payroll-wage-payable/post) · `ev:request-payroll-wage-payable` |

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 股东出资到账（production） | 股东出资约定 | 3 | 出资到账确认（出资实收（分） 30000000） | 第 3 幕 |
| 2 | 银行放款到账（production） | 银行借款约定 | 3 | 放款到账确认（贷款实收（分） 50000000） | 第 3 幕 |
| 3 | 设备验收后现付（production） | 设备采购约定 | 5 | 设备付款凭证（实付设备款（分） 60000000、本次核对的付款后现金（分） 20000000、出资实收（分） 30000000、放款实收（分） 50000000） | — |
| 4 | 原料验收入库并确认应付（production） | 原料赊购约定 | 4 | 原料赊购协议（一批原材料价款（分） 60000000）、原料验收入库确认（实际入库批数 1）、原料应付请求（原料应付款（分） 60000000） | 第 5 幕 |
| 5 | 整批领料、工时核薪与完工入库（production） | 内部生产任务约定 | 9 | 工时确认（确认工时 40）、直接工资核定（核定直接工资（分） 20000000）、完工入库确认（完工入库批数 1、完工成本（分） 80000000） | 第 6 幕 |
| 6 | 凭工时核定直接工资应付 | 薪酬约定 | 2 | 直接工资应付请求（核定工资应付（分） 20000000） | — |

<details>
<summary>第 1 幕 · 股东出资到账（production）</summary>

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

- **承接第 1 幕第 1 步**：受资方签署《出资约定》

远山制造向股东发出《出资缴付请求》。

##### 出资缴付请求

- 发起时间：2026年6月1日 09:30 UTC\+08:00
- 截止时间：2026年6月1日 17:00 UTC\+08:00
- 应缴出资（分）：30000000（引自《出资约定》）

> **协同待办**：待出资方于2026年6月1日 17:00 UTC\+08:00前接续出资到账确认。

#### 3. 出资方确认《出资到账确认》

2026年6月1日 10:00 UTC\+08:00 · 出资方（股东） → 受资方（远山制造）

[`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit`

- **承接第 1 幕第 2 步**：受资方发出《出资缴付请求》

股东凭账户入账流水确认出资到账。

##### 出资到账确认

- 入账流水号：SIM\-EQUITY\-001
- 出资实收（分）：30000000
- 出资实际到账时刻：2026年6月1日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 2 幕 · 银行放款到账（production）</summary>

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

- **承接第 2 幕第 1 步**：借款人签署《借款约定》

远山制造向银行发出《银行放款请求》。

##### 银行放款请求

- 发起时间：2026年6月2日 09:30 UTC\+08:00
- 截止时间：2026年6月2日 17:00 UTC\+08:00
- 应放本金（分）：50000000（引自《借款约定》）

> **协同待办**：待贷款人于2026年6月2日 17:00 UTC\+08:00前接续放款到账确认。

#### 3. 贷款人确认《放款到账确认》

2026年6月2日 10:00 UTC\+08:00 · 贷款人（贷款银行） → 借款人（远山制造）

[`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit`

- **承接第 2 幕第 2 步**：借款人发出《银行放款请求》

银行凭账户入账流水确认放款到账。

##### 放款到账确认

- 入账流水号：SIM\-LOAN\-001
- 贷款实收（分）：50000000
- 贷款实际到账时刻：2026年6月2日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 3 幕 · 设备验收后现付（production）</summary>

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

- **承接第 3 幕第 1 步**：设备采购方签署《设备采购协议》

远山制造向供应商发出《设备采购请求》。

##### 设备采购请求

- 发起时间：2026年6月3日 10:00 UTC\+08:00
- 截止时间：2026年6月5日 17:00 UTC\+08:00

> **协同待办**：待设备供货方于2026年6月5日 17:00 UTC\+08:00前接续设备验收确认。

#### 3. 设备供货方确认《设备验收确认》

2026年6月5日 10:00 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance`

- **承接第 3 幕第 2 步**：设备采购方发出《设备采购请求》

供应商凭采购方验收单确认交付，设备单列固定资产。

##### 设备验收确认

- 采购方验收单号：SIM\-EQP\-ACCEPT\-001
- 固定资产编号：FA\-2026\-06\-001
- 设备实际验收时刻：2026年6月5日 10:00 UTC\+08:00

> **协同待办**：待设备供货方接续设备现付请求。

#### 4. 设备供货方请款《设备现付请求》

2026年6月5日 10:05 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request`

- **承接第 3 幕第 1 步**：设备采购方签署《设备采购协议》
- **承接第 3 幕第 3 步**：设备供货方确认《设备验收确认》

供应商凭《设备验收确认》向远山制造请款。

##### 设备现付请求

- 发起时间：2026年6月5日 10:05 UTC\+08:00
- 截止时间：2026年6月5日 10:05 UTC\+08:00
- 设备应付（分）：60000000（引自《设备采购协议》）

> **协同待办**：待设备采购方于2026年6月5日 10:05 UTC\+08:00前接续设备付款凭证。

#### 5. 设备采购方付款《设备付款凭证》

2026年6月5日 10:05 UTC\+08:00 · 设备采购方（远山制造） → 设备供货方（供应商）

[`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment`

- **承接第 1 幕第 3 步**：出资方确认《出资到账确认》
- **承接第 2 幕第 3 步**：贷款人确认《放款到账确认》
- **承接第 3 幕第 4 步**：设备供货方请款《设备现付请求》

远山制造凭两笔到账回执核对资金，现付设备款。

##### 设备付款凭证

- 银行付款回执号：SIM\-EQP\-DEBIT\-001
- 实付设备款（分）：60000000
- 实际付款时刻：2026年6月5日 10:05 UTC\+08:00
- 本次核对的付款后现金（分）：20000000（按「设备付款后现金核对」自动核算）
- 出资实收（分）：30000000（引自《出资到账确认》）
- 放款实收（分）：50000000（引自《放款到账确认》）

</details>

<details>
<summary>第 4 幕 · 原料验收入库并确认应付（production）</summary>

#### 1. 原料采购方签署《原料赊购协议》

2026年6月4日 09:00 UTC\+08:00 · 原料采购方（远山制造） → 原料供货方（供应商）

[`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement`

远山制造与供应商签署《原料赊购协议》。

##### 原料赊购协议

- 一批原材料价款（分）：60000000
- 发生时间：2026年6月4日 09:00 UTC\+08:00

> **协同待办**：待接续原料采购请求、原料应付请求、整批领料确认，责任方待明确。

#### 2. 原料采购方发出《原料采购请求》

2026年6月4日 10:00 UTC\+08:00 · 原料采购方（远山制造） → 原料供货方（供应商）

[`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request`

- **承接第 4 幕第 1 步**：原料采购方签署《原料赊购协议》

远山制造向供应商发出《原料采购请求》。

##### 原料采购请求

- 发起时间：2026年6月4日 10:00 UTC\+08:00
- 截止时间：2026年6月8日 17:00 UTC\+08:00

> **协同待办**：待原料供货方于2026年6月8日 17:00 UTC\+08:00前接续原料验收入库确认。

#### 3. 原料供货方确认《原料验收入库确认》

2026年6月8日 10:00 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt`

- **承接第 4 幕第 2 步**：原料采购方发出《原料采购请求》

供应商凭采购方入库单确认本批原料已入库。

##### 原料验收入库确认

- 实际入库批数：1
- 采购方验收入库单号：SIM\-MAT\-IN\-001
- 实际验收入库时刻：2026年6月8日 10:00 UTC\+08:00

> **协同待办**：待接续原料应付请求、整批领料请求、整批领料确认，责任方待明确。

#### 4. 原料供货方请款《原料应付请求》

2026年6月8日 10:05 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable`

- **承接第 4 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 4 幕第 3 步**：原料供货方确认《原料验收入库确认》

供应商凭《原料验收入库确认》向远山制造请款。

##### 原料应付请求

- 发起时间：2026年6月8日 10:05 UTC\+08:00
- 原料应付款（分）：60000000（引自《原料赊购协议》）
- 截止时间：2026年7月8日 02:00 UTC（按「原料验收入库后30天到期」自动核算）

> **协同待办**：待原料采购方于2026年7月8日 02:00 UTC前接续原料实际付款确认。

</details>

<details>
<summary>第 5 幕 · 整批领料、工时核薪与完工入库（production）</summary>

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

- **承接第 4 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 5 幕第 1 步**：管理层签署《内部生产任务单》

管理层凭《原料验收入库确认》下达领料请求。

##### 整批领料请求

- 发起时间：2026年6月9日 08:45 UTC\+08:00
- 截止时间：2026年6月9日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月9日 17:00 UTC\+08:00前接续整批领料确认。

#### 3. 生产部门领用《整批领料确认》

2026年6月9日 09:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue`

- **承接第 4 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 4 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 5 幕第 2 步**：管理层下达《整批领料请求》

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

- **承接第 5 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 5 幕第 3 步**：生产部门领用《整批领料确认》

生产部门提交《报工核实请求》。

##### 报工核实请求

- 发起时间：2026年6月14日 15:00 UTC\+08:00
- 截止时间：2026年6月14日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月14日 17:00 UTC\+08:00前接续工时确认。

#### 5. 管理层确认《工时确认》

2026年6月14日 16:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation`

- **承接第 5 幕第 4 步**：生产部门报工《报工核实请求》

管理层签发《工时确认》。

##### 工时确认

- 确认工时：40
- 发生时间：2026年6月14日 16:00 UTC\+08:00

> **协同待办**：待接续直接工资核定请求、直接工资核定、直接工资应付请求，责任方待明确。

#### 6. 生产部门申请《直接工资核定请求》

2026年6月15日 08:30 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request`

- **承接第 5 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 5 幕第 5 步**：管理层确认《工时确认》

生产部门凭《工时确认》申请核薪。

##### 直接工资核定请求

- 发起时间：2026年6月15日 08:30 UTC\+08:00
- 截止时间：2026年6月15日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月15日 17:00 UTC\+08:00前接续直接工资核定。

#### 7. 管理层核定《直接工资核定》

2026年6月15日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment`

- **承接第 5 幕第 5 步**：管理层确认《工时确认》
- **承接第 5 幕第 6 步**：生产部门申请《直接工资核定请求》

管理层凭《工时确认》核定直接工资。

##### 直接工资核定

- 核定直接工资（分）：20000000
- 发生时间：2026年6月15日 09:00 UTC\+08:00

> **协同待办**：待接续完工入库请求、完工入库确认、直接工资应付请求，责任方待明确。

#### 8. 管理层发出《完工入库请求》

2026年6月16日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request`

- **承接第 5 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 5 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 5 幕第 7 步**：管理层核定《直接工资核定》

管理层发出《完工入库请求》。

##### 完工入库请求

- 发起时间：2026年6月16日 09:00 UTC\+08:00
- 截止时间：2026年6月16日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月16日 17:00 UTC\+08:00前接续完工入库确认。

#### 9. 生产部门确认《完工入库确认》

2026年6月16日 10:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt`

- **承接第 5 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 5 幕第 7 步**：管理层核定《直接工资核定》
- **承接第 5 幕第 8 步**：管理层发出《完工入库请求》

生产部门凭《整批领料确认》和《直接工资核定》确认完工入库。

##### 完工入库确认

- 完工入库批数：1
- 发生时间：2026年6月16日 10:00 UTC\+08:00
- 完工成本（分）：80000000（按「完工成本汇总」自动核算）

</details>

<details open>
<summary>第 6 幕 · 凭工时核定直接工资应付</summary>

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

- **承接第 5 幕第 5 步**：管理层确认《工时确认》
- **承接第 5 幕第 7 步**：管理层核定《直接工资核定》
- **承接第 6 幕第 1 步**：用人单位签署《薪酬协议》

员工凭《工时确认》和《直接工资核定》请款。

##### 直接工资应付请求

- 发起时间：2026年6月17日 10:00 UTC\+08:00
- 核定工资应付（分）：20000000（引自《直接工资核定》）
- 截止时间：2026年7月8日 02:00 UTC（按「沿用薪酬协议到期时刻」自动核算）

> **协同待办**：待用人单位于2026年7月8日 02:00 UTC前接续直接工资实付确认。

</details>
