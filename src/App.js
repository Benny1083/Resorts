
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Homepage from './Components/Homepage';
import Attractions from './Components/Attractions';
import Signin from './Components/Signin';
import Forgotpassword from './Components/Forgotpassword';
import Signup from './Components/Signup';
import ResetPassword from './Components/ResetPassword';
import Rivers from "./Components/Rivers";
import Seas from "./Components/Seas";
import Hills from "./Components/Hills";
import Waterfalls from './Components/Waterfalls';
import Temples from './Components/Temples';
import ResortsKonaseema from "./Components/ResortsKonaseema";
import BoatTrip from "./Components/BoatTrip";
import Food from "./Components/Food";
import Festivals from "./Components/Festivals";
import Crops from "./Components/Crops";
import TicketForm from "./Components/TicketForm";




function App() {
  return (
    <Router>
      <ToastContainer />
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path="/attractions" element={<Attractions />} />
        <Route path="/signin" element={<Signin />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot" element={<Forgotpassword />} />
        <Route path="/reset" element={<ResetPassword />} />
        <Route path="/rivers" element={<Rivers/>} />
        <Route path="/seas" element={<Seas/>} />
        <Route path="/hills" element={<Hills/>} />
        <Route path="/waterfalls" element={<Waterfalls/>} />
        <Route path="/temples" element={<Temples />} />
        <Route path="/resorts" element={<ResortsKonaseema />} />
        <Route path="/boattrip" element={<BoatTrip />} />
        <Route path="/food" element={<Food />} />
        <Route path="/festivals" element={<Festivals />} />
        <Route path="/crops" element={<Crops />} />
        <Route path="/ticket" element={<TicketForm />} />

      </Routes>
    </Router>
  );
}

export default App;
