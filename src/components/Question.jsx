export default function Question({ data, onAnswer, index }) {
  return (
    <div>
      <h2 className="text-3xl text-center mb-10">{data[index].question}</h2>
      <div className="flex gap-4 items-center justify-center">
        {data[index].options?.map((option, idx) => (
          <button
            className="bg-black p-4 text-white rounded-2xl shadow-2xl cursor-pointer"
            key={idx}
            onClick={() => onAnswer(option)}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}
