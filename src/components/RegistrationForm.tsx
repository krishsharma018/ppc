import React, { useState } from "react";
import { Button } from "./ui/button";
import { X } from "lucide-react";

interface RegistrationFormProps {
  onClose: () => void;
  onSuccess: (teamName: string, leaderName: string, phone: string, email: string) => void;
}

export function RegistrationForm({ onClose, onSuccess }: RegistrationFormProps) {
  const [teamName, setTeamName] = useState("");
  const [teamLeadName, setTeamLeadName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (phoneNumber.length === 10 && teamLeadName.trim() && teamName.trim() && email.trim()) {
      onSuccess(teamName, teamLeadName, phoneNumber, email);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
      <div className="relative w-full max-w-md">
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 z-50 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors shadow-lg"
        >
          <X className="size-5 text-black" />
        </button>

        <div className="relative bg-gradient-to-br from-indigo-500/10 via-purple-500/10 to-pink-500/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl">
          <div className="absolute h-6 w-6 -top-3 -left-3 border-t-2 border-l-2 border-white/40 rounded-tl-2xl"></div>
          <div className="absolute h-6 w-6 -top-3 -right-3 border-t-2 border-r-2 border-white/40 rounded-tr-2xl"></div>
          <div className="absolute h-6 w-6 -bottom-3 -left-3 border-b-2 border-l-2 border-white/40 rounded-bl-2xl"></div>
          <div className="absolute h-6 w-6 -bottom-3 -right-3 border-b-2 border-r-2 border-white/40 rounded-br-2xl"></div>

          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-400 to-purple-400 blur-2xl opacity-50 rounded-full"></div>
              <div className="relative bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl px-6 py-3">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                  PUPA
                </h1>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="text-center">
              <h2 className="text-white text-xl font-bold mb-1">
                Team Idea Submission
              </h2>
              <p className="text-white/60 text-xs">
                Enter your team details to get started
              </p>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="text-white text-xs font-medium block">
                  Team Name
                </label>
                <input
                  type="text"
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Enter team name"
                  className="w-full px-3 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-white text-xs font-medium block">
                  Team Lead Name
                </label>
                <input
                  type="text"
                  value={teamLeadName}
                  onChange={(e) => setTeamLeadName(e.target.value)}
                  placeholder="Enter team lead name"
                  className="w-full px-3 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-white text-xs font-medium block">
                  Mobile Number
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 -translate-y-1/2 text-white/60 text-sm">
                    +91
                  </span>
                  <input
                    type="tel"
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, "").slice(0, 10))}
                    placeholder="Enter 10-digit number"
                    className="w-full pl-12 pr-3 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
                    maxLength={10}
                    required
                  />
                </div>
                <p className="text-white/40 text-xs mt-1">
                  {phoneNumber.length}/10 digits
                </p>
              </div>

              <div className="space-y-1.5">
                <label className="text-white text-xs font-medium block">
                  Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full px-3 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent transition-all"
                  required
                />
              </div>
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-400 to-purple-400 text-white hover:from-indigo-500 hover:to-purple-500 rounded-xl py-4 text-base font-semibold shadow-lg shadow-indigo-500/30 transition-all mt-5"
              disabled={phoneNumber.length !== 10 || !teamLeadName.trim() || !teamName.trim() || !email.trim()}
            >
              Continue
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}