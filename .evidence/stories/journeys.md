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

##### 客户合格验收确认（扮演：验收及结转依据）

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

## 异常与补救旅程

<a id="journey-financial-accounting"></a>

### 财务核算全程

起点故事 [`financial-accounting.handoff`](story.md#story-financial-accounting.handoff)

Financial Accounting 沿同一笔订单查看生产与完工入库、客户合格验收、银行部分到账和到期核对，最后查看财务人员提交原三笔明细、财务负责人签发《财务核对结果》。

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
  s13["13. 受资方 · 出资约定"]
  s12 --> s13
  s14["14. 受资方 · 出资缴付请求"]
  s13 --> s14
  s15["15. 出资方 · 出资到账确认"]
  s14 --> s15
  s16["16. 借款人 · 借款约定"]
  s15 --> s16
  s17["17. 借款人 · 银行放款请求"]
  s16 --> s17
  s18["18. 贷款人 · 放款到账确认"]
  s17 --> s18
  s19["19. 受资方 · 出资约定"]
  s18 --> s19
  s20["20. 受资方 · 出资缴付请求"]
  s19 --> s20
  s21["21. 出资方 · 出资到账确认"]
  s20 --> s21
  s22["22. 借款人 · 借款约定"]
  s21 --> s22
  s23["23. 借款人 · 银行放款请求"]
  s22 --> s23
  s24["24. 贷款人 · 放款到账确认"]
  s23 --> s24
  s25["25. 受资方 · 出资约定"]
  s24 --> s25
  s26["26. 受资方 · 出资缴付请求"]
  s25 --> s26
  s27["27. 出资方 · 出资到账确认"]
  s26 --> s27
  s28["28. 借款人 · 借款约定"]
  s27 --> s28
  s29["29. 借款人 · 银行放款请求"]
  s28 --> s29
  s30["30. 贷款人 · 放款到账确认"]
  s29 --> s30
  s31["31. 设备采购方 · 设备采购协议"]
  s30 --> s31
  s32["32. 设备采购方 · 设备采购请求"]
  s31 --> s32
  s33["33. 设备供货方 · 设备验收确认"]
  s32 --> s33
  s34["34. 设备供货方 · 设备现付请求"]
  s33 --> s34
  s35["35. 设备采购方 · 设备付款凭证"]
  s34 --> s35
  s36["36. 设备采购方 · 设备采购协议"]
  s35 --> s36
  s37["37. 设备采购方 · 设备采购请求"]
  s36 --> s37
  s38["38. 设备供货方 · 设备验收确认"]
  s37 --> s38
  s39["39. 设备供货方 · 设备现付请求"]
  s38 --> s39
  s40["40. 设备采购方 · 设备付款凭证"]
  s39 --> s40
  s41["41. 设备采购方 · 设备采购协议"]
  s40 --> s41
  s42["42. 设备采购方 · 设备采购请求"]
  s41 --> s42
  s43["43. 设备供货方 · 设备验收确认"]
  s42 --> s43
  s44["44. 设备供货方 · 设备现付请求"]
  s43 --> s44
  s45["45. 设备采购方 · 设备付款凭证"]
  s44 --> s45
  s46["46. 设备采购方 · 设备采购协议"]
  s45 --> s46
  s47["47. 设备采购方 · 设备采购请求"]
  s46 --> s47
  s48["48. 设备供货方 · 设备验收确认"]
  s47 --> s48
  s49["49. 设备供货方 · 设备现付请求"]
  s48 --> s49
  s50["50. 设备采购方 · 设备付款凭证"]
  s49 --> s50
  s51["51. 设备采购方 · 设备采购协议"]
  s50 --> s51
  s52["52. 设备采购方 · 设备采购请求"]
  s51 --> s52
  s53["53. 设备供货方 · 设备验收确认"]
  s52 --> s53
  s54["54. 设备供货方 · 设备现付请求"]
  s53 --> s54
  s55["55. 设备采购方 · 设备付款凭证"]
  s54 --> s55
  s56["56. 原料采购方 · 原料赊购协议"]
  s55 --> s56
  s57["57. 原料采购方 · 原料采购请求"]
  s56 --> s57
  s58["58. 原料供货方 · 原料验收入库确认"]
  s57 --> s58
  s59["59. 原料供货方 · 原料应付请求"]
  s58 --> s59
  s60["60. 原料采购方 · 原料赊购协议"]
  s59 --> s60
  s61["61. 原料采购方 · 原料采购请求"]
  s60 --> s61
  s62["62. 原料供货方 · 原料验收入库确认"]
  s61 --> s62
  s63["63. 原料供货方 · 原料应付请求"]
  s62 --> s63
  s64["64. 原料采购方 · 原料赊购协议"]
  s63 --> s64
  s65["65. 原料采购方 · 原料采购请求"]
  s64 --> s65
  s66["66. 原料供货方 · 原料验收入库确认"]
  s65 --> s66
  s67["67. 原料供货方 · 原料应付请求"]
  s66 --> s67
  s68["68. 原料采购方 · 原料赊购协议"]
  s67 --> s68
  s69["69. 原料采购方 · 原料采购请求"]
  s68 --> s69
  s70["70. 原料供货方 · 原料验收入库确认"]
  s69 --> s70
  s71["71. 原料供货方 · 原料应付请求"]
  s70 --> s71
  s72["72. 管理层 · 内部生产任务单"]
  s71 --> s72
  s73["73. 管理层 · 整批领料请求"]
  s72 --> s73
  s74["74. 生产部门 · 整批领料确认"]
  s73 --> s74
  s75["75. 生产部门 · 报工核实请求"]
  s74 --> s75
  s76["76. 管理层 · 工时确认"]
  s75 --> s76
  s77["77. 生产部门 · 直接工资核定请求"]
  s76 --> s77
  s78["78. 管理层 · 直接工资核定"]
  s77 --> s78
  s79["79. 管理层 · 完工入库请求"]
  s78 --> s79
  s80["80. 生产部门 · 完工入库确认"]
  s79 --> s80
  s81["81. 管理层 · 内部生产任务单"]
  s80 --> s81
  s82["82. 管理层 · 整批领料请求"]
  s81 --> s82
  s83["83. 生产部门 · 整批领料确认"]
  s82 --> s83
  s84["84. 生产部门 · 报工核实请求"]
  s83 --> s84
  s85["85. 管理层 · 工时确认"]
  s84 --> s85
  s86["86. 生产部门 · 直接工资核定请求"]
  s85 --> s86
  s87["87. 管理层 · 直接工资核定"]
  s86 --> s87
  s88["88. 管理层 · 完工入库请求"]
  s87 --> s88
  s89["89. 生产部门 · 完工入库确认"]
  s88 --> s89
  s90["90. 管理层 · 内部生产任务单"]
  s89 --> s90
  s91["91. 管理层 · 整批领料请求"]
  s90 --> s91
  s92["92. 生产部门 · 整批领料确认"]
  s91 --> s92
  s93["93. 生产部门 · 报工核实请求"]
  s92 --> s93
  s94["94. 管理层 · 工时确认"]
  s93 --> s94
  s95["95. 生产部门 · 直接工资核定请求"]
  s94 --> s95
  s96["96. 管理层 · 直接工资核定"]
  s95 --> s96
  s97["97. 管理层 · 完工入库请求"]
  s96 --> s97
  s98["98. 生产部门 · 完工入库确认"]
  s97 --> s98
  s99["99. 用人单位 · 薪酬协议"]
  s98 --> s99
  s100["100. 员工 · 直接工资应付请求"]
  s99 --> s100
  s101["101. 用人单位 · 薪酬协议"]
  s100 --> s101
  s102["102. 员工 · 直接工资应付请求"]
  s101 --> s102
  s103["103. 销售方 · 整批设备销售协议"]
  s102 --> s103
  s104["104. 购买方 · 整批设备交付请求"]
  s103 --> s104
  s105["105. 销售方 · 整批设备交付确认"]
  s104 --> s105
  s106["106. 销售方 · 客户验收请求"]
  s105 --> s106
  s107["107. 购买方 · 客户合格验收确认"]
  s106 --> s107
  s108["108. 销售方 · 销售回款请求"]
  s107 --> s108
  s109["109. 购买方 · 客户回款到账确认"]
  s108 --> s109
  s110["110. 购买方 · 到期回款核对确认"]
  s109 --> s110
  s111["111. 财务人员 · 财务核算交接约定"]
  s110 --> s111
  s112["112. 财务人员 · 财务明细交接单"]
  s111 --> s112
  s113["113. 财务负责人 · 财务核对结果"]
  s112 --> s113
```

| 步骤 | 上下文与故事 | 步骤引用 | 执行方与凭证 | operationId 与 HAL rel |
| --- | --- | --- | --- | --- |
| <a id="journey-financial-accounting-step-1"></a>1 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/sale/payroll/production/materials/device/equity#sign` | 受资方 · 出资约定 | [`signEquityAgreement`](../delivery/release/openapi.json#/paths/~1equity-agreements/post) · `ev:sign-equity-agreement` |
| <a id="journey-financial-accounting-step-2"></a>2 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/sale/payroll/production/materials/device/equity#request` | 受资方 · 出资缴付请求 | [`requestContributionRequest`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request/post) · `ev:request-contribution-request` |
| <a id="journey-financial-accounting-step-3"></a>3 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/sale/payroll/production/materials/device/equity#credit` | 出资方 · 出资到账确认 | [`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit` |
| <a id="journey-financial-accounting-step-4"></a>4 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/sale/payroll/production/materials/device/loan#sign` | 借款人 · 借款约定 | [`signLoanAgreement`](../delivery/release/openapi.json#/paths/~1loan-agreements/post) · `ev:sign-loan-agreement` |
| <a id="journey-financial-accounting-step-5"></a>5 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/sale/payroll/production/materials/device/loan#request` | 借款人 · 银行放款请求 | [`requestDrawdownRequest`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request/post) · `ev:request-drawdown-request` |
| <a id="journey-financial-accounting-step-6"></a>6 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/sale/payroll/production/materials/device/loan#credit` | 贷款人 · 放款到账确认 | [`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit` |
| <a id="journey-financial-accounting-step-7"></a>7 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/sale/production/materials/device/equity#sign` | 受资方 · 出资约定 | [`signEquityAgreement`](../delivery/release/openapi.json#/paths/~1equity-agreements/post) · `ev:sign-equity-agreement` |
| <a id="journey-financial-accounting-step-8"></a>8 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/sale/production/materials/device/equity#request` | 受资方 · 出资缴付请求 | [`requestContributionRequest`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request/post) · `ev:request-contribution-request` |
| <a id="journey-financial-accounting-step-9"></a>9 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/sale/production/materials/device/equity#credit` | 出资方 · 出资到账确认 | [`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit` |
| <a id="journey-financial-accounting-step-10"></a>10 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/sale/production/materials/device/loan#sign` | 借款人 · 借款约定 | [`signLoanAgreement`](../delivery/release/openapi.json#/paths/~1loan-agreements/post) · `ev:sign-loan-agreement` |
| <a id="journey-financial-accounting-step-11"></a>11 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/sale/production/materials/device/loan#request` | 借款人 · 银行放款请求 | [`requestDrawdownRequest`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request/post) · `ev:request-drawdown-request` |
| <a id="journey-financial-accounting-step-12"></a>12 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/sale/production/materials/device/loan#credit` | 贷款人 · 放款到账确认 | [`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit` |
| <a id="journey-financial-accounting-step-13"></a>13 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/device/equity#sign` | 受资方 · 出资约定 | [`signEquityAgreement`](../delivery/release/openapi.json#/paths/~1equity-agreements/post) · `ev:sign-equity-agreement` |
| <a id="journey-financial-accounting-step-14"></a>14 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/device/equity#request` | 受资方 · 出资缴付请求 | [`requestContributionRequest`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request/post) · `ev:request-contribution-request` |
| <a id="journey-financial-accounting-step-15"></a>15 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/device/equity#credit` | 出资方 · 出资到账确认 | [`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit` |
| <a id="journey-financial-accounting-step-16"></a>16 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/device/loan#sign` | 借款人 · 借款约定 | [`signLoanAgreement`](../delivery/release/openapi.json#/paths/~1loan-agreements/post) · `ev:sign-loan-agreement` |
| <a id="journey-financial-accounting-step-17"></a>17 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/device/loan#request` | 借款人 · 银行放款请求 | [`requestDrawdownRequest`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request/post) · `ev:request-drawdown-request` |
| <a id="journey-financial-accounting-step-18"></a>18 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/device/loan#credit` | 贷款人 · 放款到账确认 | [`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit` |
| <a id="journey-financial-accounting-step-19"></a>19 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/materials/device/equity#sign` | 受资方 · 出资约定 | [`signEquityAgreement`](../delivery/release/openapi.json#/paths/~1equity-agreements/post) · `ev:sign-equity-agreement` |
| <a id="journey-financial-accounting-step-20"></a>20 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/materials/device/equity#request` | 受资方 · 出资缴付请求 | [`requestContributionRequest`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request/post) · `ev:request-contribution-request` |
| <a id="journey-financial-accounting-step-21"></a>21 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/materials/device/equity#credit` | 出资方 · 出资到账确认 | [`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit` |
| <a id="journey-financial-accounting-step-22"></a>22 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/materials/device/loan#sign` | 借款人 · 借款约定 | [`signLoanAgreement`](../delivery/release/openapi.json#/paths/~1loan-agreements/post) · `ev:sign-loan-agreement` |
| <a id="journey-financial-accounting-step-23"></a>23 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/materials/device/loan#request` | 借款人 · 银行放款请求 | [`requestDrawdownRequest`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request/post) · `ev:request-drawdown-request` |
| <a id="journey-financial-accounting-step-24"></a>24 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/materials/device/loan#credit` | 贷款人 · 放款到账确认 | [`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit` |
| <a id="journey-financial-accounting-step-25"></a>25 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/payroll/production/materials/device/equity#sign` | 受资方 · 出资约定 | [`signEquityAgreement`](../delivery/release/openapi.json#/paths/~1equity-agreements/post) · `ev:sign-equity-agreement` |
| <a id="journey-financial-accounting-step-26"></a>26 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/payroll/production/materials/device/equity#request` | 受资方 · 出资缴付请求 | [`requestContributionRequest`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request/post) · `ev:request-contribution-request` |
| <a id="journey-financial-accounting-step-27"></a>27 | 股东出资约定 · [股东出资到账](story.md#story-equity-funding.receipt) | `payment/payroll/production/materials/device/equity#credit` | 出资方 · 出资到账确认 | [`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit` |
| <a id="journey-financial-accounting-step-28"></a>28 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/payroll/production/materials/device/loan#sign` | 借款人 · 借款约定 | [`signLoanAgreement`](../delivery/release/openapi.json#/paths/~1loan-agreements/post) · `ev:sign-loan-agreement` |
| <a id="journey-financial-accounting-step-29"></a>29 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/payroll/production/materials/device/loan#request` | 借款人 · 银行放款请求 | [`requestDrawdownRequest`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request/post) · `ev:request-drawdown-request` |
| <a id="journey-financial-accounting-step-30"></a>30 | 银行借款约定 · [银行放款到账](story.md#story-bank-borrowing.receipt) | `payment/payroll/production/materials/device/loan#credit` | 贷款人 · 放款到账确认 | [`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit` |
| <a id="journey-financial-accounting-step-31"></a>31 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/sale/payroll/production/materials/device#sign` | 设备采购方 · 设备采购协议 | [`signEquipmentAgreement`](../delivery/release/openapi.json#/paths/~1equipment-agreements/post) · `ev:sign-equipment-agreement` |
| <a id="journey-financial-accounting-step-32"></a>32 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/sale/payroll/production/materials/device#order` | 设备采购方 · 设备采购请求 | [`requestEquipmentPurchaseRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-purchase-requests/post) · `ev:request-equipment-purchase-request` |
| <a id="journey-financial-accounting-step-33"></a>33 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/sale/payroll/production/materials/device#accept` | 设备供货方 · 设备验收确认 | [`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance` |
| <a id="journey-financial-accounting-step-34"></a>34 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/sale/payroll/production/materials/device#request-payment` | 设备供货方 · 设备现付请求 | [`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request` |
| <a id="journey-financial-accounting-step-35"></a>35 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/sale/payroll/production/materials/device#pay` | 设备采购方 · 设备付款凭证 | [`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment` |
| <a id="journey-financial-accounting-step-36"></a>36 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/sale/production/materials/device#sign` | 设备采购方 · 设备采购协议 | [`signEquipmentAgreement`](../delivery/release/openapi.json#/paths/~1equipment-agreements/post) · `ev:sign-equipment-agreement` |
| <a id="journey-financial-accounting-step-37"></a>37 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/sale/production/materials/device#order` | 设备采购方 · 设备采购请求 | [`requestEquipmentPurchaseRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-purchase-requests/post) · `ev:request-equipment-purchase-request` |
| <a id="journey-financial-accounting-step-38"></a>38 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/sale/production/materials/device#accept` | 设备供货方 · 设备验收确认 | [`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance` |
| <a id="journey-financial-accounting-step-39"></a>39 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/sale/production/materials/device#request-payment` | 设备供货方 · 设备现付请求 | [`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request` |
| <a id="journey-financial-accounting-step-40"></a>40 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/sale/production/materials/device#pay` | 设备采购方 · 设备付款凭证 | [`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment` |
| <a id="journey-financial-accounting-step-41"></a>41 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/device#sign` | 设备采购方 · 设备采购协议 | [`signEquipmentAgreement`](../delivery/release/openapi.json#/paths/~1equipment-agreements/post) · `ev:sign-equipment-agreement` |
| <a id="journey-financial-accounting-step-42"></a>42 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/device#order` | 设备采购方 · 设备采购请求 | [`requestEquipmentPurchaseRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-purchase-requests/post) · `ev:request-equipment-purchase-request` |
| <a id="journey-financial-accounting-step-43"></a>43 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/device#accept` | 设备供货方 · 设备验收确认 | [`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance` |
| <a id="journey-financial-accounting-step-44"></a>44 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/device#request-payment` | 设备供货方 · 设备现付请求 | [`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request` |
| <a id="journey-financial-accounting-step-45"></a>45 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/device#pay` | 设备采购方 · 设备付款凭证 | [`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment` |
| <a id="journey-financial-accounting-step-46"></a>46 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/materials/device#sign` | 设备采购方 · 设备采购协议 | [`signEquipmentAgreement`](../delivery/release/openapi.json#/paths/~1equipment-agreements/post) · `ev:sign-equipment-agreement` |
| <a id="journey-financial-accounting-step-47"></a>47 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/materials/device#order` | 设备采购方 · 设备采购请求 | [`requestEquipmentPurchaseRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-purchase-requests/post) · `ev:request-equipment-purchase-request` |
| <a id="journey-financial-accounting-step-48"></a>48 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/materials/device#accept` | 设备供货方 · 设备验收确认 | [`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance` |
| <a id="journey-financial-accounting-step-49"></a>49 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/materials/device#request-payment` | 设备供货方 · 设备现付请求 | [`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request` |
| <a id="journey-financial-accounting-step-50"></a>50 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/materials/device#pay` | 设备采购方 · 设备付款凭证 | [`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment` |
| <a id="journey-financial-accounting-step-51"></a>51 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/payroll/production/materials/device#sign` | 设备采购方 · 设备采购协议 | [`signEquipmentAgreement`](../delivery/release/openapi.json#/paths/~1equipment-agreements/post) · `ev:sign-equipment-agreement` |
| <a id="journey-financial-accounting-step-52"></a>52 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/payroll/production/materials/device#order` | 设备采购方 · 设备采购请求 | [`requestEquipmentPurchaseRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-purchase-requests/post) · `ev:request-equipment-purchase-request` |
| <a id="journey-financial-accounting-step-53"></a>53 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/payroll/production/materials/device#accept` | 设备供货方 · 设备验收确认 | [`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance` |
| <a id="journey-financial-accounting-step-54"></a>54 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/payroll/production/materials/device#request-payment` | 设备供货方 · 设备现付请求 | [`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request` |
| <a id="journey-financial-accounting-step-55"></a>55 | 设备采购约定 · [设备验收后现付](story.md#story-equipment-procurement.cash-purchase) | `payment/payroll/production/materials/device#pay` | 设备采购方 · 设备付款凭证 | [`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment` |
| <a id="journey-financial-accounting-step-56"></a>56 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/sale/payroll/production/materials#sign` | 原料采购方 · 原料赊购协议 | [`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement` |
| <a id="journey-financial-accounting-step-57"></a>57 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/sale/payroll/production/materials#order` | 原料采购方 · 原料采购请求 | [`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request` |
| <a id="journey-financial-accounting-step-58"></a>58 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/sale/payroll/production/materials#receive` | 原料供货方 · 原料验收入库确认 | [`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt` |
| <a id="journey-financial-accounting-step-59"></a>59 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/sale/payroll/production/materials#payable` | 原料供货方 · 原料应付请求 | [`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable` |
| <a id="journey-financial-accounting-step-60"></a>60 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/sale/production/materials#sign` | 原料采购方 · 原料赊购协议 | [`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement` |
| <a id="journey-financial-accounting-step-61"></a>61 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/sale/production/materials#order` | 原料采购方 · 原料采购请求 | [`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request` |
| <a id="journey-financial-accounting-step-62"></a>62 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/sale/production/materials#receive` | 原料供货方 · 原料验收入库确认 | [`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt` |
| <a id="journey-financial-accounting-step-63"></a>63 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/sale/production/materials#payable` | 原料供货方 · 原料应付请求 | [`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable` |
| <a id="journey-financial-accounting-step-64"></a>64 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/materials#sign` | 原料采购方 · 原料赊购协议 | [`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement` |
| <a id="journey-financial-accounting-step-65"></a>65 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/materials#order` | 原料采购方 · 原料采购请求 | [`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request` |
| <a id="journey-financial-accounting-step-66"></a>66 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/materials#receive` | 原料供货方 · 原料验收入库确认 | [`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt` |
| <a id="journey-financial-accounting-step-67"></a>67 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/materials#payable` | 原料供货方 · 原料应付请求 | [`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable` |
| <a id="journey-financial-accounting-step-68"></a>68 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/payroll/production/materials#sign` | 原料采购方 · 原料赊购协议 | [`signMaterialsAgreement`](../delivery/release/openapi.json#/paths/~1materials-agreements/post) · `ev:sign-materials-agreement` |
| <a id="journey-financial-accounting-step-69"></a>69 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/payroll/production/materials#order` | 原料采购方 · 原料采购请求 | [`requestMaterialsPurchaseRequest`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-purchase-requests/post) · `ev:request-materials-purchase-request` |
| <a id="journey-financial-accounting-step-70"></a>70 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/payroll/production/materials#receive` | 原料供货方 · 原料验收入库确认 | [`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt` |
| <a id="journey-financial-accounting-step-71"></a>71 | 原料赊购约定 · [原料验收入库并确认应付](story.md#story-materials-procurement.credit-purchase) | `payment/payroll/production/materials#payable` | 原料供货方 · 原料应付请求 | [`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable` |
| <a id="journey-financial-accounting-step-72"></a>72 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/payroll/production#task` | 管理层 · 内部生产任务单 | [`signProductionTaskTerms`](../delivery/release/openapi.json#/paths/~1production-task-termses/post) · `ev:sign-production-task-terms` |
| <a id="journey-financial-accounting-step-73"></a>73 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/payroll/production#issue-request` | 管理层 · 整批领料请求 | [`requestTaskMaterialRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-material-requests/post) · `ev:request-task-material-request` |
| <a id="journey-financial-accounting-step-74"></a>74 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/payroll/production#issue` | 生产部门 · 整批领料确认 | [`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue` |
| <a id="journey-financial-accounting-step-75"></a>75 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/payroll/production#hours-request` | 生产部门 · 报工核实请求 | [`requestTaskHoursRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-hours-requests/post) · `ev:request-task-hours-request` |
| <a id="journey-financial-accounting-step-76"></a>76 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/payroll/production#hours` | 管理层 · 工时确认 | [`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation` |
| <a id="journey-financial-accounting-step-77"></a>77 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/payroll/production#wage-request` | 生产部门 · 直接工资核定请求 | [`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request` |
| <a id="journey-financial-accounting-step-78"></a>78 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/payroll/production#assess` | 管理层 · 直接工资核定 | [`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment` |
| <a id="journey-financial-accounting-step-79"></a>79 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/payroll/production#finish-request` | 管理层 · 完工入库请求 | [`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request` |
| <a id="journey-financial-accounting-step-80"></a>80 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/payroll/production#finish` | 生产部门 · 完工入库确认 | [`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt` |
| <a id="journey-financial-accounting-step-81"></a>81 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/production#task` | 管理层 · 内部生产任务单 | [`signProductionTaskTerms`](../delivery/release/openapi.json#/paths/~1production-task-termses/post) · `ev:sign-production-task-terms` |
| <a id="journey-financial-accounting-step-82"></a>82 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/production#issue-request` | 管理层 · 整批领料请求 | [`requestTaskMaterialRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-material-requests/post) · `ev:request-task-material-request` |
| <a id="journey-financial-accounting-step-83"></a>83 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/production#issue` | 生产部门 · 整批领料确认 | [`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue` |
| <a id="journey-financial-accounting-step-84"></a>84 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/production#hours-request` | 生产部门 · 报工核实请求 | [`requestTaskHoursRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-hours-requests/post) · `ev:request-task-hours-request` |
| <a id="journey-financial-accounting-step-85"></a>85 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/production#hours` | 管理层 · 工时确认 | [`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation` |
| <a id="journey-financial-accounting-step-86"></a>86 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/production#wage-request` | 生产部门 · 直接工资核定请求 | [`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request` |
| <a id="journey-financial-accounting-step-87"></a>87 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/production#assess` | 管理层 · 直接工资核定 | [`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment` |
| <a id="journey-financial-accounting-step-88"></a>88 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/production#finish-request` | 管理层 · 完工入库请求 | [`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request` |
| <a id="journey-financial-accounting-step-89"></a>89 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/sale/production#finish` | 生产部门 · 完工入库确认 | [`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt` |
| <a id="journey-financial-accounting-step-90"></a>90 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/payroll/production#task` | 管理层 · 内部生产任务单 | [`signProductionTaskTerms`](../delivery/release/openapi.json#/paths/~1production-task-termses/post) · `ev:sign-production-task-terms` |
| <a id="journey-financial-accounting-step-91"></a>91 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/payroll/production#issue-request` | 管理层 · 整批领料请求 | [`requestTaskMaterialRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-material-requests/post) · `ev:request-task-material-request` |
| <a id="journey-financial-accounting-step-92"></a>92 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/payroll/production#issue` | 生产部门 · 整批领料确认 | [`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue` |
| <a id="journey-financial-accounting-step-93"></a>93 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/payroll/production#hours-request` | 生产部门 · 报工核实请求 | [`requestTaskHoursRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-hours-requests/post) · `ev:request-task-hours-request` |
| <a id="journey-financial-accounting-step-94"></a>94 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/payroll/production#hours` | 管理层 · 工时确认 | [`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation` |
| <a id="journey-financial-accounting-step-95"></a>95 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/payroll/production#wage-request` | 生产部门 · 直接工资核定请求 | [`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request` |
| <a id="journey-financial-accounting-step-96"></a>96 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/payroll/production#assess` | 管理层 · 直接工资核定 | [`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment` |
| <a id="journey-financial-accounting-step-97"></a>97 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/payroll/production#finish-request` | 管理层 · 完工入库请求 | [`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request` |
| <a id="journey-financial-accounting-step-98"></a>98 | 内部生产任务约定 · [整批领料、工时核薪与完工入库](story.md#story-production-task-agreement.batch) | `payment/payroll/production#finish` | 生产部门 · 完工入库确认 | [`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt` |
| <a id="journey-financial-accounting-step-99"></a>99 | 薪酬约定 · [凭工时核定直接工资应付](story.md#story-payroll-agreement.accrue) | `payment/sale/payroll#sign` | 用人单位 · 薪酬协议 | [`signPayrollTerms`](../delivery/release/openapi.json#/paths/~1payroll-termses/post) · `ev:sign-payroll-terms` |
| <a id="journey-financial-accounting-step-100"></a>100 | 薪酬约定 · [凭工时核定直接工资应付](story.md#story-payroll-agreement.accrue) | `payment/sale/payroll#payable` | 员工 · 直接工资应付请求 | [`requestPayrollWagePayable`](../delivery/release/openapi.json#/paths/~1payroll-termses~1%7BcontractId%7D~1payroll-wage-payable/post) · `ev:request-payroll-wage-payable` |
| <a id="journey-financial-accounting-step-101"></a>101 | 薪酬约定 · [凭工时核定直接工资应付](story.md#story-payroll-agreement.accrue) | `payment/payroll#sign` | 用人单位 · 薪酬协议 | [`signPayrollTerms`](../delivery/release/openapi.json#/paths/~1payroll-termses/post) · `ev:sign-payroll-terms` |
| <a id="journey-financial-accounting-step-102"></a>102 | 薪酬约定 · [凭工时核定直接工资应付](story.md#story-payroll-agreement.accrue) | `payment/payroll#payable` | 员工 · 直接工资应付请求 | [`requestPayrollWagePayable`](../delivery/release/openapi.json#/paths/~1payroll-termses~1%7BcontractId%7D~1payroll-wage-payable/post) · `ev:request-payroll-wage-payable` |
| <a id="journey-financial-accounting-step-103"></a>103 | 整批设备销售约定 · [整批设备交付与客户验收](story.md#story-equipment-sales.accepted-delivery) | `payment/sale#sign` | 销售方 · 整批设备销售协议 | [`signEquipmentSalesTerms`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses/post) · `ev:sign-equipment-sales-terms` |
| <a id="journey-financial-accounting-step-104"></a>104 | 整批设备销售约定 · [整批设备交付与客户验收](story.md#story-equipment-sales.accepted-delivery) | `payment/sale#request-delivery` | 购买方 · 整批设备交付请求 | [`requestEquipmentSalesDeliveryRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-delivery-request/post) · `ev:request-equipment-sales-delivery-request` |
| <a id="journey-financial-accounting-step-105"></a>105 | 整批设备销售约定 · [整批设备交付与客户验收](story.md#story-equipment-sales.accepted-delivery) | `payment/sale#deliver` | 销售方 · 整批设备交付确认 | [`confirmEquipmentSalesDelivery`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-delivery-request~1confirmation/post) · `ev:confirm-equipment-sales-delivery` |
| <a id="journey-financial-accounting-step-106"></a>106 | 整批设备销售约定 · [整批设备交付与客户验收](story.md#story-equipment-sales.accepted-delivery) | `payment/sale#request-acceptance` | 销售方 · 客户验收请求 | [`requestEquipmentSalesAcceptanceRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-acceptance-request/post) · `ev:request-equipment-sales-acceptance-request` |
| <a id="journey-financial-accounting-step-107"></a>107 | 整批设备销售约定 · [整批设备交付与客户验收](story.md#story-equipment-sales.accepted-delivery) | `payment/sale#accept` | 购买方 · 客户合格验收确认 | [`confirmEquipmentSalesAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-acceptance-request~1confirmation/post) · `ev:confirm-equipment-sales-acceptance` |
| <a id="journey-financial-accounting-step-108"></a>108 | 整批设备销售约定 · [客户一次足额回款](story.md#story-full-payment) | `payment/full-payment#request` | 销售方 · 销售回款请求 | [`requestSalesPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request/post) · `ev:request-sales-payment-request` |
| <a id="journey-financial-accounting-step-109"></a>109 | 整批设备销售约定 · [客户到期仅回款四十万元](story.md#story-partial-payment) | `payment#credit` | 购买方 · 客户回款到账确认 | [`confirmSalesPaymentCredit`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-credits/post) · `ev:confirm-sales-payment-credit` |
| <a id="journey-financial-accounting-step-110"></a>110 | 整批设备销售约定 · [客户到期仅回款四十万元](story.md#story-partial-payment) | `payment#review` | 购买方 · 到期回款核对确认 | [`confirmSalesPaymentDeadlineReview`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request~1confirmation/post) · `ev:confirm-sales-payment-deadline-review` |
| <a id="journey-financial-accounting-step-111"></a>111 | 财务核算 · [财务核算](story.md#story-financial-accounting.handoff) | `financial-accounting.handoff#sign` | 财务人员 · 财务核算交接约定 | [`signFinancialHandoffTerms`](../delivery/release/openapi.json#/paths/~1financial-handoff-termses/post) · `ev:sign-financial-handoff-terms` |
| <a id="journey-financial-accounting-step-112"></a>112 | 财务核算 · [财务核算](story.md#story-financial-accounting.handoff) | `financial-accounting.handoff#handoff` | 财务人员 · 财务明细交接单 | [`requestFinancialHandoffRequest`](../delivery/release/openapi.json#/paths/~1financial-handoff-termses~1%7BcontractId%7D~1financial-handoff-requests/post) · `ev:request-financial-handoff-request` |
| <a id="journey-financial-accounting-step-113"></a>113 | 财务核算 · [财务核算](story.md#story-financial-accounting.handoff) | `financial-accounting.handoff#review` | 财务负责人 · 财务核对结果 | [`confirmFinancialHandoffResult`](../delivery/release/openapi.json#/paths/~1financial-handoff-requests~1%7BfinancialHandoffRequestId%7D~1confirmation/post) · `ev:confirm-financial-handoff-result` |

#### 端到端分幕总览

| 幕 | 短故事 | 上下文 | 步数 | 关键产出凭证 | 移交目标 |
| --- | --- | --- | --- | --- | --- |
| 1 | 股东出资到账（payment） | 股东出资约定 | 3 | 出资到账确认（出资实收（分） 30000000） | 第 11 幕 |
| 2 | 银行放款到账（payment） | 银行借款约定 | 3 | 放款到账确认（贷款实收（分） 50000000） | 第 11 幕 |
| 3 | 股东出资到账（payment） | 股东出资约定 | 3 | 出资到账确认（出资实收（分） 30000000） | 第 12 幕 |
| 4 | 银行放款到账（payment） | 银行借款约定 | 3 | 放款到账确认（贷款实收（分） 50000000） | 第 12 幕 |
| 5 | 股东出资到账（payment） | 股东出资约定 | 3 | 出资到账确认（出资实收（分） 30000000） | 第 13 幕 |
| 6 | 银行放款到账（payment） | 银行借款约定 | 3 | 放款到账确认（贷款实收（分） 50000000） | 第 13 幕 |
| 7 | 股东出资到账（payment） | 股东出资约定 | 3 | 出资到账确认（出资实收（分） 30000000） | 第 14 幕 |
| 8 | 银行放款到账（payment） | 银行借款约定 | 3 | 放款到账确认（贷款实收（分） 50000000） | 第 14 幕 |
| 9 | 股东出资到账（payment） | 股东出资约定 | 3 | 出资到账确认（出资实收（分） 30000000） | 第 15 幕 |
| 10 | 银行放款到账（payment） | 银行借款约定 | 3 | 放款到账确认（贷款实收（分） 50000000） | 第 15 幕 |
| 11 | 设备验收后现付（payment） | 设备采购约定 | 5 | 设备付款凭证（实付设备款（分） 60000000、本次核对的付款后现金（分） 20000000、出资实收（分） 30000000、放款实收（分） 50000000） | — |
| 12 | 设备验收后现付（payment） | 设备采购约定 | 5 | 设备付款凭证（实付设备款（分） 60000000、本次核对的付款后现金（分） 20000000、出资实收（分） 30000000、放款实收（分） 50000000） | — |
| 13 | 设备验收后现付（payment） | 设备采购约定 | 5 | 设备付款凭证（实付设备款（分） 60000000、本次核对的付款后现金（分） 20000000、出资实收（分） 30000000、放款实收（分） 50000000） | 第 27 幕 |
| 14 | 设备验收后现付（payment） | 设备采购约定 | 5 | 设备付款凭证（实付设备款（分） 60000000、本次核对的付款后现金（分） 20000000、出资实收（分） 30000000、放款实收（分） 50000000） | — |
| 15 | 设备验收后现付（payment） | 设备采购约定 | 5 | 设备付款凭证（实付设备款（分） 60000000、本次核对的付款后现金（分） 20000000、出资实收（分） 30000000、放款实收（分） 50000000） | — |
| 16 | 原料验收入库并确认应付（payment） | 原料赊购约定 | 4 | 原料赊购协议（一批原材料价款（分） 60000000）、原料验收入库确认（实际入库批数 1）、原料应付请求（原料应付款（分） 60000000） | 第 20 幕 |
| 17 | 原料验收入库并确认应付（payment） | 原料赊购约定 | 4 | 原料赊购协议（一批原材料价款（分） 60000000）、原料验收入库确认（实际入库批数 1）、原料应付请求（原料应付款（分） 60000000） | 第 21 幕 |
| 18 | 原料验收入库并确认应付（payment） | 原料赊购约定 | 4 | 原料应付请求（原料应付款（分） 60000000） | 第 27 幕 |
| 19 | 原料验收入库并确认应付（payment） | 原料赊购约定 | 4 | 原料赊购协议（一批原材料价款（分） 60000000）、原料验收入库确认（实际入库批数 1）、原料应付请求（原料应付款（分） 60000000） | 第 22 幕 |
| 20 | 整批领料、工时核薪与完工入库（payment） | 内部生产任务约定 | 9 | 工时确认（确认工时 40）、直接工资核定（核定直接工资（分） 20000000）、完工入库确认（完工入库批数 1、完工成本（分） 80000000） | 第 23 幕 |
| 21 | 整批领料、工时核薪与完工入库（payment） | 内部生产任务约定 | 9 | 完工入库确认（完工入库批数 1、完工成本（分） 80000000） | 第 25 幕 |
| 22 | 整批领料、工时核薪与完工入库（payment） | 内部生产任务约定 | 9 | 工时确认（确认工时 40）、直接工资核定（核定直接工资（分） 20000000）、完工入库确认（完工入库批数 1、完工成本（分） 80000000） | 第 24 幕 |
| 23 | 凭工时核定直接工资应付（payment） | 薪酬约定 | 2 | 直接工资应付请求（核定工资应付（分） 20000000） | — |
| 24 | 凭工时核定直接工资应付（payment） | 薪酬约定 | 2 | 直接工资应付请求（核定工资应付（分） 20000000） | 第 27 幕 |
| 25 | 整批设备交付与客户验收（payment） | 整批设备销售约定 | 5 | 整批设备销售协议（合同总价（分） 100000000）、客户合格验收确认（本笔合同价（分） 100000000、结转成本（分） 80000000、本批完工成本（分） 80000000、销售利润（分） 20000000、确认收入（分） 100000000） | 第 26 幕 |
| 26 | 客户一次足额回款（payment） | 整批设备销售约定 | 1 | 销售回款请求（验收应收（分） 100000000） | 第 27 幕 |
| 27 | 客户到期仅回款四十万元（payment） | 整批设备销售约定 | 2 | 客户回款到账确认（实收款（分） 40000000）、到期回款核对确认（预计结余（分） 0、截止现金（分） 60000000、截止实收（分） 40000000、到期应付合计（分） 80000000、到期资金缺口（分） 20000000、原料应付（分） 60000000、设备付款后现金（分） 20000000、未收应收（分） 60000000、验收应收（分） 100000000、工资应付（分） 20000000） | 第 28 幕 |
| 28 | 财务核算 | 财务核算 | 3 | 财务核对结果（银行实收（分） 40000000、已结转成本（分） 80000000、未收金额（分） 60000000、利润（分） 20000000、已验收收入（分） 100000000） | — |

<details>
<summary>第 1 幕 · 股东出资到账（payment）</summary>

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
<summary>第 2 幕 · 银行放款到账（payment）</summary>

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
<summary>第 3 幕 · 股东出资到账（payment）</summary>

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
<summary>第 4 幕 · 银行放款到账（payment）</summary>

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
<summary>第 5 幕 · 股东出资到账（payment）</summary>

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

- **承接第 5 幕第 1 步**：受资方签署《出资约定》

远山制造向股东发出《出资缴付请求》。

##### 出资缴付请求

- 发起时间：2026年6月1日 09:30 UTC\+08:00
- 截止时间：2026年6月1日 17:00 UTC\+08:00
- 应缴出资（分）：30000000（引自《出资约定》）

> **协同待办**：待出资方于2026年6月1日 17:00 UTC\+08:00前接续出资到账确认。

#### 3. 出资方确认《出资到账确认》

2026年6月1日 10:00 UTC\+08:00 · 出资方（股东） → 受资方（远山制造）

[`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit`

- **承接第 5 幕第 2 步**：受资方发出《出资缴付请求》

股东凭账户入账流水确认出资到账。

##### 出资到账确认

- 入账流水号：SIM\-EQUITY\-001
- 出资实收（分）：30000000
- 出资实际到账时刻：2026年6月1日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 6 幕 · 银行放款到账（payment）</summary>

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

- **承接第 6 幕第 1 步**：借款人签署《借款约定》

远山制造向银行发出《银行放款请求》。

##### 银行放款请求

- 发起时间：2026年6月2日 09:30 UTC\+08:00
- 截止时间：2026年6月2日 17:00 UTC\+08:00
- 应放本金（分）：50000000（引自《借款约定》）

> **协同待办**：待贷款人于2026年6月2日 17:00 UTC\+08:00前接续放款到账确认。

#### 3. 贷款人确认《放款到账确认》

2026年6月2日 10:00 UTC\+08:00 · 贷款人（贷款银行） → 借款人（远山制造）

[`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit`

- **承接第 6 幕第 2 步**：借款人发出《银行放款请求》

银行凭账户入账流水确认放款到账。

##### 放款到账确认

- 入账流水号：SIM\-LOAN\-001
- 贷款实收（分）：50000000
- 贷款实际到账时刻：2026年6月2日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 7 幕 · 股东出资到账（payment）</summary>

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

- **承接第 7 幕第 1 步**：受资方签署《出资约定》

远山制造向股东发出《出资缴付请求》。

##### 出资缴付请求

- 发起时间：2026年6月1日 09:30 UTC\+08:00
- 截止时间：2026年6月1日 17:00 UTC\+08:00
- 应缴出资（分）：30000000（引自《出资约定》）

> **协同待办**：待出资方于2026年6月1日 17:00 UTC\+08:00前接续出资到账确认。

#### 3. 出资方确认《出资到账确认》

2026年6月1日 10:00 UTC\+08:00 · 出资方（股东） → 受资方（远山制造）

[`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit`

- **承接第 7 幕第 2 步**：受资方发出《出资缴付请求》

股东凭账户入账流水确认出资到账。

##### 出资到账确认

- 入账流水号：SIM\-EQUITY\-001
- 出资实收（分）：30000000
- 出资实际到账时刻：2026年6月1日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 8 幕 · 银行放款到账（payment）</summary>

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

- **承接第 8 幕第 1 步**：借款人签署《借款约定》

远山制造向银行发出《银行放款请求》。

##### 银行放款请求

- 发起时间：2026年6月2日 09:30 UTC\+08:00
- 截止时间：2026年6月2日 17:00 UTC\+08:00
- 应放本金（分）：50000000（引自《借款约定》）

> **协同待办**：待贷款人于2026年6月2日 17:00 UTC\+08:00前接续放款到账确认。

#### 3. 贷款人确认《放款到账确认》

2026年6月2日 10:00 UTC\+08:00 · 贷款人（贷款银行） → 借款人（远山制造）

[`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit`

- **承接第 8 幕第 2 步**：借款人发出《银行放款请求》

银行凭账户入账流水确认放款到账。

##### 放款到账确认

- 入账流水号：SIM\-LOAN\-001
- 贷款实收（分）：50000000
- 贷款实际到账时刻：2026年6月2日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 9 幕 · 股东出资到账（payment）</summary>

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

- **承接第 9 幕第 1 步**：受资方签署《出资约定》

远山制造向股东发出《出资缴付请求》。

##### 出资缴付请求

- 发起时间：2026年6月1日 09:30 UTC\+08:00
- 截止时间：2026年6月1日 17:00 UTC\+08:00
- 应缴出资（分）：30000000（引自《出资约定》）

> **协同待办**：待出资方于2026年6月1日 17:00 UTC\+08:00前接续出资到账确认。

#### 3. 出资方确认《出资到账确认》

2026年6月1日 10:00 UTC\+08:00 · 出资方（股东） → 受资方（远山制造）

[`confirmContributionCredit`](../delivery/release/openapi.json#/paths/~1equity-agreements~1%7BcontractId%7D~1contribution-request~1confirmation/post) · `ev:confirm-contribution-credit`

- **承接第 9 幕第 2 步**：受资方发出《出资缴付请求》

股东凭账户入账流水确认出资到账。

##### 出资到账确认

- 入账流水号：SIM\-EQUITY\-001
- 出资实收（分）：30000000
- 出资实际到账时刻：2026年6月1日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 10 幕 · 银行放款到账（payment）</summary>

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

- **承接第 10 幕第 1 步**：借款人签署《借款约定》

远山制造向银行发出《银行放款请求》。

##### 银行放款请求

- 发起时间：2026年6月2日 09:30 UTC\+08:00
- 截止时间：2026年6月2日 17:00 UTC\+08:00
- 应放本金（分）：50000000（引自《借款约定》）

> **协同待办**：待贷款人于2026年6月2日 17:00 UTC\+08:00前接续放款到账确认。

#### 3. 贷款人确认《放款到账确认》

2026年6月2日 10:00 UTC\+08:00 · 贷款人（贷款银行） → 借款人（远山制造）

[`confirmLoanCredit`](../delivery/release/openapi.json#/paths/~1loan-agreements~1%7BcontractId%7D~1drawdown-request~1confirmation/post) · `ev:confirm-loan-credit`

- **承接第 10 幕第 2 步**：借款人发出《银行放款请求》

银行凭账户入账流水确认放款到账。

##### 放款到账确认

- 入账流水号：SIM\-LOAN\-001
- 贷款实收（分）：50000000
- 贷款实际到账时刻：2026年6月2日 10:00 UTC\+08:00

> **协同待办**：待设备采购方接续设备付款凭证。

</details>

<details>
<summary>第 11 幕 · 设备验收后现付（payment）</summary>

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

- **承接第 11 幕第 1 步**：设备采购方签署《设备采购协议》

远山制造向供应商发出《设备采购请求》。

##### 设备采购请求

- 发起时间：2026年6月3日 10:00 UTC\+08:00
- 截止时间：2026年6月5日 17:00 UTC\+08:00

> **协同待办**：待设备供货方于2026年6月5日 17:00 UTC\+08:00前接续设备验收确认。

#### 3. 设备供货方确认《设备验收确认》

2026年6月5日 10:00 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance`

- **承接第 11 幕第 2 步**：设备采购方发出《设备采购请求》

供应商凭采购方验收单确认交付，设备单列固定资产。

##### 设备验收确认

- 采购方验收单号：SIM\-EQP\-ACCEPT\-001
- 固定资产编号：FA\-2026\-06\-001
- 设备实际验收时刻：2026年6月5日 10:00 UTC\+08:00

> **协同待办**：待设备供货方接续设备现付请求。

#### 4. 设备供货方请款《设备现付请求》

2026年6月5日 10:05 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request`

- **承接第 11 幕第 1 步**：设备采购方签署《设备采购协议》
- **承接第 11 幕第 3 步**：设备供货方确认《设备验收确认》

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
- **承接第 11 幕第 4 步**：设备供货方请款《设备现付请求》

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
<summary>第 12 幕 · 设备验收后现付（payment）</summary>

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

- **承接第 12 幕第 1 步**：设备采购方签署《设备采购协议》

远山制造向供应商发出《设备采购请求》。

##### 设备采购请求

- 发起时间：2026年6月3日 10:00 UTC\+08:00
- 截止时间：2026年6月5日 17:00 UTC\+08:00

> **协同待办**：待设备供货方于2026年6月5日 17:00 UTC\+08:00前接续设备验收确认。

#### 3. 设备供货方确认《设备验收确认》

2026年6月5日 10:00 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance`

- **承接第 12 幕第 2 步**：设备采购方发出《设备采购请求》

供应商凭采购方验收单确认交付，设备单列固定资产。

##### 设备验收确认

- 采购方验收单号：SIM\-EQP\-ACCEPT\-001
- 固定资产编号：FA\-2026\-06\-001
- 设备实际验收时刻：2026年6月5日 10:00 UTC\+08:00

> **协同待办**：待设备供货方接续设备现付请求。

#### 4. 设备供货方请款《设备现付请求》

2026年6月5日 10:05 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request`

- **承接第 12 幕第 1 步**：设备采购方签署《设备采购协议》
- **承接第 12 幕第 3 步**：设备供货方确认《设备验收确认》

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
- **承接第 12 幕第 4 步**：设备供货方请款《设备现付请求》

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
<summary>第 13 幕 · 设备验收后现付（payment）</summary>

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

- **承接第 13 幕第 1 步**：设备采购方签署《设备采购协议》

远山制造向供应商发出《设备采购请求》。

##### 设备采购请求

- 发起时间：2026年6月3日 10:00 UTC\+08:00
- 截止时间：2026年6月5日 17:00 UTC\+08:00

> **协同待办**：待设备供货方于2026年6月5日 17:00 UTC\+08:00前接续设备验收确认。

#### 3. 设备供货方确认《设备验收确认》

2026年6月5日 10:00 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance`

- **承接第 13 幕第 2 步**：设备采购方发出《设备采购请求》

供应商凭采购方验收单确认交付，设备单列固定资产。

##### 设备验收确认

- 采购方验收单号：SIM\-EQP\-ACCEPT\-001
- 固定资产编号：FA\-2026\-06\-001
- 设备实际验收时刻：2026年6月5日 10:00 UTC\+08:00

> **协同待办**：待设备供货方接续设备现付请求。

#### 4. 设备供货方请款《设备现付请求》

2026年6月5日 10:05 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request`

- **承接第 13 幕第 1 步**：设备采购方签署《设备采购协议》
- **承接第 13 幕第 3 步**：设备供货方确认《设备验收确认》

供应商凭《设备验收确认》向远山制造请款。

##### 设备现付请求

- 发起时间：2026年6月5日 10:05 UTC\+08:00
- 截止时间：2026年6月5日 10:05 UTC\+08:00
- 设备应付（分）：60000000（引自《设备采购协议》）

> **协同待办**：待设备采购方于2026年6月5日 10:05 UTC\+08:00前接续设备付款凭证。

#### 5. 设备采购方付款《设备付款凭证》

2026年6月5日 10:05 UTC\+08:00 · 设备采购方（远山制造） → 设备供货方（供应商）

[`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment`

- **承接第 5 幕第 3 步**：出资方确认《出资到账确认》
- **承接第 6 幕第 3 步**：贷款人确认《放款到账确认》
- **承接第 13 幕第 4 步**：设备供货方请款《设备现付请求》

远山制造凭两笔到账回执核对资金，现付设备款。

##### 设备付款凭证

- 银行付款回执号：SIM\-EQP\-DEBIT\-001
- 实付设备款（分）：60000000
- 实际付款时刻：2026年6月5日 10:05 UTC\+08:00
- 本次核对的付款后现金（分）：20000000（按「设备付款后现金核对」自动核算）
- 出资实收（分）：30000000（引自《出资到账确认》）
- 放款实收（分）：50000000（引自《放款到账确认》）

> **协同待办**：待购买方接续到期回款核对确认。

</details>

<details>
<summary>第 14 幕 · 设备验收后现付（payment）</summary>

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

- **承接第 14 幕第 1 步**：设备采购方签署《设备采购协议》

远山制造向供应商发出《设备采购请求》。

##### 设备采购请求

- 发起时间：2026年6月3日 10:00 UTC\+08:00
- 截止时间：2026年6月5日 17:00 UTC\+08:00

> **协同待办**：待设备供货方于2026年6月5日 17:00 UTC\+08:00前接续设备验收确认。

#### 3. 设备供货方确认《设备验收确认》

2026年6月5日 10:00 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance`

- **承接第 14 幕第 2 步**：设备采购方发出《设备采购请求》

供应商凭采购方验收单确认交付，设备单列固定资产。

##### 设备验收确认

- 采购方验收单号：SIM\-EQP\-ACCEPT\-001
- 固定资产编号：FA\-2026\-06\-001
- 设备实际验收时刻：2026年6月5日 10:00 UTC\+08:00

> **协同待办**：待设备供货方接续设备现付请求。

#### 4. 设备供货方请款《设备现付请求》

2026年6月5日 10:05 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request`

- **承接第 14 幕第 1 步**：设备采购方签署《设备采购协议》
- **承接第 14 幕第 3 步**：设备供货方确认《设备验收确认》

供应商凭《设备验收确认》向远山制造请款。

##### 设备现付请求

- 发起时间：2026年6月5日 10:05 UTC\+08:00
- 截止时间：2026年6月5日 10:05 UTC\+08:00
- 设备应付（分）：60000000（引自《设备采购协议》）

> **协同待办**：待设备采购方于2026年6月5日 10:05 UTC\+08:00前接续设备付款凭证。

#### 5. 设备采购方付款《设备付款凭证》

2026年6月5日 10:05 UTC\+08:00 · 设备采购方（远山制造） → 设备供货方（供应商）

[`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment`

- **承接第 7 幕第 3 步**：出资方确认《出资到账确认》
- **承接第 8 幕第 3 步**：贷款人确认《放款到账确认》
- **承接第 14 幕第 4 步**：设备供货方请款《设备现付请求》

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
<summary>第 15 幕 · 设备验收后现付（payment）</summary>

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

- **承接第 15 幕第 1 步**：设备采购方签署《设备采购协议》

远山制造向供应商发出《设备采购请求》。

##### 设备采购请求

- 发起时间：2026年6月3日 10:00 UTC\+08:00
- 截止时间：2026年6月5日 17:00 UTC\+08:00

> **协同待办**：待设备供货方于2026年6月5日 17:00 UTC\+08:00前接续设备验收确认。

#### 3. 设备供货方确认《设备验收确认》

2026年6月5日 10:00 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`confirmEquipmentAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-purchase-requests~1%7BequipmentPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-equipment-acceptance`

- **承接第 15 幕第 2 步**：设备采购方发出《设备采购请求》

供应商凭采购方验收单确认交付，设备单列固定资产。

##### 设备验收确认

- 采购方验收单号：SIM\-EQP\-ACCEPT\-001
- 固定资产编号：FA\-2026\-06\-001
- 设备实际验收时刻：2026年6月5日 10:00 UTC\+08:00

> **协同待办**：待设备供货方接续设备现付请求。

#### 4. 设备供货方请款《设备现付请求》

2026年6月5日 10:05 UTC\+08:00 · 设备供货方（供应商） → 设备采购方（远山制造）

[`requestEquipmentPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-agreements~1%7BcontractId%7D~1equipment-payment-requests/post) · `ev:request-equipment-payment-request`

- **承接第 15 幕第 1 步**：设备采购方签署《设备采购协议》
- **承接第 15 幕第 3 步**：设备供货方确认《设备验收确认》

供应商凭《设备验收确认》向远山制造请款。

##### 设备现付请求

- 发起时间：2026年6月5日 10:05 UTC\+08:00
- 截止时间：2026年6月5日 10:05 UTC\+08:00
- 设备应付（分）：60000000（引自《设备采购协议》）

> **协同待办**：待设备采购方于2026年6月5日 10:05 UTC\+08:00前接续设备付款凭证。

#### 5. 设备采购方付款《设备付款凭证》

2026年6月5日 10:05 UTC\+08:00 · 设备采购方（远山制造） → 设备供货方（供应商）

[`confirmEquipmentPayment`](../delivery/release/openapi.json#/paths/~1equipment-payment-requests~1%7BequipmentPaymentRequestId%7D~1confirmation/post) · `ev:confirm-equipment-payment`

- **承接第 9 幕第 3 步**：出资方确认《出资到账确认》
- **承接第 10 幕第 3 步**：贷款人确认《放款到账确认》
- **承接第 15 幕第 4 步**：设备供货方请款《设备现付请求》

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
<summary>第 16 幕 · 原料验收入库并确认应付（payment）</summary>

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

- **承接第 16 幕第 1 步**：原料采购方签署《原料赊购协议》

远山制造向供应商发出《原料采购请求》。

##### 原料采购请求

- 发起时间：2026年6月4日 10:00 UTC\+08:00
- 截止时间：2026年6月8日 17:00 UTC\+08:00

> **协同待办**：待原料供货方于2026年6月8日 17:00 UTC\+08:00前接续原料验收入库确认。

#### 3. 原料供货方确认《原料验收入库确认》

2026年6月8日 10:00 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt`

- **承接第 16 幕第 2 步**：原料采购方发出《原料采购请求》

供应商凭采购方入库单确认本批原料已入库。

##### 原料验收入库确认

- 实际入库批数：1
- 采购方验收入库单号：SIM\-MAT\-IN\-001
- 实际验收入库时刻：2026年6月8日 10:00 UTC\+08:00

> **协同待办**：待接续原料应付请求、整批领料请求、整批领料确认，责任方待明确。

#### 4. 原料供货方请款《原料应付请求》

2026年6月8日 10:05 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable`

- **承接第 16 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 16 幕第 3 步**：原料供货方确认《原料验收入库确认》

供应商凭《原料验收入库确认》向远山制造请款。

##### 原料应付请求

- 发起时间：2026年6月8日 10:05 UTC\+08:00
- 原料应付款（分）：60000000（引自《原料赊购协议》）
- 截止时间：2026年7月8日 02:00 UTC（按「原料验收入库后30天到期」自动核算）

> **协同待办**：待原料采购方于2026年7月8日 02:00 UTC前接续原料实际付款确认。

</details>

<details>
<summary>第 17 幕 · 原料验收入库并确认应付（payment）</summary>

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

- **承接第 17 幕第 1 步**：原料采购方签署《原料赊购协议》

远山制造向供应商发出《原料采购请求》。

##### 原料采购请求

- 发起时间：2026年6月4日 10:00 UTC\+08:00
- 截止时间：2026年6月8日 17:00 UTC\+08:00

> **协同待办**：待原料供货方于2026年6月8日 17:00 UTC\+08:00前接续原料验收入库确认。

#### 3. 原料供货方确认《原料验收入库确认》

2026年6月8日 10:00 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt`

- **承接第 17 幕第 2 步**：原料采购方发出《原料采购请求》

供应商凭采购方入库单确认本批原料已入库。

##### 原料验收入库确认

- 实际入库批数：1
- 采购方验收入库单号：SIM\-MAT\-IN\-001
- 实际验收入库时刻：2026年6月8日 10:00 UTC\+08:00

> **协同待办**：待接续原料应付请求、整批领料请求、整批领料确认，责任方待明确。

#### 4. 原料供货方请款《原料应付请求》

2026年6月8日 10:05 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable`

- **承接第 17 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 17 幕第 3 步**：原料供货方确认《原料验收入库确认》

供应商凭《原料验收入库确认》向远山制造请款。

##### 原料应付请求

- 发起时间：2026年6月8日 10:05 UTC\+08:00
- 原料应付款（分）：60000000（引自《原料赊购协议》）
- 截止时间：2026年7月8日 02:00 UTC（按「原料验收入库后30天到期」自动核算）

> **协同待办**：待原料采购方于2026年7月8日 02:00 UTC前接续原料实际付款确认。

</details>

<details>
<summary>第 18 幕 · 原料验收入库并确认应付（payment）</summary>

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

- **承接第 18 幕第 1 步**：原料采购方签署《原料赊购协议》

远山制造向供应商发出《原料采购请求》。

##### 原料采购请求

- 发起时间：2026年6月4日 10:00 UTC\+08:00
- 截止时间：2026年6月8日 17:00 UTC\+08:00

> **协同待办**：待原料供货方于2026年6月8日 17:00 UTC\+08:00前接续原料验收入库确认。

#### 3. 原料供货方确认《原料验收入库确认》

2026年6月8日 10:00 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt`

- **承接第 18 幕第 2 步**：原料采购方发出《原料采购请求》

供应商凭采购方入库单确认本批原料已入库。

##### 原料验收入库确认

- 实际入库批数：1
- 采购方验收入库单号：SIM\-MAT\-IN\-001
- 实际验收入库时刻：2026年6月8日 10:00 UTC\+08:00

> **协同待办**：待原料供货方接续原料应付请求。

#### 4. 原料供货方请款《原料应付请求》

2026年6月8日 10:05 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable`

- **承接第 18 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 18 幕第 3 步**：原料供货方确认《原料验收入库确认》

供应商凭《原料验收入库确认》向远山制造请款。

##### 原料应付请求

- 发起时间：2026年6月8日 10:05 UTC\+08:00
- 原料应付款（分）：60000000（引自《原料赊购协议》）
- 截止时间：2026年7月8日 02:00 UTC（按「原料验收入库后30天到期」自动核算）

> **协同待办**：待原料采购方于2026年7月8日 02:00 UTC前接续原料实际付款确认。

</details>

<details>
<summary>第 19 幕 · 原料验收入库并确认应付（payment）</summary>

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

- **承接第 19 幕第 1 步**：原料采购方签署《原料赊购协议》

远山制造向供应商发出《原料采购请求》。

##### 原料采购请求

- 发起时间：2026年6月4日 10:00 UTC\+08:00
- 截止时间：2026年6月8日 17:00 UTC\+08:00

> **协同待办**：待原料供货方于2026年6月8日 17:00 UTC\+08:00前接续原料验收入库确认。

#### 3. 原料供货方确认《原料验收入库确认》

2026年6月8日 10:00 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`confirmMaterialsReceipt`](../delivery/release/openapi.json#/paths/~1materials-purchase-requests~1%7BmaterialsPurchaseRequestId%7D~1confirmation/post) · `ev:confirm-materials-receipt`

- **承接第 19 幕第 2 步**：原料采购方发出《原料采购请求》

供应商凭采购方入库单确认本批原料已入库。

##### 原料验收入库确认

- 实际入库批数：1
- 采购方验收入库单号：SIM\-MAT\-IN\-001
- 实际验收入库时刻：2026年6月8日 10:00 UTC\+08:00

> **协同待办**：待接续原料应付请求、整批领料请求、整批领料确认，责任方待明确。

#### 4. 原料供货方请款《原料应付请求》

2026年6月8日 10:05 UTC\+08:00 · 原料供货方（供应商） → 原料采购方（远山制造）

[`requestMaterialsPayable`](../delivery/release/openapi.json#/paths/~1materials-agreements~1%7BcontractId%7D~1materials-payables/post) · `ev:request-materials-payable`

- **承接第 19 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 19 幕第 3 步**：原料供货方确认《原料验收入库确认》

供应商凭《原料验收入库确认》向远山制造请款。

##### 原料应付请求

- 发起时间：2026年6月8日 10:05 UTC\+08:00
- 原料应付款（分）：60000000（引自《原料赊购协议》）
- 截止时间：2026年7月8日 02:00 UTC（按「原料验收入库后30天到期」自动核算）

> **协同待办**：待原料采购方于2026年7月8日 02:00 UTC前接续原料实际付款确认。

</details>

<details>
<summary>第 20 幕 · 整批领料、工时核薪与完工入库（payment）</summary>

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

- **承接第 16 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 20 幕第 1 步**：管理层签署《内部生产任务单》

管理层凭《原料验收入库确认》下达领料请求。

##### 整批领料请求

- 发起时间：2026年6月9日 08:45 UTC\+08:00
- 截止时间：2026年6月9日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月9日 17:00 UTC\+08:00前接续整批领料确认。

#### 3. 生产部门领用《整批领料确认》

2026年6月9日 09:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue`

- **承接第 16 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 16 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 20 幕第 2 步**：管理层下达《整批领料请求》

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

- **承接第 20 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 20 幕第 3 步**：生产部门领用《整批领料确认》

生产部门提交《报工核实请求》。

##### 报工核实请求

- 发起时间：2026年6月14日 15:00 UTC\+08:00
- 截止时间：2026年6月14日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月14日 17:00 UTC\+08:00前接续工时确认。

#### 5. 管理层确认《工时确认》

2026年6月14日 16:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation`

- **承接第 20 幕第 4 步**：生产部门报工《报工核实请求》

管理层签发《工时确认》。

##### 工时确认

- 确认工时：40
- 发生时间：2026年6月14日 16:00 UTC\+08:00

> **协同待办**：待接续直接工资核定请求、直接工资核定、直接工资应付请求，责任方待明确。

#### 6. 生产部门申请《直接工资核定请求》

2026年6月15日 08:30 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request`

- **承接第 20 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 20 幕第 5 步**：管理层确认《工时确认》

生产部门凭《工时确认》申请核薪。

##### 直接工资核定请求

- 发起时间：2026年6月15日 08:30 UTC\+08:00
- 截止时间：2026年6月15日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月15日 17:00 UTC\+08:00前接续直接工资核定。

#### 7. 管理层核定《直接工资核定》

2026年6月15日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment`

- **承接第 20 幕第 5 步**：管理层确认《工时确认》
- **承接第 20 幕第 6 步**：生产部门申请《直接工资核定请求》

管理层凭《工时确认》核定直接工资。

##### 直接工资核定

- 核定直接工资（分）：20000000
- 发生时间：2026年6月15日 09:00 UTC\+08:00

> **协同待办**：待接续完工入库请求、完工入库确认、直接工资应付请求，责任方待明确。

#### 8. 管理层发出《完工入库请求》

2026年6月16日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request`

- **承接第 20 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 20 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 20 幕第 7 步**：管理层核定《直接工资核定》

管理层发出《完工入库请求》。

##### 完工入库请求

- 发起时间：2026年6月16日 09:00 UTC\+08:00
- 截止时间：2026年6月16日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月16日 17:00 UTC\+08:00前接续完工入库确认。

#### 9. 生产部门确认《完工入库确认》

2026年6月16日 10:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt`

- **承接第 20 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 20 幕第 7 步**：管理层核定《直接工资核定》
- **承接第 20 幕第 8 步**：管理层发出《完工入库请求》

生产部门凭《整批领料确认》和《直接工资核定》确认完工入库。

##### 完工入库确认

- 完工入库批数：1
- 发生时间：2026年6月16日 10:00 UTC\+08:00
- 完工成本（分）：80000000（按「完工成本汇总」自动核算）

</details>

<details>
<summary>第 21 幕 · 整批领料、工时核薪与完工入库（payment）</summary>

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

- **承接第 17 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 21 幕第 1 步**：管理层签署《内部生产任务单》

管理层凭《原料验收入库确认》下达领料请求。

##### 整批领料请求

- 发起时间：2026年6月9日 08:45 UTC\+08:00
- 截止时间：2026年6月9日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月9日 17:00 UTC\+08:00前接续整批领料确认。

#### 3. 生产部门领用《整批领料确认》

2026年6月9日 09:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue`

- **承接第 17 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 17 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 21 幕第 2 步**：管理层下达《整批领料请求》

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

- **承接第 21 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 21 幕第 3 步**：生产部门领用《整批领料确认》

生产部门提交《报工核实请求》。

##### 报工核实请求

- 发起时间：2026年6月14日 15:00 UTC\+08:00
- 截止时间：2026年6月14日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月14日 17:00 UTC\+08:00前接续工时确认。

#### 5. 管理层确认《工时确认》

2026年6月14日 16:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation`

- **承接第 21 幕第 4 步**：生产部门报工《报工核实请求》

管理层签发《工时确认》。

##### 工时确认

- 确认工时：40
- 发生时间：2026年6月14日 16:00 UTC\+08:00

> **协同待办**：待接续直接工资核定请求、直接工资核定，责任方待明确。

#### 6. 生产部门申请《直接工资核定请求》

2026年6月15日 08:30 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request`

- **承接第 21 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 21 幕第 5 步**：管理层确认《工时确认》

生产部门凭《工时确认》申请核薪。

##### 直接工资核定请求

- 发起时间：2026年6月15日 08:30 UTC\+08:00
- 截止时间：2026年6月15日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月15日 17:00 UTC\+08:00前接续直接工资核定。

#### 7. 管理层核定《直接工资核定》

2026年6月15日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment`

- **承接第 21 幕第 5 步**：管理层确认《工时确认》
- **承接第 21 幕第 6 步**：生产部门申请《直接工资核定请求》

管理层凭《工时确认》核定直接工资。

##### 直接工资核定

- 核定直接工资（分）：20000000
- 发生时间：2026年6月15日 09:00 UTC\+08:00

> **协同待办**：待接续完工入库请求、完工入库确认，责任方待明确。

#### 8. 管理层发出《完工入库请求》

2026年6月16日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request`

- **承接第 21 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 21 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 21 幕第 7 步**：管理层核定《直接工资核定》

管理层发出《完工入库请求》。

##### 完工入库请求

- 发起时间：2026年6月16日 09:00 UTC\+08:00
- 截止时间：2026年6月16日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月16日 17:00 UTC\+08:00前接续完工入库确认。

#### 9. 生产部门确认《完工入库确认》

2026年6月16日 10:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt`

- **承接第 21 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 21 幕第 7 步**：管理层核定《直接工资核定》
- **承接第 21 幕第 8 步**：管理层发出《完工入库请求》

生产部门凭《整批领料确认》和《直接工资核定》确认完工入库。

##### 完工入库确认

- 完工入库批数：1
- 发生时间：2026年6月16日 10:00 UTC\+08:00
- 完工成本（分）：80000000（按「完工成本汇总」自动核算）

> **协同待办**：待接续整批设备交付确认、客户合格验收确认，责任方待明确。

</details>

<details>
<summary>第 22 幕 · 整批领料、工时核薪与完工入库（payment）</summary>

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

- **承接第 19 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 22 幕第 1 步**：管理层签署《内部生产任务单》

管理层凭《原料验收入库确认》下达领料请求。

##### 整批领料请求

- 发起时间：2026年6月9日 08:45 UTC\+08:00
- 截止时间：2026年6月9日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月9日 17:00 UTC\+08:00前接续整批领料确认。

#### 3. 生产部门领用《整批领料确认》

2026年6月9日 09:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskMaterialIssue`](../delivery/release/openapi.json#/paths/~1task-material-requests~1%7BtaskMaterialRequestId%7D~1confirmation/post) · `ev:confirm-task-material-issue`

- **承接第 19 幕第 1 步**：原料采购方签署《原料赊购协议》
- **承接第 19 幕第 3 步**：原料供货方确认《原料验收入库确认》
- **承接第 22 幕第 2 步**：管理层下达《整批领料请求》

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

- **承接第 22 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 22 幕第 3 步**：生产部门领用《整批领料确认》

生产部门提交《报工核实请求》。

##### 报工核实请求

- 发起时间：2026年6月14日 15:00 UTC\+08:00
- 截止时间：2026年6月14日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月14日 17:00 UTC\+08:00前接续工时确认。

#### 5. 管理层确认《工时确认》

2026年6月14日 16:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskHoursConfirmation`](../delivery/release/openapi.json#/paths/~1task-hours-requests~1%7BtaskHoursRequestId%7D~1confirmation/post) · `ev:confirm-task-hours-confirmation`

- **承接第 22 幕第 4 步**：生产部门报工《报工核实请求》

管理层签发《工时确认》。

##### 工时确认

- 确认工时：40
- 发生时间：2026年6月14日 16:00 UTC\+08:00

> **协同待办**：待接续直接工资核定请求、直接工资核定、直接工资应付请求，责任方待明确。

#### 6. 生产部门申请《直接工资核定请求》

2026年6月15日 08:30 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`requestTaskWageRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-wage-requests/post) · `ev:request-task-wage-request`

- **承接第 22 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 22 幕第 5 步**：管理层确认《工时确认》

生产部门凭《工时确认》申请核薪。

##### 直接工资核定请求

- 发起时间：2026年6月15日 08:30 UTC\+08:00
- 截止时间：2026年6月15日 17:00 UTC\+08:00

> **协同待办**：待管理层于2026年6月15日 17:00 UTC\+08:00前接续直接工资核定。

#### 7. 管理层核定《直接工资核定》

2026年6月15日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`confirmTaskWageAssessment`](../delivery/release/openapi.json#/paths/~1task-wage-requests~1%7BtaskWageRequestId%7D~1confirmation/post) · `ev:confirm-task-wage-assessment`

- **承接第 22 幕第 5 步**：管理层确认《工时确认》
- **承接第 22 幕第 6 步**：生产部门申请《直接工资核定请求》

管理层凭《工时确认》核定直接工资。

##### 直接工资核定

- 核定直接工资（分）：20000000
- 发生时间：2026年6月15日 09:00 UTC\+08:00

> **协同待办**：待接续完工入库请求、完工入库确认、直接工资应付请求，责任方待明确。

#### 8. 管理层发出《完工入库请求》

2026年6月16日 09:00 UTC\+08:00 · 管理层（远山制造） → 生产部门（远山制造）

[`requestTaskFinishRequest`](../delivery/release/openapi.json#/paths/~1production-task-termses~1%7BcontractId%7D~1task-finish-requests/post) · `ev:request-task-finish-request`

- **承接第 22 幕第 1 步**：管理层签署《内部生产任务单》
- **承接第 22 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 22 幕第 7 步**：管理层核定《直接工资核定》

管理层发出《完工入库请求》。

##### 完工入库请求

- 发起时间：2026年6月16日 09:00 UTC\+08:00
- 截止时间：2026年6月16日 17:00 UTC\+08:00

> **协同待办**：待生产部门于2026年6月16日 17:00 UTC\+08:00前接续完工入库确认。

#### 9. 生产部门确认《完工入库确认》

2026年6月16日 10:00 UTC\+08:00 · 生产部门（远山制造） → 管理层（远山制造）

[`confirmTaskFinishedReceipt`](../delivery/release/openapi.json#/paths/~1task-finish-requests~1%7BtaskFinishRequestId%7D~1confirmation/post) · `ev:confirm-task-finished-receipt`

- **承接第 22 幕第 3 步**：生产部门领用《整批领料确认》
- **承接第 22 幕第 7 步**：管理层核定《直接工资核定》
- **承接第 22 幕第 8 步**：管理层发出《完工入库请求》

生产部门凭《整批领料确认》和《直接工资核定》确认完工入库。

##### 完工入库确认

- 完工入库批数：1
- 发生时间：2026年6月16日 10:00 UTC\+08:00
- 完工成本（分）：80000000（按「完工成本汇总」自动核算）

</details>

<details>
<summary>第 23 幕 · 凭工时核定直接工资应付（payment）</summary>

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

- **承接第 20 幕第 5 步**：管理层确认《工时确认》
- **承接第 20 幕第 7 步**：管理层核定《直接工资核定》
- **承接第 23 幕第 1 步**：用人单位签署《薪酬协议》

员工凭《工时确认》和《直接工资核定》请款。

##### 直接工资应付请求

- 发起时间：2026年6月17日 10:00 UTC\+08:00
- 核定工资应付（分）：20000000（引自《直接工资核定》）
- 截止时间：2026年7月8日 02:00 UTC（按「沿用薪酬协议到期时刻」自动核算）

> **协同待办**：待用人单位于2026年7月8日 02:00 UTC前接续直接工资实付确认。

</details>

<details>
<summary>第 24 幕 · 凭工时核定直接工资应付（payment）</summary>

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

- **承接第 22 幕第 5 步**：管理层确认《工时确认》
- **承接第 22 幕第 7 步**：管理层核定《直接工资核定》
- **承接第 24 幕第 1 步**：用人单位签署《薪酬协议》

员工凭《工时确认》和《直接工资核定》请款。

##### 直接工资应付请求

- 发起时间：2026年6月17日 10:00 UTC\+08:00
- 核定工资应付（分）：20000000（引自《直接工资核定》）
- 截止时间：2026年7月8日 02:00 UTC（按「沿用薪酬协议到期时刻」自动核算）

> **协同待办**：待用人单位于2026年7月8日 02:00 UTC前接续直接工资实付确认。

</details>

<details>
<summary>第 25 幕 · 整批设备交付与客户验收（payment）</summary>

#### 1. 销售方签署《整批设备销售协议》

2026年6月18日 09:00 UTC\+08:00 · 销售方（远山制造） → 购买方（客户）

[`signEquipmentSalesTerms`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses/post) · `ev:sign-equipment-sales-terms`

远山制造与客户签署《整批设备销售协议》。

##### 整批设备销售协议

- 合同总价（分）：100000000
- 发生时间：2026年6月18日 09:00 UTC\+08:00

> **协同待办**：待接续整批设备交付请求、客户验收请求、客户合格验收确认、销售回款请求，责任方待明确。

#### 2. 购买方请求《整批设备交付请求》

2026年6月20日 08:30 UTC\+08:00 · 购买方（客户） → 销售方（远山制造）

[`requestEquipmentSalesDeliveryRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-delivery-request/post) · `ev:request-equipment-sales-delivery-request`

- **承接第 25 幕第 1 步**：销售方签署《整批设备销售协议》

客户按销售协议请求交付整批设备。

##### 整批设备交付请求

- 发起时间：2026年6月20日 08:30 UTC\+08:00
- 截止时间：2026年6月20日 17:00 UTC\+08:00

> **协同待办**：待销售方于2026年6月20日 17:00 UTC\+08:00前接续整批设备交付确认。

#### 3. 销售方交付《整批设备交付确认》

2026年6月20日 09:00 UTC\+08:00 · 销售方（远山制造） → 购买方（客户）

[`confirmEquipmentSalesDelivery`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-delivery-request~1confirmation/post) · `ev:confirm-equipment-sales-delivery`

- **承接第 21 幕第 9 步**：生产部门确认《完工入库确认》
- **承接第 25 幕第 2 步**：购买方请求《整批设备交付请求》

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

- **承接第 25 幕第 1 步**：销售方签署《整批设备销售协议》
- **承接第 25 幕第 3 步**：销售方交付《整批设备交付确认》

远山制造凭《整批设备交付确认》请客户验收。

##### 客户验收请求

- 发起时间：2026年6月20日 09:15 UTC\+08:00
- 截止时间：2026年6月20日 17:00 UTC\+08:00

> **协同待办**：待购买方于2026年6月20日 17:00 UTC\+08:00前接续客户合格验收确认。

#### 5. 购买方验收《客户合格验收确认》

2026年6月20日 10:00 UTC\+08:00 · 购买方（客户） → 销售方（远山制造）

[`confirmEquipmentSalesAcceptance`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1equipment-sales-acceptance-request~1confirmation/post) · `ev:confirm-equipment-sales-acceptance`

- **承接第 21 幕第 9 步**：生产部门确认《完工入库确认》
- **承接第 25 幕第 1 步**：销售方签署《整批设备销售协议》
- **承接第 25 幕第 3 步**：销售方交付《整批设备交付确认》
- **承接第 25 幕第 4 步**：销售方提请验收《客户验收请求》

客户签发《客户合格验收确认》，完成整批设备验收。

##### 客户合格验收确认（扮演：验收及结转依据）

- 客户验收合格：是
- 发生时间：2026年6月20日 10:00 UTC\+08:00
- 本笔合同价（分）：100000000（引自《整批设备销售协议》）
- 结转成本（分）：80000000（按「验收结转成本」自动核算）
- 本批完工成本（分）：80000000（引自《完工入库确认》）
- 销售利润（分）：20000000（按「验收确认销售利润」自动核算）
- 确认收入（分）：100000000（按「验收确认收入」自动核算）

> **协同待办**：待销售方接续销售回款请求。

</details>

<details>
<summary>第 26 幕 · 客户一次足额回款（payment）</summary>

#### 1. 销售方请款《销售回款请求》

2026年6月20日 11:00 UTC\+08:00 · 销售方（远山制造）

[`requestSalesPaymentRequest`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request/post) · `ev:request-sales-payment-request`

- **承接第 25 幕第 1 步**：销售方签署《整批设备销售协议》
- **承接第 25 幕第 5 步**：购买方验收《客户合格验收确认》

远山制造凭《客户合格验收确认》发出回款请求。

##### 销售回款请求

- 发起时间：2026年6月20日 11:00 UTC\+08:00
- 截止时间：2026年7月8日 10:00 UTC\+08:00
- 验收应收（分）：100000000（引自《客户合格验收确认》）

> **协同待办**：待购买方于2026年7月8日 10:00 UTC\+08:00前接续客户回款到账确认、到期回款核对确认。

</details>

<details>
<summary>第 27 幕 · 客户到期仅回款四十万元（payment）</summary>

#### 1. 购买方确认到账《客户回款到账确认》

2026年7月1日 09:00 UTC\+08:00 · 购买方（客户）

[`confirmSalesPaymentCredit`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-credits/post) · `ev:confirm-sales-payment-credit`

- **承接第 26 幕第 1 步**：销售方请款《销售回款请求》

客户凭银行流水确认原请款已部分到账。

##### 客户回款到账确认（扮演：银行到账依据）

- 银行流水号：SIM\-PARTIAL\-001
- 实收款（分）：40000000
- 发生时间：2026年7月1日 09:00 UTC\+08:00

> **协同待办**：待接续到期回款核对确认、财务明细交接单、财务核对结果，责任方待明确。

#### 2. 购买方核对《到期回款核对确认》

2026年7月8日 10:00 UTC\+08:00 · 购买方（客户）

[`confirmSalesPaymentDeadlineReview`](../delivery/release/openapi.json#/paths/~1equipment-sales-termses~1%7BcontractId%7D~1sales-payment-request~1confirmation/post) · `ev:confirm-sales-payment-deadline-review`

- **承接第 13 幕第 5 步**：设备采购方付款《设备付款凭证》
- **承接第 18 幕第 4 步**：原料供货方请款《原料应付请求》
- **承接第 24 幕第 2 步**：员工请款《直接工资应付请求》
- **承接第 26 幕第 1 步**：销售方请款《销售回款请求》
- **承接第 27 幕第 1 步**：购买方确认到账《客户回款到账确认》

双方凭原回单和应付凭证到期核对欠款及资金缺口。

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

> **协同待办**：待接续财务明细交接单、财务核对结果，责任方待明确。

</details>

<details open>
<summary>第 28 幕 · 财务核算</summary>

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

- **承接第 27 幕第 1 步**：购买方确认到账《客户回款到账确认》
- **承接第 27 幕第 2 步**：购买方核对《到期回款核对确认》
- **承接第 28 幕第 1 步**：财务人员签署《财务核算交接约定》

财务人员凭同一套验收、银行回单及到期核对资料提交三笔明细。

##### 财务明细交接单

- 发起时间：2026年7月8日 10:00 UTC\+08:00
- 截止时间：2026年7月8日 17:00 UTC\+08:00

> **协同待办**：待财务负责人于2026年7月8日 17:00 UTC\+08:00前接续验收及结转依据、银行到账依据、到期回款核对依据、财务核对结果。

#### 3. 财务负责人签发《财务核对结果》

2026年7月8日 10:05 UTC\+08:00 · 财务负责人（远山制造） → 财务人员（远山制造）

[`confirmFinancialHandoffResult`](../delivery/release/openapi.json#/paths/~1financial-handoff-requests~1%7BfinancialHandoffRequestId%7D~1confirmation/post) · `ev:confirm-financial-handoff-result`

- **承接第 27 幕第 1 步**：购买方确认到账《客户回款到账确认》
- **承接第 27 幕第 2 步**：购买方核对《到期回款核对确认》
- **承接第 28 幕第 2 步**：财务人员提交《财务明细交接单》

财务负责人核对三笔明细并签发《财务核对结果》。

##### 财务核对结果

- 发生时间：2026年7月8日 10:05 UTC\+08:00
- 银行实收（分）：40000000（按「沿用银行实收」自动核算）
- 已结转成本（分）：80000000（按「沿用已结转成本」自动核算）
- 未收金额（分）：60000000（按「沿用到期未收金额」自动核算）
- 利润（分）：20000000（按「核对验收利润」自动核算）
- 已验收收入（分）：100000000（按「沿用验收收入」自动核算）

</details>
