import { getOrders } from "../apis/orderApi";
import Card from "../components/card";
import Table from "../components/table";
import { cardData } from "../constant/carddata";

const OrderPage = async () => {
  const data = await getOrders();
  return (
    <div className="flex flex-col gap-3">
      <div className="grid grid-cols-3 gap-5">
        {cardData.map((item, index) => (
          <div key={index} className="col-span-1">
            <Card data={item} />
          </div>
        ))}
      </div>

      <div className="bg-white rounded-[10px] shadow p-4">
        <Table tableData={data} />
      </div>
    </div>
  );
};

export default OrderPage;
