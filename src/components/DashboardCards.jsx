const DashboardCards = () => {
  const cards = [
    { title: "Total Users", value: "12,340" },
    { title: "Tickets Sold", value: "8,920" },
    { title: "Revenue", value: "₹12,40,000" },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white/10 backdrop-blur-xl border border-white/20 
          p-6 rounded-2xl shadow-lg hover:scale-105 hover:-translate-y-1 
          transition-all cursor-pointer text-white"
        >
          <p className="text-gray-300">{card.title}</p>
          <h1 className="text-4xl font-extrabold mt-2">{card.value}</h1>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;
