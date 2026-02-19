export default function PatientChart({ patient, step }) {
  if (!patient) return null;

  const labItems = [
    {
      label: "HbA1c",
      value: `${patient.initialLabs.hba1c}%`,
      alert: patient.initialLabs.hba1c >= 9,
    },
    {
      label: "eGFR",
      value: `${patient.initialLabs.egfr} mL/min`,
      alert: patient.initialLabs.egfr < 45,
    },
    {
      label: "Fasting Glu",
      value: `${patient.initialLabs.fastingGlucose} mg/dL`,
      alert: patient.initialLabs.fastingGlucose > 200,
    },
    {
      label: "Creatinine",
      value: `${patient.initialLabs.creatinine} mg/dL`,
      alert: patient.initialLabs.creatinine > 1.5,
    },
  ];

  return (
    <div className="space-y-4 fade-in">
      {/* Header */}
      <div className="bg-[#1e6fa5] rounded-xl p-4 text-white">
        <div className="flex items-center justify-between mb-2">
          <div>
            <div className="text-xs font-medium opacity-70">PATIENT ID</div>
            <div className="text-lg font-bold">{patient.patientId}</div>
          </div>
          <div className="text-right">
            <div className="text-xs opacity-70">ENCOUNTER TYPE</div>
            <div className="text-sm font-semibold">New Patient Visit</div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-3">
          <div className="bg-white/10 rounded-lg p-2 text-center">
            <div className="text-xs opacity-70">AGE</div>
            <div className="font-bold">{patient.demographics.age}y</div>
          </div>
          <div className="bg-white/10 rounded-lg p-2 text-center">
            <div className="text-xs opacity-70">SEX</div>
            <div className="font-bold">{patient.demographics.sex[0]}</div>
          </div>
          <div className="bg-white/10 rounded-lg p-2 text-center">
            <div className="text-xs opacity-70">BMI</div>
            <div className="font-bold">{patient.physicalExam?.bmi ?? patient.vitals?.bmi}</div>
          </div>
        </div>
      </div>

      {/* Vitals */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#1e6fa5] rounded-full" />
          Vitals
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <div className="bg-slate-50 rounded-lg p-2">
            <div className="text-xs text-slate-500">Blood Pressure</div>
            <div className="font-semibold text-slate-800">
              {patient.physicalExam?.bp ?? patient.vitals?.bp}
            </div>
          </div>
          <div className="bg-slate-50 rounded-lg p-2">
            <div className="text-xs text-slate-500">Heart Rate</div>
            <div className="font-semibold text-slate-800">
              {patient.physicalExam?.hr ?? patient.vitals?.hr}
            </div>
          </div>
          <div className="bg-slate-50 rounded-lg p-2">
            <div className="text-xs text-slate-500">Weight</div>
            <div className="font-semibold text-slate-800">
              {patient.physicalExam?.weight ?? patient.vitals?.weight}
            </div>
          </div>
          <div className="bg-slate-50 rounded-lg p-2">
            <div className="text-xs text-slate-500">BMI</div>
            <div className="font-semibold text-slate-800">
              {patient.physicalExam?.bmi ?? patient.vitals?.bmi} kg/m²
            </div>
          </div>
        </div>
      </div>

      {/* Labs */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#1e6fa5] rounded-full" />
          Initial Labs
        </h3>
        <div className="space-y-2">
          {labItems.map((item) => (
            <div key={item.label} className="flex items-center justify-between">
              <span className="text-sm text-slate-600">{item.label}</span>
              <span
                className={`text-sm font-semibold px-2 py-0.5 rounded-md ${
                  item.alert
                    ? "bg-red-50 text-red-600"
                    : "bg-slate-50 text-slate-700"
                }`}
              >
                {item.value}
                {item.alert && " ⚠"}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* CC + HPI */}
      <div className="bg-white rounded-xl border border-slate-200 p-4">
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#1e6fa5] rounded-full" />
          Chief Complaint
        </h3>
        <p className="text-sm text-slate-700 italic mb-3">
          "{patient.chiefComplaint}"
        </p>
        <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#1e6fa5] rounded-full" />
          HPI
        </h3>
        <p className="text-sm text-slate-700 leading-relaxed">{patient.hpi}</p>
      </div>

      {/* Step 2: Comorbidities */}
      {step >= 2 && (
        <div className="bg-purple-50 rounded-xl border border-purple-200 p-4 slide-in">
          <h3 className="text-xs font-semibold text-purple-600 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span>🫀</span> Comorbidities Revealed
          </h3>
          <div className="space-y-1">
            {patient.comorbidities.map((c) => (
              <div key={c} className="flex items-center gap-2">
                <span className="w-2 h-2 bg-purple-400 rounded-full" />
                <span className="text-sm font-medium text-purple-800">{c}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Step 3: SDoH */}
      {step >= 3 && (
        <div className="bg-emerald-50 rounded-xl border border-emerald-200 p-4 slide-in">
          <h3 className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mb-3 flex items-center gap-2">
            <span>🏘️</span> Social Determinants of Health
          </h3>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Insurance</span>
              <span className="font-medium text-slate-700">
                {patient.socialHistory?.insurance ?? patient.sdoh?.insurance ?? "N/A"}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Food Access</span>
              <span className="font-medium text-slate-700">
                {patient.socialHistory?.foodAccess ?? patient.sdoh?.foodAccess ?? "N/A"}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Cold Storage</span>
              <span className={`font-medium ${
                (patient.socialHistory?.coldStorageAccess ?? patient.sdoh?.coldStorageAccess)
                  ? "text-emerald-600" : "text-red-600"}`}>
                {(patient.socialHistory?.coldStorageAccess ?? patient.sdoh?.coldStorageAccess)
                  ? "Available" : "Not Available ⚠"}
              </span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Transport Barrier</span>
              <span className={`font-medium ${
                (patient.socialHistory?.transportBarrier ?? patient.sdoh?.transportBarrier)
                  ? "text-red-600" : "text-emerald-600"}`}>
                {(patient.socialHistory?.transportBarrier ?? patient.sdoh?.transportBarrier)
                  ? "Yes ⚠" : "No"}
              </span>
            </div>
          </div>
          {(patient.socialHistory?.sdohNote ?? patient.sdoh?.note) && (
            <p className="text-sm text-emerald-800 mt-3 italic border-t border-emerald-200 pt-3">
              {patient.socialHistory?.sdohNote ?? patient.sdoh?.note}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
