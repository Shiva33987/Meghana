import React from "react";
import {
  HeartPulse,
  Ribbon,
  Brain,
  Bone,
  Activity,
  Droplets,
  Baby,
  Wind,
  Siren,
  Stethoscope,
  HeartHandshake,
  ScanLine,
} from "lucide-react";

export function SpecialityIcon({ name, className = "w-6 h-6" }) {
  switch (name) {
    case "HeartPulse":
      return <HeartPulse className={className} />;
    case "Ribbon":
      return <Ribbon className={className} />;
    case "Brain":
      return <Brain className={className} />;
    case "Bone":
      return <Bone className={className} />;
    case "Activity":
      return <Activity className={className} />;
    case "Droplets":
      return <Droplets className={className} />;
    case "Baby":
      return <Baby className={className} />;
    case "Wind":
      return <Wind className={className} />;
    case "Siren":
      return <Siren className={className} />;
    case "HeartHandshake":
      return <HeartHandshake className={className} />;
    case "ScanLine":
      return <ScanLine className={className} />;
    default:
      return <Stethoscope className={className} />;
  }
}

