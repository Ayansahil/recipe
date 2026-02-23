import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="h-screen w-screen px-[10%] py-6 bg-- text-white text-3xl font-thin flex flex-col ">
      <Navbar />
      <AppRoutes />
    </div>
  );
};

export default App;
