import Card from "../../components/Card";
import CustomText from "../../components/CustomText";
import Image from "../../components/Image";
import useDashboardViewModel from "../../features/dashboard/DashboardViewModel";

export function TopCards() {
  const { topCardsDataList } = useDashboardViewModel();
  return (
    <div>
      <div className="flex flex-wrap gap-4 w-full">
        {topCardsDataList.map((singleData) => (
          <Card
            key={singleData.id}
            className="p-3 basis-[calc(32%)] min-w-[315px]"
          >
            <div className="flex justify-center gap-2">
              <div className="flex-1 gap-2">
                <CustomText
                  text={singleData.name}
                  className="text-m text-gray-500"
                />
                <CustomText
                  text={`$${singleData.data.toString()}`}
                  className="text-l font-semibold"
                />
              </div>
              <Image
                src={singleData.imageSrc}
                alt={singleData.name}
                width="50px"
                height="30px"
              />
            </div>
            <CustomText
              text={singleData.description}
              className="text-xs text-gray-400"
            />
          </Card>
        ))}
      </div>
    </div>
  );
}
