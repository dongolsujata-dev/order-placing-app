import CustomText from "../../components/CustomText";
import { TopCards } from "../../components/dashboard/TopCards";

export function DashboardView() {
  return (
    <div>
      <CustomText
        text="Good Morning, Sujata!"
        className="text-2xl font-bold mb-2"
      />
      <CustomText
        text="Here's what's happening with your store today."
        className="text-gray-600 mb-8"
      />
      <TopCards />
    </div>
  );
}
