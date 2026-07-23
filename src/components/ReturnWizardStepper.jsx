const RETURN_WIZARD_STEPS = [
  { id: 1, label: '建立退貨單基本資料' },
  { id: 2, label: '選擇退貨商品' },
  { id: 3, label: '退貨單預覽' },
];

export default function ReturnWizardStepper({ currentStep }) {
  return (
    <div className="border-b border-gray-200 bg-white px-4 sm:px-8 pt-6 pb-0">
      <div className="flex items-start justify-center gap-8 sm:gap-16 max-w-4xl mx-auto">
        {RETURN_WIZARD_STEPS.map((step) => {
          const isActive = currentStep === step.id;
          const isDone = currentStep > step.id;
          return (
            <div key={step.id} className="flex flex-col items-center min-w-[120px] sm:min-w-[160px]">
              <div className="flex items-center gap-2 mb-3">
                <span
                  className={`inline-flex items-center justify-center w-7 h-7 rounded-full text-sm font-semibold border-2 ${
                    isActive
                      ? 'border-[#1890ff] bg-[#1890ff] text-white'
                      : isDone
                        ? 'border-[#1890ff] bg-white text-[#1890ff]'
                        : 'border-gray-300 bg-white text-gray-400'
                  }`}
                >
                  {step.id}
                </span>
                <span className={`text-sm font-medium whitespace-nowrap ${isActive ? 'text-[#1890ff]' : 'text-gray-500'}`}>
                  {step.label}
                </span>
              </div>
              <div className={`h-0.5 w-full ${isActive ? 'bg-[#1890ff]' : 'bg-transparent'}`} />
            </div>
          );
        })}
      </div>
    </div>
  );
}
