import { MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

interface WhatsAppButtonProps {
  phoneNumber: string;
  message?: string;
  variant?: "marketing" | "dentist";
}

export const WhatsAppButton = ({ 
  phoneNumber, 
  message = "Olá! Gostaria de saber mais...",
  variant = "marketing"
}: WhatsAppButtonProps) => {
  const handleClick = () => {
    const url = `https://wa.me/557781676771?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  const bgClass = variant === "dentist" 
    ? "bg-secondary hover:bg-secondary-glow" 
    : "bg-primary hover:bg-primary-glow";

  return (
    <Button
      onClick={handleClick}
      className={`fixed bottom-6 right-6 z-50 h-14 w-14 rounded-full ${bgClass} shadow-elegant transition-all duration-300 hover:scale-110 hover:shadow-glow`}
      size="icon"
    >
      <MessageCircle className="h-6 w-6 text-white" />
    </Button>
  );
};
