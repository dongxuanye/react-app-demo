import React, { useState } from 'react';
import {
    LayoutGrid,
    Target,
    TrendingUp,
    Users,
    Lightbulb,
    Settings,
    LogOut,
    ChevronRight,
    ArrowLeft,
    Play,
    BarChart,
    Layout,
    CheckSquare,
    Award,
    FileText,
    Copy,
    RefreshCw,
    ChevronLeft,
    Save,
    Grid
} from 'lucide-react';

// ============================================================================
// 模块 1: BLM 战略规划助手 (核心功能组件)
// ============================================================================

const BLMStrategyAssistant = ({ onBack }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [showReport, setShowReport] = useState(false);

    const [formData, setFormData] = useState({
        gapAnalysis: { performanceGap: '', opportunityGap: '', rootCause: '' },
        strategicIntent: { vision: '', strategicGoals: '', businessScope: '' },
        marketInsight: { macroEnv: '', customers: '', competitors: '', ownAbility: '' },
        innovationFocus: { growthMode: '', innovativePoints: '' },
        businessDesign: { customerSelection: '', valueProposition: '', profitModel: '', strategicControl: '' },
        keyTasks: { topTasks: '', dependencies: '' },
        execution: { formalOrg: '', talent: '', culture: '' }
    });

    const steps = [
        { id: 'gap', title: '差距分析', icon: <BarChart className="w-5 h-5" />, desc: '战略的起点：明确我们在哪里，要去哪里', fields: [{ key: 'gapAnalysis.performanceGap', label: '业绩差距', tip: '现有业务结果与预定目标之间的差距' }, { key: 'gapAnalysis.opportunityGap', label: '机会差距', tip: '现有经营结果与潜在市场机会之间的差距' }, { key: 'gapAnalysis.rootCause', label: '根因分析', tip: '造成差距的根本原因' }] },
        { id: 'intent', title: '战略意图', icon: <Target className="w-5 h-5" />, desc: '组织的方向：愿景、战略目标与近期目标', fields: [{ key: 'strategicIntent.vision', label: '愿景与使命', tip: '未来的方向与存在的意义' }, { key: 'strategicIntent.strategicGoals', label: '战略目标', tip: '未来3年的具体财务与市场目标' }] },
        { id: 'insight', title: '市场洞察', icon: <TrendingUp className="w-5 h-5" />, desc: '看清局势：宏观、客户、竞争与自身', fields: [{ key: 'marketInsight.macroEnv', label: '宏观趋势', tip: 'PEST分析' }, { key: 'marketInsight.customers', label: '客户痛点', tip: '未被满足的需求' }, { key: 'marketInsight.competitors', label: '竞争对手', tip: '对手的动向与优劣势' }] },
        { id: 'innovation', title: '创新焦点', icon: <Lightbulb className="w-5 h-5" />, desc: '如何赢：业务组合与创新模式', fields: [{ key: 'innovationFocus.growthMode', label: '未来业务组合', tip: '明星、现金牛、瘦狗业务' }, { key: 'innovationFocus.innovativePoints', label: '创新切入点', tip: '技术、模式或流程创新' }] },
        { id: 'design', title: '业务设计', icon: <Layout className="w-5 h-5" />, desc: '落地的顶层设计：客户、价值、盈利与控制点', fields: [{ key: 'businessDesign.customerSelection', label: '客户选择', tip: '服务谁，不服务谁' }, { key: 'businessDesign.valueProposition', label: '价值主张', tip: '为何选择我们' }, { key: 'businessDesign.profitModel', label: '盈利模式', tip: '如何赚钱' }, { key: 'businessDesign.strategicControl', label: '战略控制点', tip: '护城河' }] },
        { id: 'tasks', title: '关键任务', icon: <CheckSquare className="w-5 h-5" />, desc: '连接战略与执行：年度必赢之战', fields: [{ key: 'keyTasks.topTasks', label: '年度必赢之战', tip: '必须打赢的几场仗' }, { key: 'keyTasks.dependencies', label: '依赖关系', tip: '资源与协同' }] },
        { id: 'execution', title: '组织与人才', icon: <Users className="w-5 h-5" />, desc: '执行的基石：组织、人才与文化', fields: [{ key: 'execution.formalOrg', label: '正式组织', tip: '架构与KPI' }, { key: 'execution.talent', label: '关键人才', tip: '人才缺口与获取' }, { key: 'execution.culture', label: '文化与氛围', tip: '软性控制系统' }] }
    ];

    const handleInputChange = (path, value) => {
        const keys = path.split('.');
        if (keys.length === 2) setFormData(prev => ({ ...prev, [keys[0]]: { ...prev[keys[0]], [keys[1]]: value } }));
    };

    const getFieldValue = (path) => {
        const keys = path.split('.');
        return keys.length === 2 ? formData[keys[0]][keys[1]] : '';
    };

    const copyToClipboard = () => {
        const reportText = document.getElementById('strategy-report')?.innerText;
        if(reportText) { navigator.clipboard.writeText(reportText); alert('已复制！'); }
    };

    // BLM 子组件渲染逻辑
    return (
        <div className="flex flex-col h-full bg-slate-50">
            {/* Tool Header */}
            <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between flex-shrink-0">
                <div className="flex items-center gap-4">
                    <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
                        <ArrowLeft className="w-5 h-5" />
                    </button>
                    <div>
                        <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
                            <Award className="w-5 h-5 text-blue-600" /> BLM 战略规划助手
                        </h2>
                        <p className="text-xs text-slate-500">Business Leadership Model</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    {!showReport && <div className="text-sm font-medium text-slate-400">步骤 {currentStep + 1} / {steps.length}</div>}
                </div>
            </div>

            {/* Tool Content */}
            <div className="flex-1 overflow-hidden flex">
                {/* Sidebar Steps */}
                <div className="w-64 bg-white border-r border-slate-200 overflow-y-auto hidden md:block">
                    <div className="p-4 space-y-1">
                        {steps.map((step, idx) => (
                            <button
                                key={step.id}
                                onClick={() => { setCurrentStep(idx); setShowReport(false); }}
                                className={`w-full text-left px-4 py-3 rounded-lg text-sm flex items-center gap-3 transition-colors ${currentStep === idx && !showReport ? 'bg-blue-50 text-blue-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
                            >
                                <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${currentStep === idx && !showReport ? 'bg-blue-200 text-blue-800' : 'bg-slate-100 text-slate-500'}`}>{idx + 1}</div>
                                {step.title}
                            </button>
                        ))}
                        <div className="pt-4 mt-4 border-t border-slate-100">
                            <button onClick={() => setShowReport(true)} className={`w-full text-left px-4 py-3 rounded-lg text-sm flex items-center gap-3 ${showReport ? 'bg-green-50 text-green-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}>
                                <FileText className="w-5 h-5" /> 生成报告
                            </button>
                        </div>
                    </div>
                </div>

                {/* Main Work Area */}
                <div className="flex-1 overflow-y-auto p-8 bg-slate-50/50">
                    <div className="max-w-4xl mx-auto">
                        {showReport ? (
                            // Report View
                            <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-200 animate-in fade-in duration-300">
                                <div className="flex justify-between mb-8 border-b pb-4">
                                    <h1 className="text-2xl font-bold text-slate-800">战略规划报告</h1>
                                    <button onClick={copyToClipboard} className="text-blue-600 hover:bg-blue-50 px-3 py-1 rounded flex items-center gap-2 text-sm"><Copy className="w-4 h-4"/> 复制</button>
                                </div>
                                <div id="strategy-report" className="space-y-6 text-slate-700">
                                    {/* Simplified report structure for brevity in this platform demo */}
                                    <section>
                                        <h3 className="font-bold text-lg text-blue-800 mb-2">一、差距与意图</h3>
                                        <p><strong>业绩差距：</strong> {formData.gapAnalysis.performanceGap || '-'}</p>
                                        <p><strong>愿景：</strong> {formData.strategicIntent.vision || '-'}</p>
                                    </section>
                                    <section>
                                        <h3 className="font-bold text-lg text-blue-800 mb-2">二、市场洞察</h3>
                                        <p><strong>客户需求：</strong> {formData.marketInsight.customers || '-'}</p>
                                    </section>
                                    <section>
                                        <h3 className="font-bold text-lg text-blue-800 mb-2">三、业务设计与执行</h3>
                                        <p><strong>价值主张：</strong> {formData.businessDesign.valueProposition || '-'}</p>
                                        <p><strong>必赢之战：</strong> {formData.keyTasks.topTasks || '-'}</p>
                                    </section>
                                </div>
                            </div>
                        ) : (
                            // Input View
                            <div className="animate-in slide-in-from-right-4 duration-300">
                                <div className="mb-6">
                                    <h2 className="text-2xl font-bold text-slate-800 mb-2">{steps[currentStep].title}</h2>
                                    <p className="text-slate-500">{steps[currentStep].desc}</p>
                                </div>
                                <div className="space-y-6">
                                    {steps[currentStep].fields.map((field, i) => (
                                        <div key={i} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
                                            <label className="block text-sm font-semibold text-slate-700 mb-2">{field.label}</label>
                                            <div className="text-xs text-blue-600 bg-blue-50 p-2 rounded mb-3 flex items-start gap-2">
                                                <Lightbulb className="w-3 h-3 mt-0.5" /> {field.tip}
                                            </div>
                                            <textarea
                                                className="w-full h-32 p-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-slate-700"
                                                placeholder="请输入您的思考..."
                                                value={getFieldValue(field.key)}
                                                onChange={(e) => handleInputChange(field.key, e.target.value)}
                                            />
                                        </div>
                                    ))}
                                </div>
                                <div className="mt-8 flex justify-between">
                                    <button onClick={() => setCurrentStep(c => Math.max(0, c-1))} disabled={currentStep===0} className="px-6 py-2 rounded-lg border border-slate-300 text-slate-600 disabled:opacity-50 hover:bg-slate-50">上一步</button>
                                    <button onClick={() => currentStep < steps.length-1 ? setCurrentStep(c => c+1) : setShowReport(true)} className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow-lg shadow-blue-200">
                                        {currentStep === steps.length-1 ? '生成报告' : '下一步'}
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};


// ============================================================================
// 模块 2: 平台主界面 (Dashboard)
// ============================================================================

const ManagementPlatform = () => {
    const [activeApp, setActiveApp] = useState(null); // 'blm', 'okr', etc.
    const [activeCategory, setActiveCategory] = useState('all');

    const categories = [
        { id: 'all', label: '全部工具' },
        { id: 'strategy', label: '战略规划' },
        { id: 'execution', label: '执行落地' },
        { id: 'innovation', label: '产品创新' },
        { id: 'org', label: '组织管理' }
    ];

    const tools = [
        {
            id: 'blm',
            title: 'BLM 战略规划',
            desc: '基于业务领先模型，从差距分析到战略执行的全链路闭环工具。',
            category: 'strategy',
            icon: <Award className="w-8 h-8 text-blue-600" />,
            color: 'bg-blue-50 border-blue-100',
            status: 'ready'
        },
        {
            id: 'okr',
            title: 'OKR 目标管理',
            desc: '目标与关键结果拆解助手，确保上下同欲，聚焦核心目标。',
            category: 'execution',
            icon: <Target className="w-8 h-8 text-purple-600" />,
            color: 'bg-purple-50 border-purple-100',
            status: 'coming'
        },
        {
            id: 'pest',
            title: 'PEST 宏观分析',
            desc: '政治、经济、社会、技术外部环境扫描工具。',
            category: 'strategy',
            icon: <TrendingUp className="w-8 h-8 text-indigo-600" />,
            color: 'bg-indigo-50 border-indigo-100',
            status: 'coming'
        },
        {
            id: 'canvas',
            title: '商业模式画布',
            desc: '9大模块快速梳理商业模式，厘清价值创造逻辑。',
            category: 'innovation',
            icon: <Layout className="w-8 h-8 text-orange-600" />,
            color: 'bg-orange-50 border-orange-100',
            status: 'coming'
        },
        {
            id: 'swot',
            title: 'SWOT 分析',
            desc: '优势、劣势、机会与威胁分析，经典的战略决策辅助工具。',
            category: 'strategy',
            icon: <Grid className="w-8 h-8 text-cyan-600" />,
            color: 'bg-cyan-50 border-cyan-100',
            status: 'coming'
        },
        {
            id: 'talent',
            title: '人才盘点九宫格',
            desc: '基于绩效与潜力的二维人才评估模型，识别人才梯队。',
            category: 'org',
            icon: <Users className="w-8 h-8 text-rose-600" />,
            color: 'bg-rose-50 border-rose-100',
            status: 'coming'
        }
    ];

    const filteredTools = activeCategory === 'all'
        ? tools
        : tools.filter(t => t.category === activeCategory);

    // 如果有激活的应用，渲染应用界面
    if (activeApp === 'blm') {
        return <BLMStrategyAssistant onBack={() => setActiveApp(null)} />;
    }

    // 默认渲染平台 Dashboard
    return (
        <div className="flex h-screen bg-slate-100 font-sans text-slate-800">

            {/* Sidebar Navigation */}
            <aside className="w-20 lg:w-64 bg-slate-900 text-slate-400 flex flex-col flex-shrink-0 transition-all duration-300">
                <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
                    <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-bold">M</div>
                    <span className="ml-3 font-bold text-white text-lg hidden lg:block">Methodology Hub</span>
                </div>

                <nav className="p-4 space-y-2 flex-1">
                    <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg bg-blue-900/30 text-blue-400">
                        <LayoutGrid className="w-5 h-5" />
                        <span className="hidden lg:block font-medium">工作台</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-slate-800 hover:text-slate-200 transition-colors">
                        <FileText className="w-5 h-5" />
                        <span className="hidden lg:block font-medium">我的报告</span>
                    </button>
                    <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-slate-800 hover:text-slate-200 transition-colors">
                        <Settings className="w-5 h-5" />
                        <span className="hidden lg:block font-medium">系统设置</span>
                    </button>
                </nav>

                <div className="p-4 border-t border-slate-800">
                    <button className="w-full flex items-center gap-3 px-3 py-3 rounded-lg hover:bg-red-900/20 hover:text-red-400 transition-colors">
                        <LogOut className="w-5 h-5" />
                        <span className="hidden lg:block font-medium">退出登录</span>
                    </button>
                </div>
            </aside>

            {/* Main Dashboard Area */}
            <main className="flex-1 overflow-y-auto">
                {/* Top Bar */}
                <header className="bg-white h-16 border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-10">
                    <h1 className="text-xl font-bold text-slate-800">欢迎回来，专家</h1>
                    <div className="flex items-center gap-4">
                        <div className="text-sm text-slate-500">2025年 战略规划季</div>
                        <div className="w-8 h-8 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center text-slate-600 font-bold">
                            Exp
                        </div>
                    </div>
                </header>

                <div className="p-8 max-w-7xl mx-auto">
                    {/* Banner */}
                    <div className="bg-gradient-to-r from-blue-900 to-indigo-900 rounded-2xl p-8 text-white mb-10 shadow-lg relative overflow-hidden">
                        <div className="relative z-10">
                            <h2 className="text-3xl font-bold mb-2">将管理智慧转化为企业动力</h2>
                            <p className="text-blue-200 max-w-xl">选择适合当前阶段的管理工具，开始您的结构化思考之旅。所有数据将自动同步至云端报告中心。</p>
                        </div>
                        <div className="absolute right-0 bottom-0 opacity-10 transform translate-x-10 translate-y-10">
                            <Target className="w-64 h-64" />
                        </div>
                    </div>

                    {/* Category Filter */}
                    <div className="flex flex-wrap gap-2 mb-8">
                        {categories.map(cat => (
                            <button
                                key={cat.id}
                                onClick={() => setActiveCategory(cat.id)}
                                className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                                    activeCategory === cat.id
                                        ? 'bg-slate-800 text-white shadow-md'
                                        : 'bg-white text-slate-600 border border-slate-200 hover:bg-slate-50'
                                }`}
                            >
                                {cat.label}
                            </button>
                        ))}
                    </div>

                    {/* Tools Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredTools.map(tool => (
                            <div
                                key={tool.id}
                                className={`group bg-white rounded-xl border-2 transition-all duration-300 flex flex-col h-64 ${
                                    tool.status === 'ready'
                                        ? 'border-slate-100 hover:border-blue-200 hover:shadow-xl cursor-pointer'
                                        : 'border-slate-100 opacity-70 grayscale-[0.5]'
                                }`}
                                onClick={() => tool.status === 'ready' && setActiveApp(tool.id)}
                            >
                                <div className={`p-6 flex-1`}>
                                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-4 ${tool.color}`}>
                                        {tool.icon}
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-blue-700 transition-colors">
                                        {tool.title}
                                    </h3>
                                    <p className="text-sm text-slate-500 leading-relaxed">
                                        {tool.desc}
                                    </p>
                                </div>

                                <div className="px-6 py-4 border-t border-slate-50 bg-slate-50/50 rounded-b-xl flex items-center justify-between">
                                    {tool.status === 'ready' ? (
                                        <>
                                            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider">立即使用</span>
                                            <div className="w-8 h-8 rounded-full bg-white border border-slate-200 flex items-center justify-center group-hover:bg-blue-600 group-hover:border-blue-600 group-hover:text-white transition-all">
                                                <Play className="w-3 h-3 fill-current" />
                                            </div>
                                        </>
                                    ) : (
                                        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                       Coming Soon
                    </span>
                                    )}
                                </div>
                            </div>
                        ))}

                        {/* Add New Placeholder */}
                        <div className="border-2 border-dashed border-slate-200 rounded-xl flex flex-col items-center justify-center h-64 text-slate-400 hover:text-slate-600 hover:border-slate-300 transition-colors cursor-pointer bg-slate-50/50">
                            <div className="w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3">
                                <Settings className="w-6 h-6" />
                            </div>
                            <span className="font-medium text-sm">自定义/添加新模型</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
};

export default ManagementPlatform;