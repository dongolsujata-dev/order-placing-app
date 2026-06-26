import Card from "../Card";
import Bargraph from "../charts/Bargraph";
import Linechart from "../charts/Linegraph";
import Piechart from "../charts/Piechart";
import CustomText from "../CustomText";

export function ChartsView() {
  return (
    <>
      <div className="mt-8 flex flex-col md:flex-row gap-8">
        <Card>
          <CustomText
            text="Total Sales"
            className="p-4 text-lg font-semibold mb-4"
          />
          <Linechart />
        </Card>

        <Card className="flex flex-col items-center justify-center">
          <CustomText
            text="Sales Distribution"
            className="p-4 w-full text-lg font-semibold mb-4"
          />
          <Piechart />
        </Card>
      </div>
      <Card className="mt-8">
        <CustomText
          text="Sales by Category"
          className="p-4 w-full text-lg font-semibold mb-4"
        />
        <Bargraph />
      </Card>
    </>
  );
}
