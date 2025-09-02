type TabsProps = {
    activeTab: "PATIENT" | "DOCTOR";
    onTabChange: (tab: "PATIENT" | "DOCTOR") => void;
};

const Tabs = ({ activeTab, onTabChange }: TabsProps) => {
    return (
        <div className="flex rounded-lg border bg-white p-1">
            <button
                onClick={() => onTabChange("PATIENT")}
                className={`flex-1 rounded-md px-4 py-2 text-sm font-medium ${
                    activeTab === "PATIENT"
                        ? "bg-blue-600 text-white"
                        : "text-gray-700 hover:bg-gray-100"
                }`}
            >
                Patient
            </button>
            <button
                onClick={() => onTabChange("DOCTOR")}
                className={`flex-1 rounded-md px-4 py-2 text-sm font-medium ${
                    activeTab === "DOCTOR"
                        ? "bg-blue-600 text-white"
                        : "text-gray-700 hover:bg-gray-100"
                }`}
            >
                Doctor
            </button>
        </div>
    );
};

export default Tabs;
