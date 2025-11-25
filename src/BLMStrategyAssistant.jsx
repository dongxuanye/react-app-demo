import React, {useState, useRef} from 'react';
import {
    ChevronRight,
    ChevronLeft,
    Save,
    FileText,
    Target,
    TrendingUp,
    Lightbulb,
    Layout,
    CheckSquare,
    Users,
    Award,
    BarChart,
    Download,
    Copy,
    RefreshCw
} from 'lucide-react';
import ManagementPlatform from "./ManagementPlatform";

const BLMStrategyAssistant = () => {
    // ---------------- State Management ----------------
    const [currentStep, setCurrentStep] = useState(0);
    const [showReport, setShowReport] = useState(false);

    // Data structure mirroring the BLM model
    const [formData, setFormData] = useState({
        // 1. 差距分析
        gapAnalysis: {
            performanceGap: '', // 业绩差距
            opportunityGap: '', // 机会差距
            rootCause: ''       // 根因分析
        },
        // 2. 战略意图
        strategicIntent: {
            vision: '',         // 愿景与使命
            strategicGoals: '', // 战略目标（近期/中期）
            businessScope: ''   // 业务范围
        },
        // 3. 市场洞察
        marketInsight: {
            macroEnv: '',       // 宏观环境
            customers: '',      // 客户需求
            competitors: '',    // 竞争对手
            ownAbility: ''      // 自身能力
        },
        // 4. 创新焦点
        innovationFocus: {
            growthMode: '',     // 增长模式
            innovativePoints: ''// 创新切入点
        },
        // 5. 业务设计
        businessDesign: {
            customerSelection: '', // 客户选择
            valueProposition: '',  // 价值主张
            profitModel: '',       // 盈利模式
            strategicControl: ''   // 战略控制点
        },
        // 6. 关键任务
        keyTasks: {
            topTasks: '',          // 年度必赢之战
            dependencies: ''       // 依赖关系
        },
        // 7. 组织与人才 (Execution Foundation)
        execution: {
            formalOrg: '',         // 正式组织
            talent: '',            // 人才
            culture: ''            // 文化与氛围
        }
    });

    // ---------------- Configuration ----------------

    const steps = [
        {
            id: 'gap',
            title: '差距分析',
            icon: <BarChart className="w-5 h-5"/>,
            desc: '战略的起点：明确我们在哪里，要去哪里',
            fields: [
                {
                    key: 'gapAnalysis.performanceGap',
                    label: '业绩差距 (Performance Gap)',
                    placeholder: '现有业务结果与预定目标之间的差距是什么？(例如：销售额差500万，利润率低2%)',
                    tip: '业绩差距通常可以通过优化现有运营来解决。'
                },
                {
                    key: 'gapAnalysis.opportunityGap',
                    label: '机会差距 (Opportunity Gap)',
                    placeholder: '现有经营结果与潜在市场机会之间的差距是什么？(例如：错失了AI转型的先机)',
                    tip: '机会差距需要通过新的战略设计来弥补。'
                },
                {
                    key: 'gapAnalysis.rootCause',
                    label: '根因分析',
                    placeholder: '造成上述差距的根本原因是什么？是执行力问题还是战略本身的问题？',
                    tip: '多问几个“为什么”来找到根本原因。'
                }
            ]
        },
        {
            id: 'intent',
            title: '战略意图',
            icon: <Target className="w-5 h-5"/>,
            desc: '组织的方向：愿景、战略目标与近期目标',
            fields: [
                {
                    key: 'strategicIntent.vision',
                    label: '愿景与使命',
                    placeholder: '我们想成为什么样的公司？我们的存在为社会/客户解决了什么根本问题？',
                    tip: '愿景应具有感召力，指引未来3-5年的方向。'
                },
                {
                    key: 'strategicIntent.strategicGoals',
                    label: '战略目标',
                    placeholder: '未来3年的具体的财务目标和市场目标是什么？(例如：2026年营收破10亿，市占率第一)',
                    tip: '目标需要符合SMART原则（具体、可衡量、可达成、相关性、时限性）。'
                }
            ]
        },
        {
            id: 'insight',
            title: '市场洞察',
            icon: <TrendingUp className="w-5 h-5"/>,
            desc: '看清局势：宏观、客户、竞争与自身',
            fields: [
                {
                    key: 'marketInsight.macroEnv',
                    label: '宏观趋势',
                    placeholder: '政策、经济、社会、技术(PEST)方面有哪些关键变化？',
                    tip: '重点关注对业务有直接冲击的趋势。'
                },
                {
                    key: 'marketInsight.customers',
                    label: '客户痛点与需求',
                    placeholder: '客户未被满足的痛点是什么？他们的购买行为在发生什么变化？',
                    tip: '以客户为中心，而非以产品为中心。'
                },
                {
                    key: 'marketInsight.competitors',
                    label: '竞争对手动向',
                    placeholder: '主要对手在做什么？他们的优势和劣势是什么？',
                    tip: '不要忽视潜在的跨界竞争者。'
                }
            ]
        },
        {
            id: 'innovation',
            title: '创新焦点',
            icon: <Lightbulb className="w-5 h-5"/>,
            desc: '如何赢：业务组合与创新模式',
            fields: [
                {
                    key: 'innovationFocus.growthMode',
                    label: '未来业务组合',
                    placeholder: '哪些是现金牛业务？哪些是明星业务？哪些需要退出？',
                    tip: '参考波士顿矩阵或三层面理论。'
                },
                {
                    key: 'innovationFocus.innovativePoints',
                    label: '创新切入点',
                    placeholder: '是在产品技术上创新，还是商业模式、运营流程上创新？',
                    tip: '创新是为了解决市场洞察中发现的“机会差距”。'
                }
            ]
        },
        {
            id: 'design',
            title: '业务设计',
            icon: <Layout className="w-5 h-5"/>,
            desc: '落地的顶层设计：客户、价值、盈利与控制点',
            fields: [
                {
                    key: 'businessDesign.customerSelection',
                    label: '客户选择',
                    placeholder: '我们到底服务谁？不服务谁？',
                    tip: '舍弃非目标客户同样重要。'
                },
                {
                    key: 'businessDesign.valueProposition',
                    label: '价值主张',
                    placeholder: '我们提供什么独特价值让客户选择我们而非对手？(例如：极致性价比、最快交付)',
                    tip: '一句话能说清楚的卖点。'
                },
                {
                    key: 'businessDesign.profitModel',
                    label: '盈利模式',
                    placeholder: '我们如何赚钱？(例如：卖硬件、SaaS订阅、增值服务)',
                    tip: '确保收入覆盖成本并产生利润。'
                },
                {
                    key: 'businessDesign.strategicControl',
                    label: '战略控制点',
                    placeholder: '我们如何保护利润不被竞争对手侵蚀？(例如：专利、品牌、转换成本、规模效应)',
                    tip: '这是中长期竞争力的护城河。'
                }
            ]
        },
        {
            id: 'tasks',
            title: '关键任务',
            icon: <CheckSquare className="w-5 h-5"/>,
            desc: '连接战略与执行：年度必赢之战',
            fields: [
                {
                    key: 'keyTasks.topTasks',
                    label: '年度必赢之战',
                    placeholder: '为了实现业务设计，今年必须打赢哪几场仗？',
                    tip: '列出3-5个最关键的任务，不要太多。'
                },
                {
                    key: 'keyTasks.dependencies',
                    label: '相互依赖关系',
                    placeholder: '这些任务之间有什么依赖？需要什么资源支持？',
                    tip: '确保任务之间不冲突，资源分配合理。'
                }
            ]
        },
        {
            id: 'execution',
            title: '组织与人才',
            icon: <Users className="w-5 h-5"/>,
            desc: '执行的基石：组织、人才与文化',
            fields: [
                {
                    key: 'execution.formalOrg',
                    label: '正式组织',
                    placeholder: '现有的组织架构、KPI考核机制是否支持关键任务的达成？需要调整吗？',
                    tip: '结构跟随战略。'
                },
                {
                    key: 'execution.talent',
                    label: '关键人才',
                    placeholder: '我们缺乏什么样的人才？如何获取或培养？',
                    tip: '关键任务需要关键人才来承接。'
                },
                {
                    key: 'execution.culture',
                    label: '文化与氛围',
                    placeholder: '我们需要什么样的组织氛围？(例如：鼓励试错、客户第一、狼性文化)',
                    tip: '文化是隐性的控制系统。'
                }
            ]
        }
    ];

    // ---------------- Handlers ----------------

    const handleInputChange = (path, value) => {
        const keys = path.split('.');
        if (keys.length === 2) {
            setFormData(prev => ({
                ...prev,
                [keys[0]]: {
                    ...prev[keys[0]],
                    [keys[1]]: value
                }
            }));
        }
    };

    const getFieldValue = (path) => {
        const keys = path.split('.');
        if (keys.length === 2) {
            return formData[keys[0]][keys[1]];
        }
        return '';
    };

    const nextStep = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(curr => curr + 1);
        } else {
            setShowReport(true);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setCurrentStep(curr => curr - 1);
        }
    };

    const copyToClipboard = () => {
        const reportText = document.getElementById('strategy-report').innerText;
        navigator.clipboard.writeText(reportText);
        alert('报告内容已复制到剪贴板！');
    };

    const resetForm = () => {
        if (window.confirm("确定要清空所有内容并重新开始吗？")) {
            setFormData({
                gapAnalysis: {performanceGap: '', opportunityGap: '', rootCause: ''},
                strategicIntent: {vision: '', strategicGoals: '', businessScope: ''},
                marketInsight: {macroEnv: '', customers: '', competitors: '', ownAbility: ''},
                innovationFocus: {growthMode: '', innovativePoints: ''},
                businessDesign: {customerSelection: '', valueProposition: '', profitModel: '', strategicControl: ''},
                keyTasks: {topTasks: '', dependencies: ''},
                execution: {formalOrg: '', talent: '', culture: ''}
            });
            setCurrentStep(0);
            setShowReport(false);
        }
    };

    // ---------------- Render Views ----------------

    const renderSidebar = () => (
        <div className="w-full md:w-64 bg-slate-800 text-white flex-shrink-0 md:h-screen overflow-y-auto">
            <div className="p-6 border-b border-slate-700">
                <h1 className="text-xl font-bold flex items-center gap-2">
                    <Award className="text-blue-400"/>
                    BLM 战略助手
                </h1>
                <p className="text-xs text-slate-400 mt-2">业务领先模型规划工具</p>
            </div>
            <nav className="p-4 space-y-2">
                {steps.map((step, index) => (
                    <button
                        key={step.id}
                        onClick={() => {
                            setShowReport(false);
                            setCurrentStep(index);
                        }}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                            currentStep === index && !showReport
                                ? 'bg-blue-600 text-white shadow-md'
                                : 'text-slate-300 hover:bg-slate-700 hover:text-white'
                        }`}
                    >
                        <div
                            className={`p-1 rounded ${currentStep === index && !showReport ? 'bg-blue-500' : 'bg-slate-600'}`}>
                            {step.icon}
                        </div>
                        <span>{step.title}</span>
                    </button>
                ))}
                <div className="border-t border-slate-700 my-4 pt-4">
                    <button
                        onClick={() => setShowReport(true)}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                            showReport
                                ? 'bg-green-600 text-white shadow-md'
                                : 'text-green-400 hover:bg-slate-700'
                        }`}
                    >
                        <div className="p-1 rounded bg-slate-600">
                            <FileText className="w-5 h-5"/>
                        </div>
                        <span>生成报告</span>
                    </button>
                </div>
            </nav>

            <div className="p-4 mt-auto border-t border-slate-700">
                <button onClick={resetForm}
                        className="flex items-center gap-2 text-xs text-slate-400 hover:text-red-400 transition-colors">
                    <RefreshCw className="w-3 h-3"/> 重置所有内容
                </button>
            </div>
        </div>
    );

    const renderInputArea = () => {
        const step = steps[currentStep];
        return (
            <div className="flex-1 overflow-y-auto bg-slate-50 p-6 md:p-12">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="mb-8">
                        <div className="flex items-center gap-3 text-blue-600 mb-2">
                            {step.icon}
                            <span
                                className="font-bold tracking-wide uppercase text-sm">Step {currentStep + 1} of {steps.length}</span>
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 mb-2">{step.title}</h2>
                        <p className="text-lg text-slate-600">{step.desc}</p>
                    </div>

                    {/* Form Fields */}
                    <div className="space-y-8 bg-white p-8 rounded-xl shadow-sm border border-slate-200">
                        {step.fields.map((field, idx) => (
                            <div key={idx} className="space-y-3">
                                <label className="block text-sm font-semibold text-slate-800">
                                    {field.label}
                                </label>
                                {field.tip && (
                                    <div
                                        className="flex items-start gap-2 text-xs text-blue-600 bg-blue-50 p-2 rounded">
                                        <Lightbulb className="w-4 h-4 flex-shrink-0 mt-0.5"/>
                                        <span>{field.tip}</span>
                                    </div>
                                )}
                                <textarea
                                    className="w-full p-4 text-slate-700 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all min-h-[120px]"
                                    placeholder={field.placeholder}
                                    value={getFieldValue(field.key)}
                                    onChange={(e) => handleInputChange(field.key, e.target.value)}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Navigation Buttons */}
                    <div className="flex justify-between items-center mt-8">
                        <button
                            onClick={prevStep}
                            disabled={currentStep === 0}
                            className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-colors ${
                                currentStep === 0
                                    ? 'text-slate-300 cursor-not-allowed'
                                    : 'text-slate-600 hover:bg-slate-200'
                            }`}
                        >
                            <ChevronLeft className="w-5 h-5"/> 上一步
                        </button>
                        <button
                            onClick={nextStep}
                            className="flex items-center gap-2 px-8 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all hover:translate-y-[-1px]"
                        >
                            {currentStep === steps.length - 1 ? '生成报告' : '下一步'}
                            <ChevronRight className="w-5 h-5"/>
                        </button>
                    </div>
                </div>
            </div>
        );
    };

    const renderReport = () => (
        <div className="flex-1 overflow-y-auto bg-slate-100 p-6 md:p-12">
            <div className="max-w-4xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-slate-900">战略规划报告预览</h2>
                    <div className="flex gap-3">
                        <button onClick={() => setShowReport(false)}
                                className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-lg">
                            返回编辑
                        </button>
                        <button onClick={copyToClipboard}
                                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 shadow-sm">
                            <Copy className="w-4 h-4"/> 复制内容
                        </button>
                    </div>
                </div>

                <div id="strategy-report"
                     className="bg-white p-10 rounded-xl shadow-lg border border-slate-200 space-y-8 font-serif text-slate-800 leading-relaxed">

                    <div className="text-center border-b-2 border-slate-100 pb-6 mb-8">
                        <h1 className="text-4xl font-bold text-slate-900 mb-2">BLM 战略规划报告</h1>
                        <p className="text-slate-500">{new Date().toLocaleDateString()}</p>
                    </div>

                    {/* Section 1: Gap */}
                    <section>
                        <h3 className="text-xl font-bold text-blue-800 border-l-4 border-blue-600 pl-3 mb-4">一、差距分析</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="bg-slate-50 p-4 rounded-lg">
                                <h4 className="font-bold text-slate-700 mb-2">业绩差距</h4>
                                <p className="whitespace-pre-wrap">{formData.gapAnalysis.performanceGap || '未填写'}</p>
                            </div>
                            <div className="bg-slate-50 p-4 rounded-lg">
                                <h4 className="font-bold text-slate-700 mb-2">机会差距</h4>
                                <p className="whitespace-pre-wrap">{formData.gapAnalysis.opportunityGap || '未填写'}</p>
                            </div>
                        </div>
                        <div className="mt-4 bg-red-50 p-4 rounded-lg border border-red-100">
                            <h4 className="font-bold text-red-800 mb-2">根因分析</h4>
                            <p className="whitespace-pre-wrap text-red-900">{formData.gapAnalysis.rootCause || '未填写'}</p>
                        </div>
                    </section>

                    {/* Section 2: Strategy */}
                    <section>
                        <h3 className="text-xl font-bold text-blue-800 border-l-4 border-blue-600 pl-3 mb-4">二、战略规划</h3>

                        <div className="mb-6">
                            <h4 className="text-lg font-bold text-slate-900 mb-2">1. 战略意图</h4>
                            <p className="mb-2"><span
                                className="font-semibold">愿景与使命：</span> {formData.strategicIntent.vision || '未填写'}
                            </p>
                            <p><span
                                className="font-semibold">战略目标：</span> {formData.strategicIntent.strategicGoals || '未填写'}
                            </p>
                        </div>

                        <div className="mb-6">
                            <h4 className="text-lg font-bold text-slate-900 mb-2">2. 市场洞察 (五看)</h4>
                            <ul className="list-disc ml-5 space-y-1">
                                <li><span
                                    className="font-semibold">宏观趋势：</span> {formData.marketInsight.macroEnv || '未填写'}
                                </li>
                                <li><span
                                    className="font-semibold">客户需求：</span> {formData.marketInsight.customers || '未填写'}
                                </li>
                                <li><span
                                    className="font-semibold">竞争对手：</span> {formData.marketInsight.competitors || '未填写'}
                                </li>
                            </ul>
                        </div>

                        <div className="mb-6">
                            <h4 className="text-lg font-bold text-slate-900 mb-2">3. 创新焦点</h4>
                            <p className="mb-1"><span
                                className="font-semibold">增长模式：</span> {formData.innovationFocus.growthMode || '未填写'}
                            </p>
                            <p><span
                                className="font-semibold">创新切入点：</span> {formData.innovationFocus.innovativePoints || '未填写'}
                            </p>
                        </div>

                        <div className="bg-blue-50 p-6 rounded-lg border border-blue-100">
                            <h4 className="text-lg font-bold text-blue-900 mb-4">4. 业务设计 (Business Design)</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <span className="block text-sm text-blue-600 font-bold uppercase">客户选择</span>
                                    <p>{formData.businessDesign.customerSelection || '未填写'}</p>
                                </div>
                                <div>
                                    <span className="block text-sm text-blue-600 font-bold uppercase">价值主张</span>
                                    <p>{formData.businessDesign.valueProposition || '未填写'}</p>
                                </div>
                                <div>
                                    <span className="block text-sm text-blue-600 font-bold uppercase">盈利模式</span>
                                    <p>{formData.businessDesign.profitModel || '未填写'}</p>
                                </div>
                                <div>
                                    <span className="block text-sm text-blue-600 font-bold uppercase">战略控制点</span>
                                    <p>{formData.businessDesign.strategicControl || '未填写'}</p>
                                </div>
                            </div>
                        </div>
                    </section>

                    {/* Section 3: Execution */}
                    <section>
                        <h3 className="text-xl font-bold text-blue-800 border-l-4 border-blue-600 pl-3 mb-4">三、执行与落地</h3>

                        <div className="mb-6">
                            <h4 className="text-lg font-bold text-slate-900 mb-2">关键任务 (必赢之战)</h4>
                            <div className="p-4 bg-yellow-50 border-l-4 border-yellow-400 rounded-r-lg">
                                <p className="font-medium text-slate-800 whitespace-pre-wrap">{formData.keyTasks.topTasks || '未填写'}</p>
                            </div>
                            <p className="mt-2 text-sm text-slate-500"><span
                                className="font-semibold">依赖关系：</span>{formData.keyTasks.dependencies || '暂无'}</p>
                        </div>

                        <div>
                            <h4 className="text-lg font-bold text-slate-900 mb-2">组织支撑</h4>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="border border-slate-200 p-3 rounded">
                                    <h5 className="font-bold text-slate-700 text-sm mb-1">正式组织</h5>
                                    <p className="text-sm">{formData.execution.formalOrg || '未填写'}</p>
                                </div>
                                <div className="border border-slate-200 p-3 rounded">
                                    <h5 className="font-bold text-slate-700 text-sm mb-1">关键人才</h5>
                                    <p className="text-sm">{formData.execution.talent || '未填写'}</p>
                                </div>
                                <div className="border border-slate-200 p-3 rounded">
                                    <h5 className="font-bold text-slate-700 text-sm mb-1">文化氛围</h5>
                                    <p className="text-sm">{formData.execution.culture || '未填写'}</p>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    )
}

export default BLMStrategyAssistant;