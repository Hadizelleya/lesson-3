import { questions } from "./data/data";
import Quiz from "./components/Quiz";
import Input from "./components/Input";
import { FaUserLarge } from "react-icons/fa6";

function App() {
  return (
    <div className="w-full h-screen bg-white/20 text-black flex justify-center items-center">
      <div className="bg-white shadow-2xl p-4 max-w-7xl rounded-2xl flex flex-col items-center justify-center gap-10">
        <h1 className="text-5xl font-bold">Our Quiz Application</h1>
        <Quiz questions={questions} />
        {/* 
        <Input
          type={"text"}
          iconIncluded
          icon={<FaUserLarge className="text-3xl text-red-500" />}
          placeholder={"Enter Your Name"}
          styles={"border-2 border-black rounded-2xl shadow-2xl shadow-black"}
        />

        <Input
          type={"email"}
          placeholder={"Enter Your email"}
          styles={"border-2 border-black rounded-2xl "}
        /> */}
      </div>
    </div>
  );
}

export default App;
