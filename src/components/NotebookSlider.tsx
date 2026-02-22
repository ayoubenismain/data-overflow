import { useState } from "react";
import {
    Users,
    Wallet,
    Briefcase,
    MapPin,
    ShieldCheck,
    Clock,
    FileText,
    Car,
    PlusCircle,
    Calendar,
    Activity,
    Zap,
    Building2,
    UserPlus
} from "lucide-react";
import SlidePage from "./SlidePage";

export default function NotebookSlider() {
    const [activeIndex, setActiveIndex] = useState(0);
    const totalPages = 5;

    const [formData, setFormData] = useState({
        // Section 1: Demographics & Financials
        adultDependents: 0,
        childDependents: 0,
        infantDependents: 0,
        annualIncome: "",
        employmentStatus: "full-time",
        regionCode: "",

        // Section 2: Customer History & Risk Profile
        existingPolicyholder: false,
        previousClaims: 0,
        yearsWithoutClaims: 0,
        policyDuration: 12,
        policyCancelled: false,

        // Section 3: Policy Details & Preferences
        deductibleTier: "silver",
        paymentSchedule: "monthly",
        vehiclesCount: 1,
        customRiders: 0,
        gracePeriodExtensions: 0,

        // Section 4: Temporal & Operational
        policyStartYear: new Date().getFullYear(),
        policyStartMonth: new Date().getMonth() + 1,
        policyStartWeek: 1,
        policyStartDay: new Date().getDate(),
        daysSinceQuote: 0,
        underwritingDays: 1,
        amendmentsCount: 0,

        // Section 5: Broker & Acquisition
        brokerId: "",
        employerId: "",
        brokerAgencyType: "independent",
        acquisitionChannel: "online"
    });

    const handleInputChange = (field: string, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    };

    const handleDragEnd = (info: any) => {
        const swipeThreshold = 80;
        if (info.offset.y < -swipeThreshold) {
            if (activeIndex < totalPages - 1) setActiveIndex(activeIndex + 1);
        } else if (info.offset.y > swipeThreshold) {
            if (activeIndex > 0) setActiveIndex(activeIndex - 1);
        }
    };

    const InputField = ({ label, icon: Icon, type = "text", value, onChange, placeholder }: any) => (
        <div className="w-full space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Icon size={14} className="text-blue-500" />
                {label}
            </label>
            <input
                type={type}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder={placeholder}
                className="w-full bg-slate-50 border-b-2 border-slate-200 py-3 px-1 text-lg font-medium text-slate-800 focus:outline-none focus:border-blue-600 transition-colors placeholder:text-slate-300"
            />
        </div>
    );

    const SelectField = ({ label, icon: Icon, value, onChange, options }: any) => (
        <div className="w-full space-y-2">
            <label className="text-xs font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Icon size={14} className="text-blue-500" />
                {label}
            </label>
            <select
                value={value}
                onChange={(e) => onChange(e.target.value)}
                className="w-full bg-slate-50 border-b-2 border-slate-200 py-3 px-1 text-lg font-medium text-slate-800 focus:outline-none focus:border-blue-600 transition-colors appearance-none cursor-pointer"
            >
                {options.map((opt: any) => (
                    <option key={opt.value} value={opt.value}>{opt.label}</option>
                ))}
            </select>
        </div>
    );

    const CounterField = ({ label, icon: Icon, value, onChange }: any) => (
        <div className="w-full flex items-center justify-between py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                    <Icon size={18} className="text-blue-600" />
                </div>
                <span className="font-semibold text-slate-700">{label}</span>
            </div>
            <div className="flex items-center gap-4">
                <button
                    onClick={() => onChange(Math.max(0, value - 1))}
                    className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center text-xl font-bold text-slate-400 hover:border-blue-500 hover:text-blue-500 transition-colors"
                >
                    −
                </button>
                <span className="text-2xl font-black text-slate-900 w-8 text-center">{value}</span>
                <button
                    onClick={() => onChange(value + 1)}
                    className="w-10 h-10 rounded-full border-2 border-slate-200 flex items-center justify-center text-xl font-bold text-slate-400 hover:border-blue-500 hover:text-blue-500 transition-colors"
                >
                    +
                </button>
            </div>
        </div>
    );

    const ToggleField = ({ label, icon: Icon, value, onChange }: any) => (
        <div className="w-full flex items-center justify-between py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-50 rounded-lg">
                    <Icon size={18} className="text-blue-600" />
                </div>
                <span className="font-semibold text-slate-700">{label}</span>
            </div>
            <button
                onClick={() => onChange(!value)}
                className={`w-14 h-8 rounded-full p-1 transition-colors duration-300 ease-in-out ${value ? 'bg-blue-600' : 'bg-slate-200'}`}
            >
                <div className={`w-6 h-6 bg-white rounded-full shadow-md transform transition-transform duration-300 ${value ? 'translate-x-6' : 'translate-x-0'}`} />
            </button>
        </div>
    );

    return (
        <div className="bg-slate-950 w-full h-[100dvh] overflow-hidden fixed inset-0" style={{ perspective: "2500px" }}>
            <div className="relative w-full h-full">
                {[...Array(totalPages)].map((_, i) => (
                    <SlidePage
                        key={i}
                        index={i}
                        activeIndex={activeIndex}
                        onDragEnd={(_, info) => handleDragEnd(info)}
                    >
                        <div className="flex flex-col items-start text-left space-y-8 w-full">
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-1 bg-blue-600 rounded-full" />
                                <div className="uppercase tracking-[0.4em] text-blue-600 font-black text-xs">
                                    SECTION — 0{i + 1}
                                </div>
                            </div>

                            <div className="w-full">
                                {/* Section 1: Demographics & Financials */}
                                {i === 0 && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                        <h2 className="text-5xl font-black text-slate-900 tracking-tight leading-none uppercase mb-2">
                                            Demographics<br /><span className="text-blue-600">& Financials</span>
                                        </h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-2">
                                            <div className="space-y-1">
                                                <CounterField label="Adult Dependents" icon={Users} value={formData.adultDependents} onChange={(v: any) => handleInputChange('adultDependents', v)} />
                                                <CounterField label="Child Dependents" icon={Users} value={formData.childDependents} onChange={(v: any) => handleInputChange('childDependents', v)} />
                                                <CounterField label="Infant Dependents" icon={Users} value={formData.infantDependents} onChange={(v: any) => handleInputChange('infantDependents', v)} />
                                            </div>
                                            <div className="space-y-8 mt-6">
                                                <InputField label="Estimated Annual Income" icon={Wallet} value={formData.annualIncome} onChange={(v: any) => handleInputChange('annualIncome', v)} placeholder="$ 50,000" />
                                                <SelectField label="Employment Status" icon={Briefcase} value={formData.employmentStatus} onChange={(v: any) => handleInputChange('employmentStatus', v)} options={[
                                                    { label: "Full-Time", value: "full-time" },
                                                    { label: "Part-Time", value: "part-time" },
                                                    { label: "Self-Employed", value: "self-employed" },
                                                    { label: "Unemployed", value: "unemployed" }
                                                ]} />
                                                <InputField label="Region Code" icon={MapPin} value={formData.regionCode} onChange={(v: any) => handleInputChange('regionCode', v)} placeholder="REG-452" />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Section 2: Customer History & Risk Profile */}
                                {i === 1 && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                        <h2 className="text-5xl font-black text-slate-900 tracking-tight leading-none uppercase mb-2">
                                            Customer History<br /><span className="text-blue-600">& Risk Profile</span>
                                        </h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                                            <div className="space-y-1">
                                                <ToggleField label="Existing Policyholder" icon={ShieldCheck} value={formData.existingPolicyholder} onChange={(v: any) => handleInputChange('existingPolicyholder', v)} />
                                                <CounterField label="Previous Claims Filed" icon={FileText} value={formData.previousClaims} onChange={(v: any) => handleInputChange('previousClaims', v)} />
                                                <CounterField label="Years Without Claims" icon={Zap} value={formData.yearsWithoutClaims} onChange={(v: any) => handleInputChange('yearsWithoutClaims', v)} />
                                            </div>
                                            <div className="space-y-8 mt-6">
                                                <InputField type="number" label="Prev. Policy Duration (Months)" icon={Clock} value={formData.policyDuration} onChange={(v: any) => handleInputChange('policyDuration', v)} />
                                                <ToggleField label="Policy Cancelled Post Purchase" icon={Activity} value={formData.policyCancelled} onChange={(v: any) => handleInputChange('policyCancelled', v)} />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Section 3: Policy Details & Preferences */}
                                {i === 2 && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                        <h2 className="text-5xl font-black text-slate-900 tracking-tight leading-none uppercase mb-2">
                                            Policy Details<br /><span className="text-blue-600">& Preferences</span>
                                        </h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                                            <div className="space-y-6 mt-6">
                                                <SelectField label="Deductible Tier" icon={ShieldCheck} value={formData.deductibleTier} onChange={(v: any) => handleInputChange('deductibleTier', v)} options={[
                                                    { label: "Basic", value: "basic" },
                                                    { label: "Silver", value: "silver" },
                                                    { label: "Gold", value: "gold" },
                                                    { label: "Platinum", value: "platinum" }
                                                ]} />
                                                <SelectField label="Payment Schedule" icon={Calendar} value={formData.paymentSchedule} onChange={(v: any) => handleInputChange('paymentSchedule', v)} options={[
                                                    { label: "Monthly", value: "monthly" },
                                                    { label: "Quarterly", value: "quarterly" },
                                                    { label: "Annual", value: "annual" }
                                                ]} />
                                            </div>
                                            <div className="space-y-1">
                                                <CounterField label="Vehicles on Policy" icon={Car} value={formData.vehiclesCount} onChange={(v: any) => handleInputChange('vehiclesCount', v)} />
                                                <CounterField label="Custom Riders Requested" icon={PlusCircle} value={formData.customRiders} onChange={(v: any) => handleInputChange('customRiders', v)} />
                                                <CounterField label="Grace Period Extensions" icon={Clock} value={formData.gracePeriodExtensions} onChange={(v: any) => handleInputChange('gracePeriodExtensions', v)} />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Section 4: Temporal & Operational */}
                                {i === 3 && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                        <h2 className="text-5xl font-black text-slate-900 tracking-tight leading-none uppercase mb-2">
                                            Temporal<br /><span className="text-blue-600">& Operational</span>
                                        </h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-6">
                                            <div className="grid grid-cols-2 gap-4 mt-6">
                                                <InputField type="number" label="Start Year" icon={Calendar} value={formData.policyStartYear} onChange={(v: any) => handleInputChange('policyStartYear', v)} />
                                                <InputField type="number" label="Start Month" icon={Calendar} value={formData.policyStartMonth} onChange={(v: any) => handleInputChange('policyStartMonth', v)} />
                                                <InputField type="number" label="Start Day" icon={Calendar} value={formData.policyStartDay} onChange={(v: any) => handleInputChange('policyStartDay', v)} />
                                                <InputField type="number" label="Start Week" icon={Calendar} value={formData.policyStartWeek} onChange={(v: any) => handleInputChange('policyStartWeek', v)} />
                                            </div>
                                            <div className="space-y-1">
                                                <CounterField label="Days Since Quote" icon={Clock} value={formData.daysSinceQuote} onChange={(v: any) => handleInputChange('daysSinceQuote', v)} />
                                                <CounterField label="Underwriting Days" icon={Activity} value={formData.underwritingDays} onChange={(v: any) => handleInputChange('underwritingDays', v)} />
                                                <CounterField label="Policy Amendments" icon={FileText} value={formData.amendmentsCount} onChange={(v: any) => handleInputChange('amendmentsCount', v)} />
                                            </div>
                                        </div>
                                    </div>
                                )}

                                {/* Section 5: Broker & Acquisition */}
                                {i === 4 && (
                                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-700">
                                        <h2 className="text-5xl font-black text-slate-900 tracking-tight leading-none uppercase mb-2">
                                            Broker<br /><span className="text-blue-600">& Acquisition</span>
                                        </h2>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8 mt-6">
                                            <div className="space-y-8">
                                                <InputField label="Broker ID" icon={Building2} value={formData.brokerId} onChange={(v: any) => handleInputChange('brokerId', v)} placeholder="B-99210" />
                                                <InputField label="Employer ID" icon={Building2} value={formData.employerId} onChange={(v: any) => handleInputChange('employerId', v)} placeholder="E-5542" />
                                            </div>
                                            <div className="space-y-8">
                                                <SelectField label="Agency Type" icon={Briefcase} value={formData.brokerAgencyType} onChange={(v: any) => handleInputChange('brokerAgencyType', v)} options={[
                                                    { label: "Independent", value: "independent" },
                                                    { label: "Captive", value: "captive" },
                                                    { label: "Direct", value: "direct" }
                                                ]} />
                                                <SelectField label="Acquisition Channel" icon={UserPlus} value={formData.acquisitionChannel} onChange={(v: any) => handleInputChange('acquisitionChannel', v)} options={[
                                                    { label: "Online", value: "online" },
                                                    { label: "Phone", value: "phone" },
                                                    { label: "In-Person", value: "in-person" },
                                                    { label: "Referral", value: "referral" }
                                                ]} />
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                    </SlidePage>
                ))}
            </div>
        </div>
    );
}