import NeuralBackground from "./components/ui/flow-field-background";
import { ArrowRight } from "lucide-react";
import { Button } from "./components/ui/button";
import { GooeyText } from "./components/ui/gooey-text-morphing";
import { Lightbulb, Building2, ArrowUpCircle } from "lucide-react";
import { useState } from "react";
import { RegistrationForm } from "./components/RegistrationForm";
import { Dashboard } from "./components/Dashboard";
import { Header } from "./components/Header";

export default function App() {
  const [showRegistrationModal, setShowRegistrationModal] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState({ teamName: "", leaderName: "", phone: "", email: "" });

  const handleRegistrationSuccess = (teamName: string, leaderName: string, phone: string, email: string) => {
    setUserData({ teamName, leaderName, phone, email });
    setShowRegistrationModal(false);
    setIsLoggedIn(true);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserData({ teamName: "", leaderName: "", phone: "", email: "" });
  };

  if (isLoggedIn) {
    return (
      <Dashboard
        teamName={userData.teamName}
        teamLeadName={userData.leaderName}
        phoneNumber={userData.phone}
        email={userData.email}
        onLogout={handleLogout}
      />
    );
  }

  return (
    <div className="relative w-full h-screen">
      <Header onRegisterClick={() => setShowRegistrationModal(true)} />
      {/* Flow Field Background */}
      <NeuralBackground
        color="#818cf8" // Indigo-400
        trailOpacity={0.1} // Lower = longer trails
        particleCount={600}
        speed={0.8}
      />

      {/* Hero Content Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center z-10 px-4 max-w-4xl mx-auto">

          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            <div className="flex flex-col items-center gap-2">
              <div>
                <span className="text-8xl md:text-[10rem]">PUPA</span>{" "}
                <span className="text-3xl md:text-5xl bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  2K25-2K26
                </span>
              </div>
              <span className="text-xl md:text-2xl font-normal italic bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent tracking-wide">
                A Maker's Movement
              </span>
            </div>
          </h1>

          <div className="h-[100px] md:h-[120px] flex items-center justify-center mb-8">
            <GooeyText
              texts={[
                "Think. Build. Sell. Showcase — PUPA.",
                "From Brainstorm to Business",
                "From Idea to Impact — Build It at PUPA",
                "Don't Just Ideate — Build & Sell at PUPA"
              ]}
              morphTime={1.2}
              cooldownTime={1.5}
              textClassName="text-2xl md:text-4xl font-bold text-white/80"
              className="w-full max-w-4xl"
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Button
              size="lg"
              className="bg-white text-black hover:bg-white/90 gap-2 rounded-full px-8"
              onClick={() => setShowRegistrationModal(true)}
            >
              Submit Idea
              <ArrowRight className="size-4" />
            </Button>
            <Button
              size="lg"
              className="bg-white/10 backdrop-blur-sm text-white/70 hover:bg-white/20 hover:text-white rounded-full px-8 border-0"
            >
              Learn More
            </Button>
          </div>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-yellow-500/20 p-2 rounded-lg">
                  <Lightbulb className="size-5 text-yellow-400" />
                </div>
                <h3 className="text-white font-semibold text-lg">Seed Funding</h3>
              </div>
              <p className="text-white/60 text-sm">
                We invest in your ideas to help you build your first prototype.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-blue-500/20 p-2 rounded-lg">
                  <Building2 className="size-5 text-blue-400" />
                </div>
                <h3 className="text-white font-semibold text-lg">Prototype Building</h3>
              </div>
              <p className="text-white/60 text-sm">
                Access to labs, tools, and mentorship to build.
              </p>
            </div>
            <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-lg p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-green-500/20 p-2 rounded-lg">
                  <ArrowUpCircle className="size-5 text-green-400" />
                </div>
                <h3 className="text-white font-semibold text-lg">Hands-on Innovation</h3>
              </div>
              <p className="text-white/60 text-sm">
                Learn by doing. Get your hands dirty with real engineering.
              </p>
            </div>
          </div>
        </div>
      </div>
      {showRegistrationModal && <RegistrationForm onClose={() => setShowRegistrationModal(false)} onSuccess={handleRegistrationSuccess} />}
    </div>
  );
}