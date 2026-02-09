import React, { useState } from "react";
import { User, LogOut, Plus, Edit, CheckCircle, Clock } from "lucide-react";
import { Button } from "./ui/button";
import NeuralBackground from "./ui/flow-field-background";
import { IdeaSubmissionForm } from "./IdeaSubmissionForm";

interface IdeaData {
  option: "A" | "B";
  problemStatement?: string;
  ideaProduct?: string;
  targetCustomer?: string;
  materialsRequired?: string;
  buildingTime?: string;
  productType?: string;
  productName?: string;
  productNumber?: string;
  whyThisProduct?: string;
}

interface DashboardProps {
  teamName: string;
  teamLeadName: string;
  phoneNumber: string;
  email: string;
  onLogout: () => void;
}

export function Dashboard({ teamName, teamLeadName, phoneNumber, email, onLogout }: DashboardProps) {
  const [showIdeaForm, setShowIdeaForm] = useState(false);
  const [submittedIdea, setSubmittedIdea] = useState<IdeaData | null>(null);
  const [showAcknowledgement, setShowAcknowledgement] = useState(false);

  const handleIdeaSubmit = (data: IdeaData) => {
    setSubmittedIdea(data);
    setShowIdeaForm(false);
    setShowAcknowledgement(true);
    
    // Hide acknowledgement after 3 seconds
    setTimeout(() => {
      setShowAcknowledgement(false);
    }, 3000);
  };

  const handleEditIdea = () => {
    setShowIdeaForm(true);
  };

  return (
    <div className="relative min-h-screen">
      <NeuralBackground 
        color="#818cf8"
        trailOpacity={0.1}
        particleCount={600}
        speed={0.8}
      />

      <header className="absolute top-0 left-0 right-0 z-20 bg-white/5 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
              <h1 className="text-2xl font-bold">PUPA 2K25-2K26</h1>
            </div>
            <Button
              onClick={onLogout}
              className="flex items-center gap-2 bg-white/10 text-white/70 hover:bg-white/20 hover:text-white rounded-full px-6 py-2 border-0"
            >
              <LogOut className="size-4" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="absolute inset-0 pt-20 overflow-auto">
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Team Info */}
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 mb-8">
            <div className="flex items-center gap-4">
              <div className="bg-gradient-to-r from-indigo-400 to-purple-400 p-4 rounded-full">
                <User className="size-8 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-3xl font-bold text-white mb-1">{teamName}</h2>
                <p className="text-white/80">Team Lead: {teamLeadName}</p>
                <p className="text-white/60">+91 {phoneNumber}</p>
              </div>
              <div className="flex items-center gap-2">
                {submittedIdea ? (
                  <div className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-full border border-green-500/30">
                    <CheckCircle className="size-5 text-green-400" />
                    <span className="text-green-400 font-medium">Idea Submitted</span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 bg-yellow-500/20 px-4 py-2 rounded-full border border-yellow-500/30">
                    <Clock className="size-5 text-yellow-400" />
                    <span className="text-yellow-400 font-medium">Pending Submission</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {submittedIdea ? (
            /* Submitted Idea Display */
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 mb-8">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-white">Your Submitted Idea</h3>
                <Button
                  onClick={handleEditIdea}
                  className="flex items-center gap-2 bg-white/10 text-white hover:bg-white/20 rounded-xl px-4 py-2 border-0"
                >
                  <Edit className="size-4" />
                  Edit
                </Button>
              </div>

              {submittedIdea.option === "A" ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-indigo-500/20 text-indigo-400 px-3 py-1 rounded-full text-sm font-medium">Option A: Your Own Idea</span>
                  </div>

                  {submittedIdea.problemStatement && (
                    <div>
                      <h4 className="text-white/60 text-sm mb-1">Problem Statement</h4>
                      <p className="text-white">{submittedIdea.problemStatement}</p>
                    </div>
                  )}

                  <div>
                    <h4 className="text-white/60 text-sm mb-1">Idea - Product</h4>
                    <p className="text-white">{submittedIdea.ideaProduct}</p>
                  </div>

                  <div>
                    <h4 className="text-white/60 text-sm mb-1">Target Customer</h4>
                    <p className="text-white">{submittedIdea.targetCustomer}</p>
                  </div>

                  <div>
                    <h4 className="text-white/60 text-sm mb-1">Materials Required</h4>
                    <p className="text-white">{submittedIdea.materialsRequired}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-white/60 text-sm mb-1">Building Time</h4>
                      <p className="text-white">{submittedIdea.buildingTime}</p>
                    </div>
                    <div>
                      <h4 className="text-white/60 text-sm mb-1">Product Type</h4>
                      <p className="text-white">{submittedIdea.productType}</p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 mb-4">
                    <span className="bg-purple-500/20 text-purple-400 px-3 py-1 rounded-full text-sm font-medium">Option B: PUPA Product Catalogue</span>
                  </div>

                  <div>
                    <h4 className="text-white/60 text-sm mb-1">Product Name</h4>
                    <p className="text-white">{submittedIdea.productName}</p>
                  </div>

                  <div>
                    <h4 className="text-white/60 text-sm mb-1">Product Number</h4>
                    <p className="text-white">{submittedIdea.productNumber}</p>
                  </div>

                  <div>
                    <h4 className="text-white/60 text-sm mb-1">Why This Product?</h4>
                    <p className="text-white">{submittedIdea.whyThisProduct}</p>
                  </div>
                </div>
              )}
            </div>
          ) : (
            /* Submit Idea Card */
            <div
              onClick={() => setShowIdeaForm(true)}
              className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-12 hover:bg-white/10 transition-all cursor-pointer group mb-8"
            >
              <div className="flex flex-col items-center text-center">
                <div className="bg-gradient-to-r from-indigo-400 to-purple-400 p-6 rounded-full mb-6 group-hover:scale-110 transition-transform">
                  <Plus className="size-12 text-white" />
                </div>
                <h3 className="text-white text-2xl font-bold mb-2">Submit Your Idea</h3>
                <p className="text-white/60 max-w-md">
                  Click here to submit your innovative project idea. Only one submission per team is allowed.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>

      {showIdeaForm && (
        <IdeaSubmissionForm
          onClose={() => setShowIdeaForm(false)}
          onSubmit={handleIdeaSubmit}
          teamName={teamName}
          teamLeadName={teamLeadName}
          phoneNumber={phoneNumber}
          email={email}
          existingIdea={submittedIdea || undefined}
        />
      )}

      {showAcknowledgement && (
        <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 bg-green-500/20 px-4 py-2 rounded-full border border-green-500/30 text-green-400 font-medium">
          Idea Submitted Successfully!
        </div>
      )}
    </div>
  );
}