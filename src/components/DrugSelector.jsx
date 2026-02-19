import { DRUG_CLASSES } from "../constants";

export default function DrugSelector({ selected, onSelect, disabled }) {
  return (
    <div>
      <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">
        Select Drug Class
      </h3>
      <div className="grid grid-cols-1 gap-2">
        {DRUG_CLASSES.map((drug) => {
          const isSelected = selected === drug.id;
          return (
            <button
              key={drug.id}
              onClick={() => !disabled && onSelect(drug.id)}
              disabled={disabled}
              style={{
                borderColor: isSelected ? drug.borderColor : "#e2e8f0",
                backgroundColor: isSelected ? drug.bgColor : "white",
                borderWidth: isSelected ? "2px" : "1px",
              }}
              className={`
                w-full text-left px-3 py-2.5 rounded-lg border transition-all duration-200
                ${disabled ? "opacity-50 cursor-not-allowed" : "hover:border-slate-400 cursor-pointer"}
                ${isSelected ? "shadow-sm" : ""}
              `}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div
                    style={{ color: isSelected ? drug.color : "#1e293b" }}
                    className="text-sm font-semibold leading-tight"
                  >
                    {drug.name}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">
                    {drug.keyNote}
                  </div>
                </div>
                <div className="flex flex-col gap-1 items-end ml-2">
                  {drug.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      style={{
                        backgroundColor: isSelected ? drug.bgColor : "#f1f5f9",
                        color: isSelected ? drug.color : "#64748b",
                        borderColor: isSelected
                          ? drug.borderColor
                          : "transparent",
                      }}
                      className="text-xs px-2 py-0.5 rounded-full border font-medium whitespace-nowrap"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
