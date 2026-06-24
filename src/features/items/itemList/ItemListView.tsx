import Card from "../../../components/Card";
import CustomText from "../../../components/CustomText";
import Image from "../../../components/Image";
import useItemListViewModel from "./ItemListViewModel";

export function ItemListView() {
  const { items, addItem } = useItemListViewModel();
  return (
    <div>
      <div className="flex flex-wrap gap-4 w-full">
        {items.map((item) => (
          <Card key={item.id} className="basis-[calc(20%-1rem)] min-w-[150px]">
            <Image
              src={item.imageSrc}
              alt={item.name}
              width="100%"
              height="150px"
            />

            <div className="flex items-center space-x-4 p-4">
              <div className="flex-1">
                <h3 className="text-lg font-semibold">{item.name}</h3>
                <p className="text-sm text-gray-500">
                  ${item.price.toFixed(2)}
                </p>
              </div>
              <div className="space-x-2">
                <Image
                  src="https://img.icons8.com/?size=100&id=102544&format=png&color=000000"
                  alt="Edit"
                  width={24}
                  height="24px"
                  onClick={() => addItem(item.id)}
                />
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
