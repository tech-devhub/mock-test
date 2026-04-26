type CardData = {
  icon: React.ReactNode;
  percentage: number;
  title: string;
  count: number;
};
type CardProps = {
  data: CardData;
};

const Card = ({ data }: CardProps) => {
  return (
    <div className="bg-white shadow rounded-[10px] flex flex-col p-4">
      <div className="flex justify-between items-center">
        <div>{data.icon}</div>
        <div className="bg-blue-300 p-1 rounded-[5px]">{data.percentage} %</div>
      </div>

      <div className="flex flex-col gap-2">
        <p className="text-[13px] text-gray-400">{data.title}</p>

        {/* ⚠️ Fix here */}
        <p className="text-[80px] font-bold">{data.count}</p>
      </div>
    </div>
  );
};

export default Card;
